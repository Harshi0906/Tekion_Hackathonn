from speech_service import SpeechService
from llm_service import LLMService
# from rules_engine import RulesEngine
# from crm_service import CRMService
from database_mongo import MongoDatabase
import json

def run_voice_demo():
    print("\n" + "="*60)
    print("🎙️  VOICE CRM DEMO (Speak naturally!)")
    print("="*60)
    
    # 1. Initialize Services
    speech = SpeechService()
    llm = LLMService()
    db = MongoDatabase()
    
    # 2. Record & Transcribe
    text = speech.listen_and_transcribe()

    if not text:
        print("❌ No text captured. Exiting.")
        return

    print(f"\n📝 You said: \"{text}\"")

    # 2a. Check Sentence Coherence
    coherence_check = llm.check_sentence_coherence(text)
    if not coherence_check["is_coherent"]:
        print(f"\n🗣️ {coherence_check['message']}")
        print("Please try again and speak more clearly.")
        return

    # 2b. Auto-Correct Transcription
    corrected_text = llm.correct_transcription(text)
    if corrected_text != text:
        print(f"✨ Corrected to: \"{corrected_text}\"")

    # 3. Understand (Groq)
    intent_data = llm.extract_intent(corrected_text)
    
    # 4. Check for Guardrail Rejection
    if intent_data.get("error") == "DOMAIN_VIOLATION":
        print(f"\n⛔️ BLOCKED BY GUARDRAILS: {intent_data.get('message')}")
        return

    print("\n🧠 AI Understood:")
    print(json.dumps(intent_data, indent=2))
    
    # --- AUTO-SEED FOR DEMO (If Mock Mode) ---
    if isinstance(db.inventory, list) and not db.inventory: 
        print("\n(⚠️ Mock Mode: Auto-seeding 3 cars for test...)")
        db.inventory.append({"model": "Tesla Model 3", "year": 2024, "color": "Red", "price": 45000})
        db.inventory.append({"model": "Tesla Model Y", "year": 2023, "color": "White", "price": 48000})
        db.inventory.append({"model": "Toyota Camry", "year": 2022, "color": "Blue", "price": 28000})
        db.inventory.append({"model": "Toyota Aqua", "year": 2022, "color": "Silver", "price": 22000})

    # 5. Handle Actions
    action = intent_data.get("action_type")
    
    if action == "CHECK_INVENTORY":
        model_query = intent_data.get("vehicle_model")
        print(f"\n🔍 Searching Inventory for: '{model_query}'...")
        
        results = db.search_inventory(model_query)
        
        if results:
            print(f"✅ Found {len(results)} matches:")
            for car in results:
                print(f"   - {car['year']} {car['model']} ({car['color']}) - ${car['price']:,}")
        else:
            print("❌ No matching cars found in stock.")

    elif intent_data.get("crm_update_required"):
        print("\n🗄️  Saving to MongoDB...")
        
        # Prepare deal data from the flat LLM JSON
        deal_entry = {
             "customer_info": {
                 "name": intent_data.get("customer_name")
             },
             "vehicle_info": {
                 "model": intent_data.get("vehicle_model")
             },
             "payment_type": intent_data.get("payment_type"),
             "status": intent_data.get("transaction_status")
        }
        
        deal_id = db.create_deal_entry({"data": deal_entry}, created_by_role="Voice AI Agent")
        print(f"✅ Saved Deal ID: {deal_id}")


if __name__ == "__main__":
    run_voice_demo()
