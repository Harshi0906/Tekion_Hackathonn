import { useState, useRef, useEffect } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { ChatMessage } from './ChatMessage';
import { VoiceRecorder } from './VoiceRecorder';
import { voiceCrmApi } from '../services/voiceCrmApi';
import { ChatMessage as ChatMessageType } from '../types/voiceCrm.types';

export const VoiceCRMChat = () => {
    const [messages, setMessages] = useState<ChatMessageType[]>([]);
    const [inputText, setInputText] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Add initial welcome message
    useEffect(() => {
        const welcomeMessage: ChatMessageType = {
            id: 'welcome',
            role: 'assistant',
            content: '👋 Welcome to Voice CRM! You can:\n\n• Record voice commands by clicking the microphone\n• Type text commands in the input below\n\nTry saying something like: "I sold a Honda Civic to John for $25,000 cash"',
            timestamp: new Date(),
            status: 'success',
        };
        setMessages([welcomeMessage]);
    }, []);

    const addMessage = (message: Omit<ChatMessageType, 'id' | 'timestamp'>) => {
        const newMessage: ChatMessageType = {
            ...message,
            id: Date.now().toString(),
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, newMessage]);
        return newMessage.id;
    };

    const updateMessage = (id: string, updates: Partial<ChatMessageType>) => {
        setMessages(prev =>
            prev.map(msg => (msg.id === id ? { ...msg, ...updates } : msg))
        );
    };

    const handleVoiceRecording = async (audioBlob: Blob) => {
        const processingId = addMessage({
            role: 'user',
            content: '🎤 Processing voice recording...',
            status: 'processing',
        });

        try {
            // Step 1: Transcribe audio
            const transcribeResponse = await voiceCrmApi.transcribeAudio(audioBlob);

            // Update with transcribed text
            updateMessage(processingId, {
                content: transcribeResponse.text,
                status: 'success',
            });

            // Step 2: Execute the command
            await executeCommand(transcribeResponse.text);
        } catch (error: any) {
            updateMessage(processingId, {
                content: '❌ Failed to process voice recording',
                status: 'error',
            });

            addMessage({
                role: 'assistant',
                content: `Error: ${error.response?.data?.message || error.message || 'Unknown error occurred'}`,
                status: 'error',
            });
        }
    };

    const handleTextSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!inputText.trim() || isProcessing) return;

        const userText = inputText.trim();
        setInputText('');

        // Add user message
        addMessage({
            role: 'user',
            content: userText,
            status: 'success',
        });

        // Execute command
        await executeCommand(userText);
    };

    const executeCommand = async (text: string) => {
        setIsProcessing(true);

        const processingId = addMessage({
            role: 'assistant',
            content: '⏳ Processing...',
            status: 'processing',
        });

        try {
            const executeResponse = await voiceCrmApi.executeCommand(text);

            updateMessage(processingId, {
                content: executeResponse.response,
                status: 'success',
                metadata: {
                    next_action: executeResponse.next_action,
                    explanation: executeResponse.explanation,
                },
            });
        } catch (error: any) {
            updateMessage(processingId, {
                content: '❌ Failed to execute command',
                status: 'error',
            });

            addMessage({
                role: 'assistant',
                content: `Error: ${error.response?.data?.message || error.message || 'Unknown error occurred'}`,
                status: 'error',
            });
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-white rounded-xl shadow-lg border border-slate-200">
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map(message => (
                    <ChatMessage key={message.id} message={message} />
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-slate-200 p-4 bg-slate-50">
                <div className="flex items-end gap-3">
                    {/* Voice Recorder */}
                    <div className="flex-shrink-0">
                        <VoiceRecorder
                            onRecordingComplete={handleVoiceRecording}
                            disabled={isProcessing}
                        />
                    </div>

                    {/* Text Input */}
                    <form onSubmit={handleTextSubmit} className="flex-1 flex gap-2">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Type a command or use voice..."
                            disabled={isProcessing}
                            className="flex-1 px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-slate-100 disabled:cursor-not-allowed"
                        />
                        <button
                            type="submit"
                            disabled={!inputText.trim() || isProcessing}
                            className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                        >
                            {isProcessing ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <Send className="w-5 h-5" />
                            )}
                        </button>
                    </form>
                </div>

                {/* Helper Text */}
                <p className="text-xs text-slate-500 mt-2 text-center">
                    Use voice or text to interact with the CRM
                </p>
            </div>
        </div>
    );
};
