# 🎙️ AutoVoice CRM - Hackathon Presentation Guide

## ⏱️ The Pitch (60 Seconds)

**"Good Morning Judges. This is AutoVoice."**

"Traditional CRMs are broken. Salespeople hate them because they have to type data into endless forms while the customer is waiting. It's slow, error-prone, and kills the deal flow."

"AutoVoice is the **first Voice-Native CRM** that doesn't just record—it **thinks**."

"With AutoVoice, a salesperson can say: *'I just sold a Tesla Model 3 for $45k.'* and our AI:"
1.  **Understands** the car and price.
2.  **Validates** the inventory in real-time.
3.  **Detects Fraud** (if the price is too low).
4.  **Auto-Heals** missing data by asking simple follow-up questions.
5.  **Explains** every action it takes (XAI).

"We built this using **FastAPI**, **Groq Llama 3**, and **Mongo**. It's fast, secure, and ready for the future of automotive sales."

---

## 🎭 Live Demo Script

**Step 1: The Happy Path**
*   **You**: "Do we have any Red cars?"
*   **AI**: Lists cars.
*   **You**: "Sold a Honda Civic to John."
*   **AI**: "How is he paying?" (Self-Healing in action!)
*   **You**: "Cash."
*   **AI**: "Deal Created."

**Step 2: The Guardrail (No Teslas)**
*   **You**: "Sold a Tesla Model 3."
*   **AI**: "⛔️ We do not sell Teslas." (Domain Violation)

**Step 3: The Fraud Catch**
*   **You**: "Sold a Ford Mustang for 5 dollars."
*   **AI**: "⚠️ SYSTEM HOLD: Unusual Discount! Say 'Manager Approved' to override."
*   **You**: "Manager Approved."
*   **AI**: "🔓 Deal Created (Overridden)."

---

## ❓ Panel Q&A Cheat Sheet

**Q: How do you handle hallucinations?**
A: "We use a **Strict Schema Extraction** prompted with specialized JSON output. We also have a **Rules Engine** (Python) that validates every field (Price, Model) against the real database *before* committing. The AI is the interface, not the database."

**Q: Is this scalable?**
A: "Yes. The backend is **FastAPI** (Async) and stateless. The database is MongoDB. We can deploy this on Kubernetes or Render and handle thousands of concurrent voice streams."

**Q: Why Groq?**
A: "Speed. For a voice interface, latency is the enemy. Groq gives us Llama 3 inference in milliseconds, making the conversation feel natural."
