# Sentence Coherence Checking Feature

## Overview
The AutoVoice CRM system now includes intelligent sentence coherence checking to validate that user speech input is understandable before processing. This prevents the system from attempting to process gibberish, background noise, or unclear audio.

## How It Works

### 1. **Coherence Validation**
After speech is transcribed, the system uses AI to determine if the text is coherent:
- ✅ **Coherent**: Forms a complete or partial sentence with clear intent
- ❌ **Incoherent**: Gibberish, random sounds, or audio artifacts

### 2. **Processing Flow**
```
User Speaks → Transcribe → Check Coherence → Correct Transcription → Extract Intent → Execute
                                    ↓
                            If Incoherent: Ask user to speak clearly
```

### 3. **What Gets Flagged as Incoherent**
- Random sounds: "uh um ah er"
- Gibberish: "blah blah blah"
- Repetitive noise: "test test test"
- Too short: Single characters or very short inputs
- Background noise artifacts

### 4. **What Passes as Coherent**
- Complete sentences: "I just sold a Honda Civic to John"
- Partial but clear: "sold car", "Honda Civic"
- Questions: "Do we have Toyota in stock?"
- Commands: "Check inventory"

## Implementation

### Backend (Python)

#### New Method in `llm_service.py`:
```python
def check_sentence_coherence(self, text):
    """
    Validates if the transcribed text makes sense and is coherent.
    Returns a dict with 'is_coherent' (bool) and 'message' (str).
    """
```

#### Integration Points:

**1. Voice Demo (`voice_demo.py`)**
```python
# Check coherence before processing
coherence_check = llm.check_sentence_coherence(text)
if not coherence_check["is_coherent"]:
    print(f"🗣️ {coherence_check['message']}")
    return
```

**2. FastAPI Server (`server.py`)**
```python
# In /api/transcribe endpoint
coherence_check = llm.check_sentence_coherence(raw_text)
if not coherence_check["is_coherent"]:
    return JSONResponse(
        content={"status": "error", "message": coherence_check["message"]}, 
        status_code=400
    )
```

**3. Streamlit App (`app.py`)**
```python
coherence_check = llm.check_sentence_coherence(text)
if not coherence_check["is_coherent"]:
    st.error(f"🗣️ {coherence_check['message']}")
    st.warning("Please try again and speak more clearly.")
```

### Frontend (React)

The React frontend automatically handles coherence errors through the existing error handling:
- Error message is displayed in the chat
- User is prompted to try again
- Recording can be restarted immediately

## User Experience

### Before Coherence Checking:
```
User: *mumbles* "uh um ah"
System: *tries to process* → Creates invalid CRM entry or crashes
```

### After Coherence Checking:
```
User: *mumbles* "uh um ah"
System: "I couldn't understand that clearly. Please speak clearly and try again."
User: *speaks clearly* "I sold a Honda Civic to John"
System: ✅ Processes successfully
```

## Testing

Run the test script to verify coherence checking:
```bash
python test_coherence.py
```

This will test various inputs including:
- Valid automotive commands
- Gibberish and noise
- Edge cases (very short inputs)

## Benefits

1. **Better UX**: Users get immediate feedback if their speech wasn't clear
2. **Data Quality**: Prevents garbage data from entering the CRM
3. **Error Prevention**: Catches issues before expensive processing
4. **User Guidance**: Helps users understand they need to speak more clearly

## Configuration

The coherence check uses:
- **Model**: Groq Llama 3.3 70B
- **Temperature**: 0 (deterministic)
- **Response Format**: JSON

To adjust sensitivity, modify the prompt in `llm_service.py` → `check_sentence_coherence()`

## Error Messages

Default message when incoherent:
> "I couldn't understand that clearly. Please speak clearly and try again."

This message is user-friendly and actionable.

