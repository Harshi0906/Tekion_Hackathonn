# 🚀 Quick Start Guide - AutoVoice CRM

## Prerequisites

✅ Python 3.9+ installed
✅ Node.js 16+ installed
✅ GROQ_API_KEY in `.env` file (already configured)

## Step-by-Step Startup

### Option 1: Automatic Startup (Recommended)

Run the startup script:
```bash
chmod +x start.sh
./start.sh
```

This will:
1. Install Python dependencies
2. Install Node dependencies
3. Start the backend server (port 5001)
4. Start the frontend dev server (port 5173)

### Option 2: Manual Startup

#### Terminal 1 - Backend Server

```bash
# Activate virtual environment (if using venv)
source venv/bin/activate

# Install Python dependencies (first time only)
pip install -r requirements.txt

# Start the FastAPI server
python server.py
```

**Expected output:**
```
⚡️ Initializing FastAPI Services...
🌱 Seeding Mock Inventory...
INFO:     Started server process
INFO:     Uvicorn running on http://0.0.0.0:5001
```

#### Terminal 2 - Frontend (React + Vite)

```bash
# Install Node dependencies (first time only)
npm install

# Start the development server
npm run dev
```

**Expected output:**
```
VITE v4.4.5  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

## Access the Application

### Frontend (React App)
🌐 **URL**: http://localhost:5173

**Features:**
- Customer Portal
- Sales Manager Dashboard with Voice CRM
- Voice recording and transcription
- Real-time CRM updates

### Backend API
🌐 **URL**: http://localhost:5001

**Endpoints:**
- `GET /` - Simple web interface
- `POST /api/transcribe` - Transcribe audio to text
- `POST /api/execute` - Execute voice commands
- `GET /api/inventory` - Get inventory
- `GET /api/deals` - Get deals

### API Documentation
🌐 **URL**: http://localhost:5001/docs (FastAPI Swagger UI)

## Testing the Coherence Feature

### 1. Via Voice Demo (Console)
```bash
python voice_demo.py
```
Speak into your microphone. If you speak gibberish, it will ask you to speak clearly!

### 2. Via Web Interface
1. Go to http://localhost:5173
2. Navigate to Sales Manager Dashboard
3. Click the microphone button
4. Speak clearly: "I sold a Honda Civic to John"
5. Try speaking gibberish: "uh um ah" - you'll see an error!

### 3. Via Test Script
```bash
python test_coherence.py
```

### 4. Via Example Script
```bash
python example_coherence_usage.py
```

## Troubleshooting

### Backend Issues

**Problem**: `ModuleNotFoundError: No module named 'groq'`
```bash
pip install -r requirements.txt
```

**Problem**: `GROQ_API_KEY not found`
- Check `.env` file exists in project root
- Verify it contains: `GROQ_API_KEY=gsk_...`

**Problem**: Port 5001 already in use
```bash
# Kill the process using port 5001
lsof -ti:5001 | xargs kill -9

# Or change port in server.py (line 250)
```

### Frontend Issues

**Problem**: `npm: command not found`
- Install Node.js from https://nodejs.org/

**Problem**: Dependencies not installed
```bash
npm install
```

**Problem**: Port 5173 already in use
```bash
# Kill the process
lsof -ti:5173 | xargs kill -9
```

**Problem**: API connection failed
- Make sure backend is running on port 5001
- Check `src/features/sales-manager/services/voiceCrmApi.ts` line 6
- Update `VITE_VOICE_CRM_API_URL` if needed

### Voice Recording Issues

**Problem**: Microphone not working
- Grant browser microphone permissions
- Check browser console for errors
- Try Chrome/Edge (best compatibility)

**Problem**: "Audio file too small"
- Speak louder and longer
- Check microphone is working
- Try a different browser

## Environment Variables

### Backend (.env)
```bash
GROQ_API_KEY=gsk_...
```

### Frontend (optional)
Create `.env.local` in project root:
```bash
VITE_VOICE_CRM_API_URL=http://localhost:5001
```

## Quick Commands Reference

```bash
# Backend
python server.py              # Start FastAPI server
python voice_demo.py          # Voice demo (console)
python test_coherence.py      # Test coherence feature
streamlit run app.py          # Streamlit dashboard

# Frontend
npm run dev                   # Start dev server
npm run build                 # Build for production
npm run preview               # Preview production build

# Both (using startup script)
./start.sh                    # Start everything
```

## What to Expect

### First Request Flow:
1. **User speaks**: "I sold a Honda Civic to John for 28k"
2. **Transcription**: Audio → Text via Groq Whisper
3. **✨ NEW: Coherence Check**: Validates text makes sense
4. **Correction**: Fixes any typos/phonetic errors
5. **Intent Extraction**: Understands it's a car sale
6. **Validation**: Checks for missing fields, fraud
7. **CRM Update**: Saves to database
8. **Response**: "✅ Deal created! ID: abc123"

### If You Speak Gibberish:
1. **User speaks**: "uh um ah er"
2. **Transcription**: "uh um ah er"
3. **✨ Coherence Check**: ❌ FAILS
4. **Response**: "I couldn't understand that clearly. Please speak clearly and try again."
5. **User can retry immediately**

## Next Steps

1. ✅ Start the servers (see above)
2. ✅ Open http://localhost:5173
3. ✅ Try the voice recording feature
4. ✅ Test with clear speech
5. ✅ Test with gibberish to see coherence checking
6. ✅ Check the API docs at http://localhost:5001/docs

## Need Help?

- Check `COHERENCE_CHECKING.md` for feature details
- Check `CHANGES_SUMMARY.md` for what was changed
- Run `python test_coherence.py` to verify setup
- Check browser console for frontend errors
- Check terminal for backend errors

## Success Indicators

✅ Backend running: See "Uvicorn running on http://0.0.0.0:5001"
✅ Frontend running: See "Local: http://localhost:5173/"
✅ Can access frontend: Browser shows the app
✅ Can record voice: Microphone button works
✅ Coherence working: Gibberish gets rejected

Happy coding! 🎉

