import { User, Bot, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { ChatMessage as ChatMessageType } from '../types/voiceCrm.types';

interface ChatMessageProps {
    message: ChatMessageType;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
    const isUser = message.role === 'user';
    const isProcessing = message.status === 'processing';
    const isError = message.status === 'error';
    const isSuccess = message.status === 'success';

    return (
        <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-4`}>
            {/* Avatar */}
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isUser
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-200 text-slate-700'
                }`}>
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Message Content */}
            <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[70%]`}>
                <div className={`rounded-2xl px-4 py-2.5 ${isUser
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-900'
                    }`}>
                    <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>

                    {/* Metadata */}
                    {message.metadata?.explanation && (
                        <p className={`text-xs mt-2 pt-2 border-t ${isUser ? 'border-indigo-500' : 'border-slate-300'
                            }`}>
                            {message.metadata.explanation}
                        </p>
                    )}
                </div>

                {/* Status & Timestamp */}
                <div className="flex items-center gap-2 mt-1 px-2">
                    {isProcessing && (
                        <Loader2 className="w-3 h-3 text-slate-400 animate-spin" />
                    )}
                    {isError && (
                        <AlertCircle className="w-3 h-3 text-red-500" />
                    )}
                    {isSuccess && (
                        <CheckCircle className="w-3 h-3 text-green-500" />
                    )}
                    <span className="text-xs text-slate-500">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
            </div>
        </div>
    );
};
