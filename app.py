import streamlit as st
import pandas as pd
import json
import time
from speech_service import SpeechService
from llm_service import LLMService
from database_mongo import MongoDatabase
from datetime import datetime

# --- Configuration ---
st.set_page_config(
    page_title="AutoVoice CRM",
    page_icon="🚗",
    layout="wide",
    initial_sidebar_state="expanded"
)

# --- Styles ---
st.markdown("""
<style>
    .stApp {
        background-color: #0e1117;
    }
    .main-header {
        font-size: 3rem;
        color: #FF4B4B; 
        text-align: center;
        margin-bottom: 2rem;
        text-shadow: 2px 2px 4px #000000;
    }
    .card {
        background-color: #262730;
        padding: 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        margin-bottom: 1rem;
    }
    .metric {
        font-size: 2rem;
        font-weight: bold;
        color: #FAFAFA;
    }
    .label {
        font-size: 1rem;
        color: #A0A0A0;
    }
</style>
""", unsafe_allow_html=True)

# --- Service Initialization (Cached) ---
@st.cache_resource
def get_services():
    print("🔄 Initializing Services for Streamlit...")
    db = MongoDatabase()
    
    # Auto-seed if empty (Mock Mode)
    if isinstance(db.inventory, list) and not db.inventory:
        print("🌱 Seeding Mock Inventory...")
        db.inventory.extend([
            {"model": "Tesla Model 3", "year": 2024, "color": "Red", "price": 45000, "status": "Available"},
            {"model": "Tesla Model Y", "year": 2023, "color": "White", "price": 48000, "status": "Available"},
            {"model": "Toyota Camry", "year": 2022, "color": "Blue", "price": 28000, "status": "Available"},
            {"model": "Toyota Aqua", "year": 2022, "color": "Silver", "price": 22000, "status": "Available"},
            {"model": "Ford Mustang", "year": 2023, "color": "Black", "price": 55000, "status": "Available"},
        ])
    
    speech = SpeechService()
    llm = LLMService()
    return db, speech, llm

db, speech, llm = get_services()

# --- Session State ---
if 'chat_history' not in st.session_state:
    st.session_state.chat_history = []
if 'last_action' not in st.session_state:
    st.session_state.last_action = None

# --- Top Bar ---
st.markdown('<div class="main-header">🚗 AutoVoice CRM 🤖</div>', unsafe_allow_html=True)

# --- Sidebar: Voice Control ---
with st.sidebar:
    st.header("🎙️ Voice Control")
    st.markdown("---")
    
    # Mic Status
    st.success("✅ Whisper AI Ready")
    st.success(f"✅ Database: {'Connected (MongoDB)' if db.client else 'Mock Mode (Memory)'}")
    
    st.markdown("### Actions")
    if st.button("🎤 Start Listening", type="primary", use_container_width=True):
        with st.spinner("Listening... 👂"):
            text = speech.listen_and_transcribe()

        if text:
            # 1. Check Coherence
            coherence_check = llm.check_sentence_coherence(text)
            if not coherence_check["is_coherent"]:
                st.error(f"🗣️ {coherence_check['message']}")
                st.warning("Please try again and speak more clearly.")
            else:
                # 2. Correction
                with st.status("🔧 Processing...", expanded=True) as status:
                    st.write("Transcribed:", text)
                    corrected_text = llm.correct_transcription(text)
                    if corrected_text != text:
                        st.write("✨ Corrected:", corrected_text)

                    # 3. Intent
                    intent = llm.extract_intent(corrected_text)
                    st.json(intent)
                    status.update(label="✅ Processing Complete", state="complete")

                # 4. Action Logic
                response_msg = ""
                if intent.get("error") == "DOMAIN_VIOLATION":
                    st.error(f"⛔️ {intent.get('message')}")
                    response_msg = f"⛔️ Blocked: {intent.get('message')}"

                else:
                    action = intent.get("action_type")

                    if action == "CHECK_INVENTORY":
                        model_query = intent.get("vehicle_model")
                        results = db.search_inventory(model_query)
                        if results:
                            response_msg = f"✅ Found {len(results)} {model_query}s in stock."
                            st.session_state.last_search_results = results
                        else:
                            response_msg = f"❌ No {model_query} found."
                            st.session_state.last_search_results = []

                    elif intent.get("crm_update_required"):
                        deal_data = {
                             "customer_info": {"name": intent.get("customer_name")},
                             "vehicle_info": {"model": intent.get("vehicle_model")},
                             "payment_type": intent.get("payment_type"),
                             "status": intent.get("transaction_status")
                        }
                        deal_id = db.create_deal_entry({"data": deal_data}, "Voice Agent")
                        response_msg = f"✅ Deal Created! ID: {deal_id}"
                        st.balloons()

                # Add to History
                st.session_state.chat_history.insert(0, {
                    "time": datetime.now().strftime("%H:%M:%S"),
                    "user": corrected_text,
                    "ai": response_msg,
                    "json": intent
                })
                st.rerun()

    st.markdown("---")
    res = st.text_input("✍️ Manual Input (Debug)")
    if res:
        st.info(f"Processing: {res}")
        # (Could connect same logic here)

# --- Main Dashboard ---
col1, col2 = st.columns([2, 1])

with col1:
    st.subheader("📊 Live Dashboard")
    
    tab1, tab2, tab3 = st.tabs(["🚗 Inventory", "🤝 Active Deals", "📜 Audit Log"])
    
    with tab1:
        # Show Inventory Table
        inv_data = list(db.inventory.find()) if db.client else db.inventory
        if inv_data:
            df_inv = pd.DataFrame(inv_data)
            if "_id" in df_inv.columns: df_inv = df_inv.drop(columns=["_id"])
            st.dataframe(df_inv, use_container_width=True)
        else:
            st.info("Inventory is empty.")

    with tab2:
        # Show Deals Table
        deals_data = list(db.deals.find()) if db.client else db.deals
        if deals_data:
            # Flatten data for display
            flat_deals = []
            for d in deals_data:
                flat = {
                    "ID": d.get("deal_id"),
                    "Status": d.get("status"),
                    "Customer": d.get("data", {}).get("customer_info", {}).get("name"),
                    "Vehicle": d.get("data", {}).get("vehicle_info", {}).get("model"),
                    "Created": d.get("audit_trail", [{}])[0].get("timestamp")
                }
                flat_deals.append(flat)
            st.dataframe(pd.DataFrame(flat_deals), use_container_width=True)
        else:
            st.info("No active deals.")
            
    with tab3:
        st.write(db.audit_log)

with col2:
    st.subheader("💬 Conversation Log")
    for chat in st.session_state.chat_history:
        with st.container():
            st.markdown(f"**You ({chat['time']})**")
            st.info(chat['user'])
            st.markdown(f"**AI**")
            if "✅" in chat['ai']:
                st.success(chat['ai'])
            elif "❌" in chat['ai'] or "⛔️" in chat['ai']:
                st.error(chat['ai'])
            else:
                st.write(chat['ai'])
            st.divider()
