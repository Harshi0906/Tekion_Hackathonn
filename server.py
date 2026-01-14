from fastapi import FastAPI, UploadFile, File, HTTPException, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import os
import shutil
from speech_service import SpeechService
from llm_service import LLMService
from database_mongo import MongoDatabase

app = FastAPI(title="AutoVoice CRM API", version="1.0")

# --- CORS (Allow External Websites) ---
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for hackathon
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Initialize Services ---
print("⚡️ Initializing FastAPI Services...")
db = MongoDatabase()
speech = SpeechService()
llm = LLMService()

# Mock Seeding (Same as before)
if isinstance(db.inventory, list) and not db.inventory:
    print("🌱 Seeding Mock Inventory...")
    db.inventory.extend([
        {"model": "Toyota Camry", "year": 2022, "color": "Blue", "price": 28000, "status": "Available"},
        {"model": "Toyota Aqua", "year": 2022, "color": "Silver", "price": 22000, "status": "Available"},
        {"model": "Ford Mustang", "year": 2023, "color": "Black", "price": 55000, "status": "Available"},
        {"model": "Honda Civic", "year": 2024, "color": "Grey", "price": 29000, "status": "Available"},
    ])

# --- Models ---
class ExecuteRequest(BaseModel):
    text: str

# --- Static & Templates ---
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

@app.get("/")
async def home(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@app.get("/api/inventory")
async def get_inventory():
    data = list(db.inventory.find()) if db.client else db.inventory
    for item in data:
        if "_id" in item: item["_id"] = str(item["_id"])
    return data

@app.get("/api/deals")
async def get_deals():
    data = list(db.deals.find()) if db.client else db.deals
    for item in data:
        if "_id" in item: item["_id"] = str(item["_id"])
    return data

# --- Step 1: Transcribe (Audio -> Text) ---
@app.post("/api/transcribe")
async def transcribe_endpoint(audio: UploadFile = File(...)):
    # Ensure extension
    original_name = audio.filename or "recording.webm"
    if not original_name.endswith(".webm"):
        original_name += ".webm"
        
    temp_filename = f"temp_{original_name}"
    try:
        with open(temp_filename, "wb") as buffer:
            shutil.copyfileobj(audio.file, buffer)
        
        file_size = os.path.getsize(temp_filename)
        print(f"🎤 Received Audio: {temp_filename} ({file_size} bytes)")
        
        if file_size < 1000:
            return JSONResponse(content={"status": "error", "message": "Audio file too small (Mic issue?)"}, status_code=400)
        
        # 1. Transcribe
        raw_text = speech.transcribe_file(temp_filename)

        if not raw_text:
            return JSONResponse(content={"status": "error", "message": "No speech detected"}, status_code=400)

        # 2. Check Coherence
        coherence_check = llm.check_sentence_coherence(raw_text)
        if not coherence_check["is_coherent"]:
            return JSONResponse(
                content={
                    "status": "error",
                    "message": coherence_check["message"]
                },
                status_code=400
            )

        # 3. Correct (Groq Llama 3)
        corrected_text = llm.correct_transcription(raw_text)

        return {"status": "success", "text": corrected_text}

    except Exception as e:
        return JSONResponse(content={"status": "error", "message": str(e)}, status_code=500)
    finally:
        if os.path.exists(temp_filename):
            os.remove(temp_filename)

# --- Global Context (For Demo) ---
active_context = {}

# --- Step 2: Execute (Text -> Action) ---
@app.post("/api/execute")
async def execute_endpoint(req: ExecuteRequest):
    global active_context
    print(f"🔍 DEBUG: Request Text: '{req.text}' | Current Context: {active_context}")
    text = req.text
    
    # Context Stitching
    if active_context.get("status") == "waiting_for_clarification":
        print(f"🔗 Stitching context: '{active_context['original_text']}' + '{text}'")
        full_text = f"{active_context['original_text']}. User Answered: {text}"
        active_context = {} # Reset
    elif active_context.get("status") == "waiting_for_override":
        # Do NOT stitch. We want the current text to be the justification.
        # But we need the ORIGINAL intent to re-trigger the check?
        # Actually, in the override block, we rely on the logic flow to re-create deal_data 
        # OR we need to pass pending_deal.
        # Simpler: Just treat current text as 'text' but let the logic block handle the 'status' check.
        # But wait, LLM will extract intent from "Manager Approved". 
        # Intent might be empty or invalid. We need to FORCE the CRM intent if we are in override mode.
        full_text = active_context['original_text'] # Re-use original deal text to re-generate deal_data objects
        # The 'text' variable holds the justification. We will access 'text' directly in the logic block.
    else:
        full_text = text

    try:
        # 1. Intent
        intent = llm.extract_intent(full_text)
        print(f"🧠 Extracted Intent: {intent}")
        
        response_msg = ""
        explanation = ""
        action_data = None
        action_result = None

        if intent.get("error") == "DOMAIN_VIOLATION":
            response_msg = f"⛔️ I cannot help with that. {intent.get('message')}"
            explanation = "Input rejected because it is outside the automotive service domain."
        else:
            action = intent.get("action_type")
            
            if action == "CHECK_INVENTORY":
                model_query = intent.get("vehicle_model")
                results = db.search_inventory(model_query)
                action_data = results
                action_result = results 
                
            elif intent.get("crm_update_required"):
                deal_data = {
                     "customer_info": {"name": intent.get("customer_name")},
                     "vehicle_info": {"model": intent.get("vehicle_model")},
                     "payment_type": intent.get("payment_type"),
                     "status": intent.get("transaction_status"),
                     "sale_price": intent.get("sale_price")
                }
                
                # --- SELF-HEALING CHECK (Missing Fields) ---
                from rules_engine import RulesEngine
                rules = RulesEngine(db)
                is_valid, missing_field, prompt_question = rules.check_missing_missing_fields(deal_data)
                
                print(f"🕵️‍♂️ Self-Healing Debug: Valid={is_valid}, Missing={missing_field}")
                
                if not is_valid:
                    print(f"🚑 Triggering Self-Healing for {missing_field}")
                    # STORE CONTEXT and Return Question
                    active_context = {
                        "status": "waiting_for_clarification",
                        "original_text": full_text
                    }
                    return {
                        "status": "success",
                        "next_action": "wait_for_input",
                        "intent": intent,
                        "response": f"🤔 {prompt_question}", # The Question
                        "explanation": f"Cannot process deal yet. Missing field: {missing_field}",
                        "data": None
                    }

                # --- FRAUD CHECK ---
                fraud_alerts = rules.check_anomalies(deal_data)
                
                if fraud_alerts:
                     # Check if we are already in override mode
                     if active_context.get("status") == "waiting_for_override":
                         # User replied to the alert. Check if they want to override.
                         # Simple logic: If text length > 3, assume it's a justification.
                         justification = text
                         print(f"🔓 OVERRIDE GRANTED: {justification}")
                         
                         deal_data["fraud_flags"] = fraud_alerts
                         deal_data["override_justification"] = justification
                         deal_id = db.create_deal_entry({"data": deal_data}, "FastAPI Agent (Overridden)")
                         
                         action_result = deal_id
                         active_context = {} # Reset
                         # Proceed to response generation
                     else:
                         # FIRST TIME ALERT -> BLOCK and WAIT
                         active_context = {
                            "status": "waiting_for_override",
                            "original_text": full_text, # Not needed for override, but good habit
                            "pending_deal": deal_data
                         }
                         
                         response_msg = f"⚠️ SYSTEM HOLD: {fraud_alerts[0]} \n\n🗣️ Say 'Manager Approved' to override, or 'Cancel'."
                         
                         return {
                            "status": "success",
                            "next_action": "wait_for_input",
                            "intent": intent,
                            "response": response_msg,
                            "data": fraud_alerts
                         }
                else:
                    # No Fraud
                    deal_id = db.create_deal_entry({"data": deal_data}, "FastAPI Agent")
                    action_result = deal_id

            # 2. Generate Response (XAI)
            try:
                xai_response = llm.generate_response(full_text, intent, action_result)
                if isinstance(xai_response, dict):
                    response_msg = xai_response.get("verbal_response", "Action Processed.")
                    explanation = xai_response.get("explanation", "Reasoning unavailable.")
                else:
                    response_msg = str(xai_response)
                    explanation = "Explanation unavailable."
            except Exception as e:
                print(f"❌ XAI Gen Error: {e}")
                response_msg = "Action Completed."
                explanation = "Explanation generation failed."

        return {
            "status": "success",
            "next_action": "complete",
            "intent": intent,
            "response": response_msg,
            "explanation": explanation,
            "data": action_data
        }

    except Exception as e:
        return JSONResponse(content={"status": "error", "message": str(e)}, status_code=500)

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 5001))
    uvicorn.run(app, host="0.0.0.0", port=port)
