import sys
print(f"Python Executable: {sys.executable}")

print("--- Testing Imports ---")
try:
    import speech_recognition as sr
    print("✅ speech_recognition imported successfully")
except ImportError as e:
    print(f"❌ speech_recognition FAILED: {e}")
except Exception as e:
    print(f"❌ speech_recognition ERROR: {e}")

try:
    import whisper
    print("✅ whisper imported successfully")
except ImportError as e:
    print(f"❌ whisper FAILED: {e}")
except Exception as e:
    print(f"❌ whisper ERROR: {e}")

try:
    import pyaudio
    print("✅ pyaudio imported successfully")
except ImportError as e:
    print(f"❌ pyaudio FAILED: {e}")
except Exception as e:
    print(f"❌ pyaudio ERROR: {e}")
