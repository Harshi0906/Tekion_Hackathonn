
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Mic, MicOff } from 'lucide-react';
import { allCars } from '../data/cars';

// Add type definition for Web Speech API
declare global {
    interface Window {
        webkitSpeechRecognition: any;
        SpeechRecognition: any;
    }
}

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm Abi. How can I assist you with your car search today?", isBot: true }
    ]);
    const [input, setInput] = useState("");
    const [isListening, setIsListening] = useState(false);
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

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, isBot: false };
        setMessages(prev => [...prev, userMsg]);
        setInput("");

        // Abi Logic
        setTimeout(() => {
            const lowerInput = userMsg.text.toLowerCase();
            let responseText = "I'm Abi. I can help you check availability and details of our cars. Try asking 'Is the Porsche Taycan available?'";

            // Check for availability questions
            const isAvailabilityQuestion = lowerInput.includes('available') || lowerInput.includes('have') || lowerInput.includes('stock');

            // Search for car matches in the input
            const foundCar = allCars.find(car =>
                lowerInput.includes(car.name.toLowerCase()) ||
                car.name.toLowerCase().split(' ').some(part => part.length > 2 && lowerInput.includes(part))
            );

            if (foundCar) {
                if (isAvailabilityQuestion) {
                    responseText = `Yes, the ${foundCar.name} is available! It is priced at ${foundCar.price}. Would you like to schedule a test drive?`;
                } else {
                    responseText = `The ${foundCar.name} has a rating of ${foundCar.rating}/5. ${foundCar.description || ''} Price: ${foundCar.price}.`;
                }
            } else if (isAvailabilityQuestion) {
                responseText = "I'm sorry, I don't see that specific model in our current inventory. However, we have many other great cars like the Tesla Model S and Porsche Taycan.";
            }

            const botMsg = {
                id: Date.now() + 1,
                text: responseText,
                isBot: true
            };
            setMessages(prev => [...prev, botMsg]);
        }, 800);
    };


    const suggestedQuestions = [
        "Is the Porsche Taycan available?",
        "Tell me about the Tesla Model S",
        "Do you have the Mercedes EQS?",
        "What is the price of the Audi e-tron?"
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
                <span className="sr-only">Open Abi Chat</span>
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
                                            Abi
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
                                            max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed
                                            ${msg.isBot
                                                ? 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-tl-sm shadow-sm'
                                                : 'bg-indigo-600 text-white rounded-tr-sm shadow-md shadow-indigo-500/10'
                                            }
                                        `}>
                                            {msg.text}
                                        </div>
                                    </motion.div>
                                ))}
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
                                        className={`p-4 rounded-2xl transition-all duration-200 ${isListening
                                            ? 'bg-red-500 text-white shadow-lg shadow-red-500/30 animate-pulse'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700'
                                            }`}
                                    >
                                        {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                                    </button>

                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder={isListening ? "Listening..." : "Ask about our cars..."}
                                        className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-base focus:ring-2 focus:ring-indigo-500 dark:text-white placeholder-slate-400 outline-none transition-all"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!input.trim()}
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
