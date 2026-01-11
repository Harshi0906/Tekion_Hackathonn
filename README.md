# 🎙️ AutoVoice CRM (Backend API)

An AI-powered Voice CRM for the Automotive Industry, built with **FastAPI**, **Groq (Whisper/Llama3)**, and **MongoDB**.

## 🚀 Features
- **Voice-to-Action**: Transcribes audio and immediately executes CRM tasks.
- **Fraud Detection**: Flags unusual discounts (>20%) or high velocity.
- **Self-Healing Data**: Interactively asks for missing fields (e.g., "What is the payment type?").
- **Explainable AI (XAI)**: Provides reasoning for every action taken.
- **Tesla Guardrail**: Enforces strict domain rules (No Teslas allowed).

## 🛠️ Setup

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Environment Variables**
   Create a `.env` file:
   ```
   GROQ_API_KEY=gsk_...
   ```

3. **Run Server**
   ```bash
   uvicorn server:app --reload --port 5001
   ```

## 🔌 API Endpoints

### 1. Transcribe Audio
*   **URL**: `/api/transcribe`
*   **Method**: `POST`
*   **Body**: `multipart/form-data` (file: `audio`)
*   **Response**:
    ```json
    { "status": "success", "text": "Sold a Honda Civic..." }
    ```

### 2. Execute Action (The "Brain")
*   **URL**: `/api/execute`
*   **Method**: `POST`
*   **Body**:
    ```json
    { "text": "Sold a Honda Civic..." }
    ```
*   **Response**:
    ```json
    {
      "status": "success",
      "next_action": "complete",
      "response": "✅ Deal Created",
      "explanation": "Valid data provided.",
      "data": { ... }
    }
    ```
    *   *Note*: If `next_action` is `wait_for_input`, the system expects a follow-up answer.

### 4. Expose to Internet (Ngrok)
To allow external websites or mobile apps to access your local API:
1.  **Install Ngrok**: `brew install --cask ngrok`
2.  **Authenticate**: `ngrok config add-authtoken <your-token>` (Get from dashboard.ngrok.com)
3.  **Start Tunnel**: `ngrok http 5001`
4.  **Copy URL**: Use the `https://....ngrok-free.app` URL as your API endpoint.
