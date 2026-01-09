from main import VoiceCRMSystem

if __name__ == "__main__":
    system = VoiceCRMSystem()

    # Example from user request
    # "Customer Rahul Sharma purchased a Hyundai Creta yesterday for cash."
    
    # Note: In our mock DB, "Rahul Sharma" exists. 
    # Let's try a NEW customer to show creation, or use the existing one.
    
    test_audio_input = "Customer Rahul Sharma purchased a Hyundai Creta yesterday for cash."
    
    system.process_voice_input(test_audio_input)
