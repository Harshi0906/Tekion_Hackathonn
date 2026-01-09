import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, ChevronLeft, Car, Clock, UserCheck, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';

import api from '../../../lib/api';
import DataStatsOne from '../components/tailadmin/DataStatsOne';
import ChartOne from '../components/tailadmin/ChartOne';
import ChartTwo from '../components/tailadmin/ChartTwo';
import EstimatedRevenue from '../components/tailadmin/EstimatedRevenue';
import SalesCategory from '../components/tailadmin/SalesCategory';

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
    const [visits, setVisits] = useState<Visit[]>([]);
    const [salesReps, setSalesReps] = useState<SalesRep[]>([]);
    const [isLoading, setIsLoading] = useState(true);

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

            {/* TailAdmin Analytics Section */}
            <div className="space-y-8 mb-8">
                <DataStatsOne />

                <div className="grid grid-cols-12 gap-4 md:gap-6 2xl:gap-7.5">
                    <div className="col-span-12 xl:col-span-8">
                        <ChartOne />
                    </div>
                    <ChartTwo />

                    <div className="col-span-12 xl:col-span-12">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 2xl:gap-7.5">
                            <EstimatedRevenue />
                            <SalesCategory />
                        </div>
                    </div>
                </div>
            </div>


            <div className="space-y-8">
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
            </div>
        </div>
    );
};

export default ManagerDashboard;
