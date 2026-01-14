#!/usr/bin/env python3
"""
Test script for sentence coherence checking functionality.
This demonstrates how the system validates if speech input makes sense.
"""

from llm_service import LLMService

def test_coherence_checking():
    print("\n" + "="*60)
    print("🧪 TESTING SENTENCE COHERENCE CHECKING")
    print("="*60)
    
    llm = LLMService()
    
    # Test cases
    test_cases = [
        # Valid cases
        ("I just sold a Honda Civic to John for 28k", True),
        ("Do we have any Toyota Camry in stock?", True),
        ("Customer wants to schedule a test drive", True),
        ("Check inventory for Ford Mustang", True),
        
        # Invalid cases - gibberish
        ("uh um ah er", False),
        ("blah blah blah", False),
        ("test test test", False),
        ("", False),
        ("a", False),
        
        # Edge cases - should be valid (user trying to communicate)
        ("sold car", True),
        ("Honda", True),
        ("customer John", True),
    ]
    
    print("\n🔍 Running coherence tests...\n")
    
    passed = 0
    failed = 0
    
    for text, expected_coherent in test_cases:
        result = llm.check_sentence_coherence(text)
        is_coherent = result["is_coherent"]
        
        # Check if result matches expectation
        if is_coherent == expected_coherent:
            status = "✅ PASS"
            passed += 1
        else:
            status = "❌ FAIL"
            failed += 1
        
        print(f"{status} | Input: '{text}'")
        print(f"         Expected: {'Coherent' if expected_coherent else 'Incoherent'}")
        print(f"         Got: {'Coherent' if is_coherent else 'Incoherent'}")
        if not is_coherent:
            print(f"         Message: {result['message']}")
        print()
    
    print("="*60)
    print(f"📊 RESULTS: {passed} passed, {failed} failed out of {len(test_cases)} tests")
    print("="*60)

if __name__ == "__main__":
    test_coherence_checking()

