import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Mic, MicOff, Loader2 } from 'lucide-react';
import { AI_CHATBOT_URL } from '../../../credentials';

// Add type definition for Web Speech API
declare global {
    interface Window {
        webkitSpeechRecognition: any;
        SpeechRecognition: any;
    }
}

interface Message {
    id: number;
    text: string;
    isBot: boolean;
}

// Function to parse simple markdown formatting and clean up output
const parseMarkdown = (text: string) => {
    if (!text) return [];

    // First, handle bold (**text**)
    const boldRegex = /\*\*(.*?)\*\*/g;
    const items = text.split(boldRegex);
    const parts: (string | JSX.Element)[] = [];

    items.forEach((item, index) => {
        if (index % 2 === 1) {
            // This is the content inside **
            parts.push(<strong key={`bold-${index}`} className="font-bold text-indigo-600 dark:text-indigo-400">{item}</strong>);
        } else {
            // This is regular text, but let's also handle italics (*text*) here if needed
            // and strip any remaining orphaned double asterisks
            let cleanedText = item.replace(/\*\*/g, '');

            // Handle italics (*text*)
            const italicRegex = /\*(.*?)\*/g;
            const subItems = cleanedText.split(italicRegex);

            subItems.forEach((subItem, subIndex) => {
                if (subIndex % 2 === 1) {
                    parts.push(<em key={`italic-${index}-${subIndex}`} className="italic">{subItem}</em>);
                } else if (subItem) {
                    parts.push(subItem);
                }
            });
        }
    });

    return parts.length > 0 ? parts : [text];
};

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Hello! I'm Tek AI. How can I assist you with your car search today?", isBot: true }
    ]);
    const [input, setInput] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;

            recognitionRef.current.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
                setIsListening(false);
            };

            recognitionRef.current.onerror = (event: any) => {
                console.error('Speech recognition error', event.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        }
    }, []);

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
        } else {
            setInput("");
            recognitionRef.current?.start();
            setIsListening(true);
        }
    };

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg: Message = { id: Date.now(), text: input, isBot: false };
        setMessages(prev => [...prev, userMsg]);
        const userInput = input;
        setInput("");
        setIsLoading(true);

        try {
            // Construct history from current messages
            const history = messages.map(m => m.text);

            const response = await fetch(AI_CHATBOT_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    text: userInput,
                    history: history
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to get response from AI');
            }

            const data = await response.json();
            console.log(data);
            const aiMessage: Message = {
                id: Date.now() + 1,
                text: data.explanation || data.response || data.text || 'I apologize, but I couldn\'t process that request. Please try again.',
                isBot: true
            };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error('AI chatbot error:', error);
            const errorMessage: Message = {
                id: Date.now() + 1,
                text: 'Sorry, I\'m having trouble connecting right now. Please try again in a moment.',
                isBot: true
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const suggestedQuestions = [
        "I need a car with budget 5-10 lakhs",
        "Show me luxury cars",
        "I want an SUV for family",
        "Best electric cars available"
    ];

    return (
        <>
            {/* Trigger Button */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-50 p-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg hover:shadow-indigo-500/30 transition-shadow group"
            >
                <div className="absolute inset-0 rounded-full animate-ping bg-indigo-500 opacity-20" />
                <MessageSquare className="w-6 h-6" />
                <span className="sr-only">Open Tek AI Chat</span>
            </motion.button>

            {/* Chat Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 lg:hidden"
                        />

                        {/* Slider Panel */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white dark:bg-slate-900 shadow-2xl z-50 border-l border-slate-200 dark:border-slate-800 flex flex-col"
                        >
                            {/* Header */}
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                                        <Bot className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                            Tek AI
                                        </h3>
                                        <p className="text-xs text-slate-500 flex items-center gap-1">
                                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            Online
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-slate-500"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Chat Area */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950/50">
                                {messages.map((msg) => (
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                                    >
                                        <div className={`
                                            max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
                                            ${msg.isBot
                                                ? 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-tl-sm shadow-sm'
                                                : 'bg-indigo-600 text-white rounded-tr-sm shadow-md shadow-indigo-500/10'
                                            }
                                        `}>
                                            {msg.isBot ? parseMarkdown(msg.text) : msg.text}
                                        </div>
                                    </motion.div>
                                ))}
                                {isLoading && (
                                    <div className="flex justify-start">
                                        <div className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-700 rounded-2xl rounded-tl-sm p-3">
                                            <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Suggested Questions */}
                            <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-hide">
                                {suggestedQuestions.map((q, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setInput(q)}
                                        className="whitespace-nowrap px-3 py-1.5 bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 text-xs rounded-full hover:bg-indigo-100 dark:hover:bg-slate-700 transition-colors border border-indigo-100 dark:border-slate-700"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>

                            {/* Input Area */}
                            <div className="p-5 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                                <form
                                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                                    className="flex items-center gap-3"
                                >
                                    {/* Mic Button */}
                                    <button
                                        type="button"
                                        onClick={toggleListening}
                                        disabled={isLoading}
                                        className={`p-4 rounded-2xl transition-all duration-200 ${isListening
                                            ? 'bg-red-500 text-white shadow-lg shadow-red-500/30 animate-pulse'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700'
                                            } disabled:opacity-50 disabled:cursor-not-allowed`}
                                    >
                                        {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                                    </button>

                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder={isListening ? "Listening..." : "Ask about cars..."}
                                        disabled={isLoading}
                                        className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-base focus:ring-2 focus:ring-indigo-500 dark:text-white placeholder-slate-400 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!input.trim() || isLoading}
                                        className="p-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white rounded-2xl transition-colors shadow-lg shadow-indigo-500/20"
                                    >
                                        <Send className="w-6 h-6" />
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Chatbot;
