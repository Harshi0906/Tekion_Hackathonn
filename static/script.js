document.addEventListener('DOMContentLoaded', () => {
    loadInventory();
    loadDeals();
});

const recordBtn = document.getElementById('recordBtn');
const statusText = document.getElementById('statusText');
const transcriptBox = document.getElementById('transcriptBox');
const voiceWave = document.getElementById('voiceWave');

let mediaRecorder;
let audioChunks = [];

recordBtn.addEventListener('click', async () => {
    // State: Recording -> Stop
    if (recordBtn.classList.contains('recording')) {
        stopRecording();
    } else {
        startRecording();
    }
});

async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const options = { mimeType: 'audio/webm;codecs=opus' };
        mediaRecorder = new MediaRecorder(stream, options);
        audioChunks = [];

        mediaRecorder.ondataavailable = event => {
            audioChunks.push(event.data);
        };

        mediaRecorder.onstop = sendAudioToServer;

        mediaRecorder.start();

        // UI Updates
        recordBtn.classList.add('recording');
        statusText.innerText = "Listening... (Tap to Stop)";
        voiceWave.classList.add('active');
        transcriptBox.innerText = "";

    } catch (err) {
        console.error("Mic Error:", err);
        statusText.innerText = "Microphone Access Denied";
    }
}

function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
        // UI Updates
        recordBtn.classList.remove('recording');
        voiceWave.classList.remove('active');
        statusText.innerText = "Processing...";
    }
}

async function sendAudioToServer() {
    const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');

    try {
        statusText.innerText = "Transcribing...";

        // --- STEP 1: Transcribe ---
        const transRes = await fetch('/api/transcribe', {
            method: 'POST',
            body: formData
        });
        const transResult = await transRes.json();

        if (transResult.status !== 'success') {
            throw new Error(transResult.message);
        }

        const userText = transResult.text;
        transcriptBox.innerHTML = `<span class="transcript-user">You: "${userText}"</span>`;
        statusText.innerText = "Processing Logic...";

        // --- STEP 2: Execute ---
        const execRes = await fetch('/api/execute', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: userText })
        });
        const execResult = await execRes.json();

        if (execResult.status === 'success') {

            // Check Next Action
            if (execResult.next_action === 'wait_for_input') {
                statusText.innerText = "Waiting for your reply... (Tap Mic)";
                statusText.style.color = "#ffeb3b"; // Yellow warning
                // Optional: Auto-start mic? No, better let user tap.
            } else {
                statusText.innerText = "Complete";
                statusText.style.color = "#4CAF50"; // Green success
            }

            transcriptBox.innerHTML += `
                <span class="transcript-ai">AI: ${execResult.response}</span>
                <div style="font-size: 0.8rem; color: #aaa; margin-top: 10px; border-left: 3px solid #00f3ff; padding-left: 10px;">
                    <i>🛡️ XAI: ${execResult.explanation || "Action Verified"}</i>
                </div>
            `;

            // Refresh tables
            loadInventory();
            loadDeals();
        } else {
            throw new Error(execResult.message);
        }

    } catch (error) {
        console.error(error);
        statusText.innerText = "Error";
        transcriptBox.innerText += `\n❌ ${error.message}`;
    }
}

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');

    document.querySelectorAll('nav li').forEach(el => el.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

async function loadInventory() {
    const res = await fetch('/api/inventory');
    const data = await res.json();
    const tbody = document.getElementById('inventoryTableBody');
    tbody.innerHTML = '';

    data.forEach(item => {
        const row = `<tr>
            <td>${item.model}</td>
            <td>${item.year}</td>
            <td>${item.color}</td>
            <td>$${item.price.toLocaleString()}</td>
            <td><span style="color: #4CAF50">${item.status}</span></td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

async function loadDeals() {
    const res = await fetch('/api/deals');
    const data = await res.json();
    const tbody = document.getElementById('dealsTableBody');
    tbody.innerHTML = '';

    data.forEach(deal => {
        const row = `<tr>
            <td>${deal.deal_id}</td>
            <td>${deal.data.customer_info?.name || 'Unknown'}</td>
            <td>${deal.data.vehicle_info?.model || 'Unknown'}</td>
            <td>${deal.status}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}
