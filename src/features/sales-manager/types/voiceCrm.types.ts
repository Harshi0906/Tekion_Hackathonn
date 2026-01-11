export interface TranscribeResponse {
    status: string;
    text: string;
}

export interface ExecuteResponse {
    status: string;
    next_action: string;
    response: string;
    explanation?: string;
    data?: any;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    status?: 'processing' | 'success' | 'error';
    metadata?: {
        next_action?: string;
        explanation?: string;
    };
}

export interface VoiceCRMConfig {
    apiUrl: string;
}

export interface InventoryItem {
    [key: string]: any;
}

export interface Deal {
    [key: string]: any;
}
