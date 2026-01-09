import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Send, Calendar, Users, Target, TrendingUp, ChevronLeft, Car, Clock, UserCheck, AlertCircle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import api from '../../../lib/api';

interface Visit {
    id: string;
    customerName: string;
    carName: string;
    preferredDate: string;
    preferredTime: string;
    status: 'PENDING' | 'ASSIGNED' | 'COMPLETED';
    assignedRepName?: string;
}

interface SalesRep {
    id: string;
    username: string;
}

const ManagerDashboard = () => {
    const user = useSelector((state: RootState) => state.auth.user);
    const [logInput, setLogInput] = useState('');
    const [visits, setVisits] = useState<Visit[]>([]);
    const [salesReps, setSalesReps] = useState<SalesRep[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [logs, setLogs] = useState([
        { id: 1, time: '10:30 AM', text: 'Met with John Doe regarding the Model S inquiry. Discussed financing options.', type: 'meeting' },
        { id: 2, time: '11:45 AM', text: 'Updated the Q3 sales targets for the team.', type: 'strategy' },
    ]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [visitsRes, repsRes] = await Promise.all([
                    api.get('/visits'),
                    api.get('/auth/sales-reps')
                ]);
                setVisits(visitsRes.data);
                setSalesReps(repsRes.data);
            } catch (err) {
                console.error("Failed to fetch dashboard data:", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleAssign = async (visitId: string, rep: SalesRep) => {
        try {
            const res = await api.patch(`/visits/${visitId}/assign`, null, {
                params: { repId: rep.id, repName: rep.username }
            });
            setVisits(visits.map(v => v.id === visitId ? res.data : v));
        } catch (err) {
            console.error("Failed to assign representative:", err);
        }
    };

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
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-8 text-slate-900 dark:text-white">
            <header className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                    <Link to="/" className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <ChevronLeft className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold">Sales Manager AI Dashboard</h1>
                        <p className="text-slate-500 dark:text-slate-400">Welcome back, {user?.username || 'Manager'}. Here's your daily overview.</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <div className="bg-white dark:bg-slate-900 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-2 shadow-sm">
                        <Calendar className="w-5 h-5 text-indigo-500" />
                        <span className="font-medium text-slate-700 dark:text-slate-300">{new Date().toDateString()}</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content: AI Logs & Visits */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Pending Visits Section */}
                    <PremiumCard className="relative overflow-hidden">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <Calendar className="w-6 h-6 text-indigo-500" />
                                Upcoming Visits
                            </h2>
                            <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full">
                                {visits.filter(v => v.status === 'PENDING').length} PENDING
                            </span>
                        </div>

                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                                <Loader2 className="w-8 h-8 animate-spin mb-2" />
                                <p>Loading requests...</p>
                            </div>
                        ) : visits.length === 0 ? (
                            <div className="text-center py-12 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                                <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                                <p className="text-slate-500">No visit requests scheduled yet.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <AnimatePresence mode='popLayout'>
                                    {visits.map((visit) => (
                                        <motion.div
                                            key={visit.id}
                                            layout
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:shadow-md transition-shadow group"
                                        >
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                <div className="flex items-start gap-4">
                                                    <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                                        <Car className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-lg">{visit.customerName}</h4>
                                                        <p className="text-sm text-slate-500 flex items-center gap-2">
                                                            Interested in <span className="text-indigo-600 font-medium">{visit.carName || 'Showroom'}</span>
                                                        </p>
                                                        <div className="flex items-center gap-4 mt-2">
                                                            <div className="flex items-center gap-1 text-xs text-slate-400">
                                                                <Calendar className="w-3 h-3" />
                                                                {visit.preferredDate}
                                                            </div>
                                                            <div className="flex items-center gap-1 text-xs text-slate-400">
                                                                <Clock className="w-3 h-3" />
                                                                {visit.preferredTime}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    {visit.status === 'PENDING' ? (
                                                        <div className="flex items-center gap-2">
                                                            <div className="relative group/menu">
                                                                <PremiumButton variant="secondary" className="text-xs py-2">
                                                                    Assign Rep
                                                                </PremiumButton>
                                                                <div className="absolute right-0 bottom-full mb-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all z-50 p-2 overflow-hidden">
                                                                    <p className="text-[10px] font-bold text-slate-400 uppercase px-2 mb-1">Select Sales Rep</p>
                                                                    {salesReps.map(rep => (
                                                                        <button
                                                                            key={rep.id}
                                                                            onClick={() => handleAssign(visit.id, rep)}
                                                                            className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-indigo-50 dark:hover:bg-indigo-900/40 text-slate-700 dark:text-slate-300 transition-colors flex items-center justify-between"
                                                                        >
                                                                            {rep.username}
                                                                            <UserCheck className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="flex flex-col items-end">
                                                            <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold rounded-full uppercase tracking-wider mb-1">
                                                                {visit.status}
                                                            </span>
                                                            <p className="text-[10px] text-slate-400">Assigned to: {visit.assignedRepName}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}
                    </PremiumCard>

                    <PremiumCard className="relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-indigo-500/20">AI</span>
                            Daily Activity Log
                        </h2>

                        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 mb-6 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
                            <textarea
                                value={logInput}
                                onChange={(e) => setLogInput(e.target.value)}
                                placeholder="What did you achieve today? (e.g., 'Met with Sarah about fleet sales...')"
                                className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white resize-none h-24 placeholder-slate-400"
                            />
                            <div className="flex justify-between items-center mt-2 border-t border-slate-200 dark:border-slate-800 pt-3">
                                <button className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-full transition-colors">
                                    <Mic className="w-5 h-5" />
                                </button>
                                <PremiumButton onClick={handleLogSubmit} className="py-2 px-6 text-sm">
                                    <Send className="w-4 h-4" />
                                    <span>Log Entry</span>
                                </PremiumButton>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Today's Timeline</h3>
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
                                        <p className="text-slate-800 dark:text-slate-200 mt-1 bg-white dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm group-hover:border-indigo-500/20 transition-colors">
                                            {log.text}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </PremiumCard>
                </div>
            </div>

                {/* Sidebar: Stats & Insights */}
                <div className="space-y-6">
                    <PremiumCard>
                        <h3 className="text-lg font-bold mb-4">Performance Insights</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl text-center border border-indigo-100 dark:border-indigo-800">
                                <Users className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                                <div className="text-2xl font-bold">{visits.length}</div>
                                <div className="text-xs text-slate-500">Total Visits</div>
                            </div>
                            <div className="p-4 bg-green-50 dark:bg-emerald-900/20 rounded-xl text-center border border-green-100 dark:border-emerald-800">
                                <Target className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                                <div className="text-2xl font-bold">85%</div>
                                <div className="text-xs text-slate-500">Target Reached</div>
                            </div>
                        </div>
                    </PremiumCard>

                    <PremiumCard className="bg-slate-900 text-white border-none relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -mr-8 -mt-8 pointer-events-none" />
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-white/10 rounded-lg">
                                <TrendingUp className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold">AI Suggestion</h3>
                        </div>
                        <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                            {visits.filter(v => v.status === 'PENDING').length > 0
                                ? `You have ${visits.filter(v => v.status === 'PENDING').length} unassigned visits. Assigning them quickly increases lead conversion by 35%.`
                                : "All current visits are assigned. Great work keeping the pipeline moving!"}
                        </p>
                        <PremiumButton variant="secondary" className="w-full text-sm py-2 bg-white/10 hover:bg-white/20 border-white/20">
                            Optimize Workflow
                        </PremiumButton>
                    </PremiumCard>
                </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;
