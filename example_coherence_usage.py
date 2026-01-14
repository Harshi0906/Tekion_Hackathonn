#!/usr/bin/env python3
"""
Example: How to use the sentence coherence checking feature
"""

from llm_service import LLMService

def example_basic_usage():
    """Basic usage example"""
    print("\n" + "="*60)
    print("📚 EXAMPLE 1: Basic Coherence Checking")
    print("="*60)
    
    llm = LLMService()
    
    # Example 1: Valid input
    text1 = "I just sold a Honda Civic to John for 28k"
    result1 = llm.check_sentence_coherence(text1)
    
    print(f"\nInput: '{text1}'")
    print(f"Is Coherent: {result1['is_coherent']}")
    if not result1['is_coherent']:
        print(f"Message: {result1['message']}")
    
    # Example 2: Invalid input (gibberish)
    text2 = "uh um ah er"
    result2 = llm.check_sentence_coherence(text2)
    
    print(f"\nInput: '{text2}'")
    print(f"Is Coherent: {result2['is_coherent']}")
    if not result2['is_coherent']:
        print(f"Message: {result2['message']}")


def example_with_retry_logic():
    """Example with retry logic"""
    print("\n" + "="*60)
    print("📚 EXAMPLE 2: Coherence Check with Retry Logic")
    print("="*60)
    
    llm = LLMService()
    
    # Simulate user inputs (in real app, these would come from voice)
    user_inputs = [
        "uh um ah",           # First attempt - gibberish
        "blah blah",          # Second attempt - still gibberish
        "sold Honda Civic"    # Third attempt - valid!
    ]
    
    max_retries = 3
    
    for attempt, text in enumerate(user_inputs, 1):
        print(f"\n🎤 Attempt {attempt}/{max_retries}")
        print(f"User said: '{text}'")
        
        result = llm.check_sentence_coherence(text)
        
        if result['is_coherent']:
            print("✅ Input is coherent! Processing...")
            # Continue with normal processing
            break
        else:
            print(f"❌ {result['message']}")
            if attempt < max_retries:
                print("🔄 Please try again...")
            else:
                print("⚠️ Max retries reached. Please contact support.")


def example_integration_pattern():
    """Example showing integration pattern"""
    print("\n" + "="*60)
    print("📚 EXAMPLE 3: Full Integration Pattern")
    print("="*60)
    
    llm = LLMService()
    
    # Simulated transcribed text
    transcribed_text = "I want to buy a Toyota Camry"
    
    print(f"\n1️⃣ Transcribed: '{transcribed_text}'")
    
    # Step 1: Check coherence
    coherence = llm.check_sentence_coherence(transcribed_text)
    
    if not coherence['is_coherent']:
        print(f"❌ Coherence Check Failed: {coherence['message']}")
        return  # Exit early
    
    print("✅ Coherence Check Passed")
    
    # Step 2: Correct transcription
    print("\n2️⃣ Correcting transcription...")
    corrected = llm.correct_transcription(transcribed_text)
    print(f"Corrected: '{corrected}'")
    
    # Step 3: Extract intent
    print("\n3️⃣ Extracting intent...")
    intent = llm.extract_intent(corrected)
    print(f"Intent: {intent.get('action_type')}")
    print(f"Vehicle: {intent.get('vehicle_model')}")
    
    print("\n✅ Processing complete!")


def example_error_handling():
    """Example with proper error handling"""
    print("\n" + "="*60)
    print("📚 EXAMPLE 4: Error Handling")
    print("="*60)
    
    llm = LLMService()
    
    test_inputs = [
        "",                    # Empty string
        "   ",                 # Whitespace only
        "a",                   # Too short
        "Hello there",         # Valid
    ]
    
    for text in test_inputs:
        print(f"\nTesting: '{text}'")
        
        try:
            result = llm.check_sentence_coherence(text)
            
            if result['is_coherent']:
                print("  ✅ Coherent - proceed with processing")
            else:
                print(f"  ❌ Incoherent - {result['message']}")
                
        except Exception as e:
            print(f"  ⚠️ Error occurred: {e}")
            # Implement fallback logic here


if __name__ == "__main__":
    # Run all examples
    example_basic_usage()
    example_with_retry_logic()
    example_integration_pattern()
    example_error_handling()
    
    print("\n" + "="*60)
    print("✅ All examples completed!")
    print("="*60)

