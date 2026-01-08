import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, Send, Calendar, Users, Target, TrendingUp, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import { PremiumButton } from '../../../components/ui/PremiumButton';

const ManagerDashboard = () => {
    const [logInput, setLogInput] = useState('');
    const [logs, setLogs] = useState([
        { id: 1, time: '10:30 AM', text: 'Met with John Doe regarding the Model S inquiry. Discussed financing options.', type: 'meeting' },
        { id: 2, time: '11:45 AM', text: 'Updated the Q3 sales targets for the team.', type: 'strategy' },
    ]);

    const handleLogSubmit = () => {
        if (!logInput.trim()) return;

        const newLog = {
            id: Date.now(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            text: logInput,
            type: 'activity'
        };

        setLogs([newLog, ...logs]);
        setLogInput('');
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-8">
            <header className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                    <Link to="/" className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <ChevronLeft className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Sales Manager AI Dashboard</h1>
                        <p className="text-slate-500 dark:text-slate-400">Welcome back, Alex. Here's your daily overview.</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <div className="bg-white dark:bg-slate-900 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-indigo-500" />
                        <span className="font-medium text-slate-700 dark:text-slate-300">{new Date().toDateString()}</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* AI Log Section */}
                <div className="lg:col-span-2 space-y-6">
                    <PremiumCard className="relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

                        <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">AI</span>
                            Daily Activity Log
                        </h2>

                        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 mb-6">
                            <textarea
                                value={logInput}
                                onChange={(e) => setLogInput(e.target.value)}
                                placeholder="What did you achieve today? (e.g., 'Met with Sarah about fleet sales...')"
                                className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white resize-none h-24 placeholder-slate-400"
                            />
                            <div className="flex justify-between items-center mt-2 border-t border-slate-200 dark:border-slate-800 pt-3">
                                <button className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
                                    <Mic className="w-5 h-5" />
                                </button>
                                <PremiumButton onClick={handleLogSubmit} className="py-2 px-6 text-sm">
                                    <Send className="w-4 h-4" />
                                    <span>Log Entry</span>
                                </PremiumButton>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Today's Timeline</h3>
                            {logs.map((log) => (
                                <motion.div
                                    key={log.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex gap-4 group"
                                >
                                    <div className="flex flex-col items-center">
                                        <div className="w-2 h-2 rounded-full bg-indigo-300 mt-2" />
                                        <div className="w-0.5 h-full bg-slate-100 dark:bg-slate-800 -mb-2 group-last:hidden" />
                                    </div>
                                    <div className="flex-1 pb-6">
                                        <span className="text-xs font-medium text-slate-400">{log.time}</span>
                                        <p className="text-slate-800 dark:text-slate-200 mt-1 bg-white dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800 shadow-sm">
                                            {log.text}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </PremiumCard>
                </div>

                {/* Stats & Insights */}
                <div className="space-y-6">
                    <PremiumCard>
                        <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Performance Insights</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-indigo-50 dark:bg-slate-800/50 rounded-xl text-center">
                                <Users className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                                <div className="text-2xl font-bold text-slate-900 dark:text-white">12</div>
                                <div className="text-xs text-slate-500">Client Meetings</div>
                            </div>
                            <div className="p-4 bg-green-50 dark:bg-slate-800/50 rounded-xl text-center">
                                <Target className="w-6 h-6 text-green-600 mx-auto mb-2" />
                                <div className="text-2xl font-bold text-slate-900 dark:text-white">85%</div>
                                <div className="text-xs text-slate-500">Target Reached</div>
                            </div>
                        </div>
                    </PremiumCard>

                    <PremiumCard className="bg-slate-900 text-white border-none">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-white/10 rounded-lg">
                                <TrendingUp className="w-5 h-5 text-white" />
                            </div>
                            <h3 className="font-bold">AI Suggestion</h3>
                        </div>
                        <p className="text-slate-300 text-sm mb-4">
                            Based on your logs, you have 3 pending follow-ups from yesterday's test drives. Would you like to draft emails?
                        </p>
                        <PremiumButton variant="secondary" className="w-full text-sm py-2">
                            Draft Follow-ups
                        </PremiumButton>
                    </PremiumCard>
                </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;
