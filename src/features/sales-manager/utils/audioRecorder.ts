export class AudioRecorder {
    private mediaRecorder: MediaRecorder | null = null;
    private audioChunks: Blob[] = [];
    private stream: MediaStream | null = null;

    /**
     * Request microphone permission and initialize recorder
     */
    async initialize(): Promise<void> {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch (error) {
            throw new Error('Microphone permission denied or not available');
        }
    }

    /**
     * Start recording audio
     */
    async startRecording(): Promise<void> {
        if (!this.stream) {
            await this.initialize();
        }

        this.audioChunks = [];

        // Use webm format for better compatibility
        const options = { mimeType: 'audio/webm' };

        try {
            this.mediaRecorder = new MediaRecorder(this.stream!, options);
        } catch (error) {
            // Fallback to default mime type if webm is not supported
            this.mediaRecorder = new MediaRecorder(this.stream!);
        }

        this.mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                this.audioChunks.push(event.data);
            }
        };

        this.mediaRecorder.start();
    }

    /**
     * Stop recording and return audio blob
     */
    async stopRecording(): Promise<Blob> {
        return new Promise((resolve, reject) => {
            if (!this.mediaRecorder) {
                reject(new Error('No active recording'));
                return;
            }

            this.mediaRecorder.onstop = () => {
                const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
                resolve(audioBlob);
            };

            this.mediaRecorder.stop();
        });
    }

    /**
     * Check if currently recording
     */
    isRecording(): boolean {
        return this.mediaRecorder?.state === 'recording';
    }

    /**
     * Clean up resources
     */
    cleanup(): void {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        this.mediaRecorder = null;
        this.audioChunks = [];
    }

    /**
     * Check if browser supports audio recording
     */
    static isSupported(): boolean {
        return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    }
}
