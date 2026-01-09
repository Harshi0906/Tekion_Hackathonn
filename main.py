from speech_service import SpeechService
from llm_service import LLMService
from rules_engine import RulesEngine
from rules_engine import RulesEngine
from crm_service import CRMService
from database import Database

class VoiceCRMSystem:
    def __init__(self):
        self.db = Database()
        self.speech = SpeechService()
        self.llm = LLMService()
        self.rules = RulesEngine(self.db)
        self.crm = CRMService(self.db)

    def process_voice_input(self, audio_input):
        print("\n" + "="*50)
        print("🚀 STARTING PIPELINE")
        print("="*50)

        # Step 1: Speech to Text
        text = self.speech.transcribe_audio(audio_input)
        print(f"📝 Transcribed Text: \"{text}\"")

        # Step 2: Intent Extraction (Gemini)
        extracted_data = self.llm.extract_intent(text)
        print(f"🧠 Extracted Data: {extracted_data}")

        if extracted_data.get("error"):
            print("❌ Stopping: LLM Error.")
            return

        # Step 3: Validation
        is_valid, message = self.rules.validate_action(extracted_data)
        if not is_valid:
            print(f"⛔ Validaton Failed: {message}")
            return

        # Step 4: CRM Update
        self.crm.execute_update(extracted_data)
        
        # Show final state
        self.db.print_db_state()
