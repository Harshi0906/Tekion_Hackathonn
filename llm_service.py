import os
import json
import time
from groq import Groq
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class LLMService:
    def __init__(self):
        self.api_key = os.getenv("GROQ_API_KEY")
        if not self.api_key:
            print("⚠️ WARNING: GROQ_API_KEY not found in environment variables.")
            print("   Please set it in a .env file.")
            self.client = None
        else:
            try:
                self.client = Groq(api_key=self.api_key)
            except Exception as e:
                print(f"⚠️ Groq Init Error: {e}")
                self.client = None

    def correct_transcription(self, text):
        """
        Uses Groq to fix phonetic/spelling errors in the transcription based on automotive context.
        """
        if not self.client: return text

        print(f"🔧 Correcting transcription: '{text}'...")
        prompt = f"""
        You are an Automotive Speech Correction AI.
        Your job is to fix spelling, phonetic, and context errors in the following text.
        
        Rules:
        - Fix car brand names (e.g., "Toyoda" -> "Toyota", "Hundai" -> "Hyundai", "Oca" -> "Aqua").
        - Fix model names (e.g., "Modle" -> "Model").
        - Keep the rest of the sentence natural.
        - Output ONLY the corrected text. No explanations.

        Input: "{text}"
        """
        try:
            completion = self.client.chat.completions.create(
                messages=[{"role": "user", "content": prompt}],
                model="llama-3.3-70b-versatile",
                temperature=0
            )
            return completion.choices[0].message.content.strip()
        except Exception as e:
            print(f"⚠️ Correction failed: {e}")
            return text

    def generate_response(self, text, intent_data, action_result):
        """
        Generates a natural language response based on the user's input, the AI's intent understanding, and the system's action result.
        """
        if not self.client: return "System processed your request."
        
        print(f"💬 Generating response for: {intent_data.get('action_type')}...")
        
        system_context = ""
        if intent_data.get("action_type") == "CHECK_INVENTORY":
            if action_result:
                # Summarize findings for the LLM
                cars_found = ", ".join([f"{c['year']} {c['model']} ({c['color']})" for c in action_result[:3]])
                system_context = f"System Context: The inventory search returned {len(action_result)} matches: {cars_found}..."
            else:
                system_context = "System Context: The inventory search returned NO matches."
        
        elif intent_data.get("action_type") == "CAR_PURCHASE":
            system_context = f"System Context: A deal has been successfully draft created with ID: {action_result}"

        prompt = f"""
        You are the Voice of the AutoVoice CRM.
        User said: "{text}"
        Your Intent: {json.dumps(intent_data)}
        System Action Result: {system_context}

        Task: Generate a JSON response with two fields:
        1. "verbal_response": A friendly, professional, short verbal response (1-2 sentences) confirming the action.
        2. "explanation": A technical/compliance explanation starting with "Action taken because...". Explain WHY the action was valid (e.g. "Inventory checked and found available", "Required fields present").

        Output JSON ONLY.
        """
        
        try:
            completion = self.client.chat.completions.create(
                messages=[{"role": "user", "content": prompt}],
                model="llama-3.3-70b-versatile",
                temperature=0.7,
                response_format={"type": "json_object"}
            )
            return json.loads(completion.choices[0].message.content.strip())
        except Exception as e:
            print(f"⚠️ Response Gen failed: {e}")
            return {"verbal_response": "Request processed.", "explanation": "Logic executed successfully."}

    def extract_intent(self, text):
        """
        Sends text to Groq (Llama3) to extract intent and entities in JSON format.
        """
        print(f"🧠 Sending text to Groq: '{text[:50]}...'")

        if not self.client:
             return {"error": "Groq Client not initialized", "crm_update_required": False}

        prompt = f"""
        You are a specialized Automotive CRM AI.
        
        ⛔️ STRICT GUARDRAILS (SECURITY PROTOCOL):
        1. **SCOPE RESTRICTION**: You are ONLY allowed to process requests related to:
           - Car purchases/sales
           - Test drives
           - Vehicle inquiries
           - Service/Maintenance appointments
           - F&I (Finance & Insurance) discussions
        
        2. **REJECTION POLICY**: If the input is unrelated to the above (e.g., "Write a poem", "What is the weather", "Political opinion"), you MUST reject it immediately.
           - Return JSON: {{ "error": "DOMAIN_VIOLATION", "crm_update_required": false, "message": "Input is outside the automotive domain." }}

        3. **AUTOCORRECTION & CONTEXTUAL REPAIR**:
        - You MUST intelligently correct phonetic or transcription errors based on automotive context.
        - Examples: "Toyoda" -> "Toyota", "Hundai" -> "Hyundai", "Modle Y" -> "Model Y".
        - Fix "sales manager" or "f and i" if transcribed incorrectly.
        - Infer implied models if the context is obvious (e.g., "Mustang" -> "Ford Mustang").

        4. **OUTPUT FORMAT**:
        From the salesperson text, identify:
        1. action_type (e.g., CAR_PURCHASE, TEST_DRIVE, INQUIRY, CHECK_INVENTORY)
        2. customer_name (if applicable)
        3. vehicle_model (the car they are looking for)
        4. payment_type (if applicable)
        5. transaction_status (e.g., Completed, Interested, Scheduled)
        6. sale_price (extract numeric value if mentioned, e.g. "Sold for 20k" -> 20000)

        If the action is looking up cars (e.g. "What availablility?", "Do we have X?"), set "action_type": "CHECK_INVENTORY".
        If the action indicates a completed sale, return "crm_update_required": true.
        If it's just an inquiry, return "crm_update_required": true (update lead).
        
        respond ONLY in valid JSON. Do not include markdown formatting.

        Salesperson text: "{text}"
        """

        try:
            chat_completion = self.client.chat.completions.create(
                messages=[
                    {
                        "role": "user",
                        "content": prompt,
                    }
                ],
                model="llama-3.3-70b-versatile",
                temperature=0,
                response_format={"type": "json_object"},
            )
            
            response_content = chat_completion.choices[0].message.content
            # Clean up just in case, though Groq JSON mode is usually good
            clean_text = response_content.replace("```json", "").replace("```", "").strip()
            data = json.loads(clean_text)
            return data
        except Exception as e:
            print(f"❌ Groq Error: {e}")
            return {
                "error": str(e),
                "crm_update_required": False
            }

if __name__ == "__main__":
    llm = LLMService()
    
    # Test 1: Valid
    print("\n--- Test 1: Valid Automotive Request ---")
    response = llm.extract_intent("Customer wants to buy a Tesla Model 3")
    print(json.dumps(response, indent=2))
    
    # Test 2: Invalid (Guardrail Check)
    print("\n--- Test 2: Invalid Request (Poetry) ---")
    response = llm.extract_intent("Write a poem about the sea")
    print(json.dumps(response, indent=2))
