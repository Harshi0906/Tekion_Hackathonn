import os
import time
from groq import Groq
import speech_recognition as sr
from dotenv import load_dotenv

# Ensure local ffmpeg is found (still needed for PyAudio/SpeechRecognition to save file)
os.environ["PATH"] += os.pathsep + os.getcwd()

load_dotenv()

class SpeechService:
    def __init__(self):
        self.groq_api_key = os.getenv("GROQ_API_KEY")
        self.client = None
        
        if self.groq_api_key and "gsk_" in self.groq_api_key:
             try:
                self.client = Groq(api_key=self.groq_api_key)
                print("🚀 Groq Whisper API Client Loaded.")
             except Exception as e:
                print(f"⚠️ Groq Init Error: {e}")
        else:
             print("⚠️ Groq API Key missing or invalid in .env. Voice might fail.")

    def listen_and_transcribe(self):
        """
        Records audio from the microphone and sends to Groq Whisper API.
        """
        if not self.client:
             print("❌ Groq Client not initialized. Please check GROQ_API_KEY in .env")
             return input("✍️  Fallback - Type your message: ")

        r = sr.Recognizer()
        temp_filename = "temp_voice.wav"

        try:
            with sr.Microphone() as source:
                print("\n🎙️  LISTENING... (Speak now!)")
                r.adjust_for_ambient_noise(source, duration=1)
                # Shorter timeout for snappier experience
                audio = r.listen(source, timeout=10, phrase_time_limit=15)
                print("⏳ Processing Audio with Groq...")
                
                with open(temp_filename, "wb") as f:
                    f.write(audio.get_wav_data())

                # Send to Groq API
                with open(temp_filename, "rb") as file:
                    transcription = self.client.audio.transcriptions.create(
                      file=(temp_filename, file.read()),
                      model="whisper-large-v3",
                      temperature=0,
                      response_format="verbose_json",
                    )
                
                text = transcription.text.strip()
                
                if os.path.exists(temp_filename):
                    os.remove(temp_filename)
                return text
        except Exception as e:
            print(f"❌ Voice/Groq Error: {e}")
            return input("✍️  Fallback - Type your message: ")

    def transcribe_file(self, file_path):
        """
        Transcribes a pre-recorded audio file using Groq Whisper.
        """
        if not self.client:
             print("❌ Groq Client not initialized.")
             return ""

        try:
            print(f"⏳ Transcribing file: {file_path}...")
            # Send to Groq API
            with open(file_path, "rb") as file:
                transcription = self.client.audio.transcriptions.create(
                  file=(file_path, file.read()),
                  model="whisper-large-v3",
                  temperature=0,
                  response_format="verbose_json",
                )
            
            return transcription.text.strip()
        except Exception as e:
            print(f"❌ Groq Transcription Error: {e}")
            return ""

    def transcribe_audio(self, audio_source):
        return audio_source
