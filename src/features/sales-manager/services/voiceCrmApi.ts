import axios from 'axios';
import api from '../../../lib/api';
import { TranscribeResponse, ExecuteResponse, InventoryItem, Deal } from '../types/voiceCrm.types';

// Use environment variable or fallback to the provided ngrok URL
const API_BASE_URL = import.meta.env.VITE_VOICE_CRM_API_URL || 'https://sue-lionly-poisonously.ngrok-free.dev';

export const voiceCrmApi = {
    /**
     * Transcribe audio to text
     */
    transcribeAudio: async (audioBlob: Blob): Promise<TranscribeResponse> => {
        const formData = new FormData();
        formData.append('audio', audioBlob, 'recording.webm');

        const response = await axios.post<TranscribeResponse>(
            `${API_BASE_URL}/api/transcribe`,
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'ngrok-skip-browser-warning': 'true',
                },
            }
        );
        return response.data;
    },

    /**
     * Execute a text command
     */
    executeCommand: async (text: string): Promise<ExecuteResponse> => {
        const response = await axios.post<ExecuteResponse>(
            `${API_BASE_URL}/api/execute`,
            { text },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'ngrok-skip-browser-warning': 'true',
                },
            }
        );
        return response.data;
    },

    /**
     * Get inventory (Fetched from internal MongoDB Backend)
     */
    getInventory: async (): Promise<InventoryItem[]> => {
        // Fetch real vehicles from the internal API
        const response = await api.get<InventoryItem[]>('/vehicles');
        return response.data;
    },

    /**
     * Get deals (Fetched from External Voice CRM API)
     */
    getDeals: async (): Promise<Deal[]> => {
        const response = await axios.get<Deal[]>(`${API_BASE_URL}/api/deals`, {
            headers: {
                'ngrok-skip-browser-warning': 'true',
            },
        });
        return response.data;
    },
};
