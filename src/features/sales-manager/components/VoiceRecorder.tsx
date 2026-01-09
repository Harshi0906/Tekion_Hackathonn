import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import { AudioRecorder } from '../utils/audioRecorder';

interface VoiceRecorderProps {
    onRecordingComplete: (audioBlob: Blob) => void;
    disabled?: boolean;
}

export const VoiceRecorder = ({ onRecordingComplete, disabled }: VoiceRecorderProps) => {
    const [isRecording, setIsRecording] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [recordingTime, setRecordingTime] = useState(0);
    const recorderRef = useRef<AudioRecorder | null>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        // Check browser support
        if (!AudioRecorder.isSupported()) {
            setError('Audio recording is not supported in your browser');
        }

        return () => {
            // Cleanup on unmount
            if (recorderRef.current) {
                recorderRef.current.cleanup();
            }
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    const startRecording = async () => {
        try {
            setError(null);
            setRecordingTime(0);

            if (!recorderRef.current) {
                recorderRef.current = new AudioRecorder();
            }

            await recorderRef.current.startRecording();
            setIsRecording(true);

            // Start timer
            timerRef.current = setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);
        } catch (err: any) {
            setError(err.message || 'Failed to start recording');
            console.error('Recording error:', err);
        }
    };

    const stopRecording = async () => {
        try {
            setIsProcessing(true);

            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }

            if (recorderRef.current) {
                const audioBlob = await recorderRef.current.stopRecording();
                setIsRecording(false);
                setRecordingTime(0);
                onRecordingComplete(audioBlob);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to stop recording');
            console.error('Stop recording error:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex flex-col items-center gap-2">
            <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={disabled || isProcessing || !!error}
                className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 ${isRecording
                        ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-200 animate-pulse'
                        : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200'
                    } disabled:opacity-50 disabled:cursor-not-allowed text-white`}
            >
                {isProcessing ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                ) : isRecording ? (
                    <Square className="w-6 h-6" />
                ) : (
                    <Mic className="w-6 h-6" />
                )}
            </button>

            {/* Recording Time */}
            {isRecording && (
                <div className="text-sm font-medium text-red-600 animate-pulse">
                    {formatTime(recordingTime)}
                </div>
            )}

            {/* Status Text */}
            <div className="text-xs text-center">
                {isProcessing && <span className="text-slate-600">Processing...</span>}
                {isRecording && !isProcessing && (
                    <span className="text-red-600 font-medium">Recording... Click to stop</span>
                )}
                {!isRecording && !isProcessing && !error && (
                    <span className="text-slate-500">Click to record</span>
                )}
                {error && (
                    <span className="text-red-600">{error}</span>
                )}
            </div>
        </div>
    );
};
