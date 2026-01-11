
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Briefcase, Shield, BadgeDollarSign, FileText } from 'lucide-react';
import { PremiumCard } from '../components/ui/PremiumCard';

const LandingPage = () => {
    const navigate = useNavigate();

    const roles = [
        {
            id: 'customer',
            label: 'Customer',
            icon: User,
            path: '/customer-portal',
            color: 'from-blue-500 to-cyan-500',
            description: 'Browse cars, manage service, and more.'
        },
        {
            id: 'sales',
            label: 'Sales Manager',
            icon: Briefcase,
            path: '/login',
            color: 'from-violet-500 to-purple-500',
            description: 'AI-driven daily logs and pipeline management.'
        },
        {
            id: 'compliance',
            label: 'Compliance Officer',
            icon: Shield,
            path: '/dashboard', // Placeholder
            color: 'from-emerald-500 to-green-500',
            description: 'Ensure regulatory standards and protocols.'
        },
        {
            id: 'finance',
            label: 'Finance',
            icon: BadgeDollarSign,
            path: '/dashboard', // Placeholder
            color: 'from-amber-500 to-orange-500',
            description: 'Manage transactions and financial health.'
        },
        {
            id: 'insurance',
            label: 'Insurance',
            icon: FileText,
            path: '/dashboard', // Placeholder
            color: 'from-rose-500 to-red-500',
            description: 'Handle policies and claims processing.'
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full" />
                <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[100px] rounded-full" />
            </div>

            <div className="absolute top-6 right-6 z-20">
                <button
                    onClick={() => navigate('/login')}
                    className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-slate-800 dark:text-white font-medium hover:bg-white/20 transition-colors"
                >
                    Sign In
                </button>
            </div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16 relative z-10"
            >
                <h1 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 mb-4 tracking-tight">
                    Auto CRM Suite
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Select your role to access the tailored experience.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full relative z-10">
                {roles.map((role, index) => (
                    <motion.div
                        key={role.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => navigate(role.path)}
                        className="cursor-pointer group"
                    >
                        <PremiumCard className="h-full border-slate-200/60 hover:border-indigo-500/30 transition-colors">
                            <div className="flex flex-col items-center text-center p-4">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-6 shadow-lg shadow-gray-200 dark:shadow-none group-hover:scale-110 transition-transform duration-300`}>
                                    <role.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">{role.label}</h3>
                                <p className="text-slate-500 dark:text-slate-400">{role.description}</p>
                            </div>
                        </PremiumCard>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default LandingPage;
