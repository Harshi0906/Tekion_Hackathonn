import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, ChevronLeft, Car } from 'lucide-react';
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

interface Notification {
    id: string;
    title: string;
    message: string;
    visitId?: string;
    type?: string;
    isRead: boolean;
    createdAt: string;
}


const ManagerDashboard = () => {
    const user = useSelector((state: RootState) => state.auth.user);
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const notificationsRes = await api.get('/notifications');
                setNotifications(notificationsRes.data);
            } catch (err) {
                console.error("Failed to fetch dashboard data:", err);
            }
        };
        fetchData();
    }, []);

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
                {/* Upcoming Visits from Notifications */}
                {notifications.filter(n => {
                    // Check if notification is visit-related by:
                    // 1. Having type === 'VISIT_SCHEDULED' and visitId (new format)
                    // 2. OR having "Visit" in title or "visit scheduled" in message (backward compatible)
                    return (n.type === 'VISIT_SCHEDULED' && n.visitId) ||
                        (n.title && n.title.toLowerCase().includes('visit')) ||
                        (n.message && n.message.toLowerCase().includes('visit scheduled'));
                }).length > 0 && (
                        <PremiumCard className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <Calendar className="w-6 h-6 text-indigo-500" />
                                    Upcoming Visits (From Notifications)
                                </h2>
                                <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full">
                                    {notifications.filter(n => {
                                        return (n.type === 'VISIT_SCHEDULED' && n.visitId) ||
                                            (n.title && n.title.toLowerCase().includes('visit')) ||
                                            (n.message && n.message.toLowerCase().includes('visit scheduled'));
                                    }).length} SCHEDULED
                                </span>
                            </div>
                            <div className="space-y-3">
                                {notifications
                                    .filter(n => {
                                        return (n.type === 'VISIT_SCHEDULED' && n.visitId) ||
                                            (n.title && n.title.toLowerCase().includes('visit')) ||
                                            (n.message && n.message.toLowerCase().includes('visit scheduled'));
                                    })
                                    .slice(0, 5)
                                    .map((notification) => {
                                        // Parse notification message
                                        // Example: "New visit scheduled by newcustomer on 2026-01-17 at 09:20. Contact: 8754550999"
                                        const parseNotification = (message: string) => {
                                            const customerMatch = message.match(/by\s+(.+?)\s+on/);
                                            const dateMatch = message.match(/on\s+(\d{4}-\d{2}-\d{2})/);
                                            const timeMatch = message.match(/at\s+(\d{2}:\d{2})/);
                                            const contactMatch = message.match(/Contact:\s+(.+?)$/);

                                            return {
                                                customerName: customerMatch ? customerMatch[1] : 'Unknown',
                                                date: dateMatch ? dateMatch[1] : '',
                                                time: timeMatch ? timeMatch[1] : '',
                                                contact: contactMatch ? contactMatch[1].trim() : ''
                                            };
                                        };

                                        const visitDetails = parseNotification(notification.message);

                                        // Check if visit is pending (date/time has passed)
                                        const isPending = () => {
                                            if (!visitDetails.date || !visitDetails.time) return false;

                                            const visitDateTime = new Date(`${visitDetails.date}T${visitDetails.time}`);
                                            const now = new Date();

                                            return visitDateTime < now;
                                        };

                                        const visitStatus = isPending() ? 'PENDING' : 'SCHEDULED';

                                        const handleConvertToLead = async () => {
                                            try {
                                                // Create lead from visit notification
                                                const response = await api.post('/leads', {
                                                    name: visitDetails.customerName,
                                                    phoneNumber: visitDetails.contact,
                                                    email: '', // Not available in notification
                                                    source: 'Visit Notification',
                                                    status: 'NEW',
                                                    notes: `Visit scheduled on ${visitDetails.date} at ${visitDetails.time}`
                                                });

                                                if (response.data) {
                                                    alert(`Lead created successfully for ${visitDetails.customerName}!`);
                                                }
                                            } catch (error) {
                                                console.error('Failed to create lead:', error);
                                                alert('Failed to create lead. Please try again.');
                                            }
                                        };

                                        return (
                                            <motion.div
                                                key={notification.id}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className={`p-4 rounded-xl border ${visitStatus === 'PENDING'
                                                        ? 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/20'
                                                        : 'border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900/50'
                                                    } hover:shadow-md transition-shadow`}
                                            >
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <h4 className="font-bold text-lg text-slate-900 dark:text-white">{notification.title}</h4>
                                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${visitStatus === 'PENDING'
                                                                    ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                                                                    : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                                                                }`}>
                                                                {visitStatus}
                                                            </span>
                                                        </div>

                                                        {/* Parsed Visit Details */}
                                                        <div className="mt-3 space-y-2">
                                                            <div className="flex items-center gap-2 text-sm">
                                                                <Users className="w-4 h-4 text-indigo-600" />
                                                                <span className="font-medium text-slate-700 dark:text-slate-300">
                                                                    Customer: {visitDetails.customerName}
                                                                </span>
                                                            </div>
                                                            {visitDetails.date && (
                                                                <div className="flex items-center gap-2 text-sm">
                                                                    <Calendar className="w-4 h-4 text-indigo-600" />
                                                                    <span className="text-slate-600 dark:text-slate-400">
                                                                        {visitDetails.date} at {visitDetails.time}
                                                                    </span>
                                                                </div>
                                                            )}
                                                            {visitDetails.contact && (
                                                                <div className="flex items-center gap-2 text-sm">
                                                                    <Car className="w-4 h-4 text-indigo-600" />
                                                                    <span className="text-slate-600 dark:text-slate-400">
                                                                        Contact: {visitDetails.contact}
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div className="flex items-center gap-2 mt-3">
                                                            <span className="text-xs text-slate-400">
                                                                {new Date(notification.createdAt).toLocaleString()}
                                                            </span>
                                                            {!notification.isRead && (
                                                                <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold rounded-full">
                                                                    NEW
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Convert to Lead Button */}
                                                    <div className="flex flex-col gap-2">
                                                        <PremiumButton
                                                            onClick={handleConvertToLead}
                                                            className="text-xs py-2 px-3 whitespace-nowrap"
                                                        >
                                                            Convert to Lead
                                                        </PremiumButton>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                            </div>
                        </PremiumCard>
                    )}
            </div>
        </div>
    );
};

export default ManagerDashboard;
