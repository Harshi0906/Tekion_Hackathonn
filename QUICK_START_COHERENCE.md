# Quick Start: Sentence Coherence Checking

## What is it?
A new feature that validates if user speech makes sense before processing it. Prevents gibberish from entering your CRM.

## How to Use

### 1. Basic Usage (Python)

```python
from llm_service import LLMService

llm = LLMService()

# Check if text is coherent
result = llm.check_sentence_coherence("I sold a Honda Civic")

if result['is_coherent']:
    print("✅ Good to go!")
else:
    print(f"❌ {result['message']}")
```

### 2. In Voice Demo

```bash
python voice_demo.py
```

**What happens:**
1. You speak into the microphone
2. System transcribes your speech
3. **NEW**: Checks if it makes sense
4. If gibberish → asks you to speak clearly
5. If clear → processes normally

### 3. In Web API

**Endpoint**: `POST /api/transcribe`

**Response if incoherent:**
```json
{
  "status": "error",
  "message": "I couldn't understand that clearly. Please speak clearly and try again."
}
```

**Frontend automatically shows this error to the user.**

### 4. In Streamlit Dashboard

```bash
streamlit run app.py
```

Click "🎤 Start Listening" and speak. If unclear, you'll see:
- 🔴 Error message
- ⚠️ Warning to speak more clearly

## Testing

### Run Test Suite
```bash
python test_coherence.py
```

### Run Examples
```bash
python example_coherence_usage.py
```

## What Gets Flagged?

### ❌ Incoherent (Rejected)
- "uh um ah er"
- "blah blah blah"
- "test test test"
- "" (empty)
- "a" (too short)
- Background noise

### ✅ Coherent (Accepted)
- "I sold a Honda Civic to John"
- "Do we have Toyota in stock?"
- "Check inventory"
- "sold car" (brief but clear)
- "Honda" (single word but meaningful)

## Integration Checklist

✅ **Voice Demo** - Already integrated
✅ **FastAPI Server** - Already integrated  
✅ **Streamlit App** - Already integrated
✅ **React Frontend** - Works via API errors

## API Reference

### Method: `check_sentence_coherence(text)`

**Parameters:**
- `text` (str): The transcribed text to validate

**Returns:**
```python
{
    "is_coherent": bool,    # True if coherent, False if not
    "message": str          # Error message if incoherent, empty if coherent
}
```

**Example:**
```python
result = llm.check_sentence_coherence("uh um ah")
# Returns: {"is_coherent": False, "message": "I couldn't understand..."}

result = llm.check_sentence_coherence("sold Honda")
# Returns: {"is_coherent": True, "message": ""}
```

## Common Patterns

### Pattern 1: Early Exit
```python
coherence = llm.check_sentence_coherence(text)
if not coherence['is_coherent']:
    print(coherence['message'])
    return  # Exit early
# Continue processing...
```

### Pattern 2: Retry Loop
```python
for attempt in range(3):
    text = get_user_input()
    coherence = llm.check_sentence_coherence(text)
    if coherence['is_coherent']:
        break
    print("Please try again")
```

### Pattern 3: API Response
```python
coherence = llm.check_sentence_coherence(text)
if not coherence['is_coherent']:
    return JSONResponse(
        content={"error": coherence['message']},
        status_code=400
    )
```

## Configuration

**Model**: Groq Llama 3.3 70B  
**Temperature**: 0 (deterministic)  
**Latency**: ~200-500ms  
**Cost**: Minimal

## Troubleshooting

### Issue: Everything gets flagged as incoherent
**Solution**: Check your GROQ_API_KEY in `.env`

### Issue: Nothing gets flagged
**Solution**: The system is working! It's lenient by design.

### Issue: Too many false positives
**Solution**: Adjust the prompt in `llm_service.py` line 37-60

## Need Help?

1. Check `COHERENCE_CHECKING.md` for full documentation
2. Run `python example_coherence_usage.py` for examples
3. Run `python test_coherence.py` to verify it's working

## Quick Test

```bash
# Test in Python console
python3 -c "
from llm_service import LLMService
llm = LLMService()
print(llm.check_sentence_coherence('I sold a car'))
print(llm.check_sentence_coherence('uh um ah'))
"
```

Expected output:
```
{'is_coherent': True, 'message': ''}
{'is_coherent': False, 'message': 'I couldn't understand that clearly...'}
```

## That's It! 🎉

The feature is already integrated and working. Just use the system normally and it will automatically validate speech coherence.

