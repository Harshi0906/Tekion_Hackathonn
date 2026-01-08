import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface PremiumCardProps {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
    onClick?: () => void;
}

export const PremiumCard: React.FC<PremiumCardProps> = ({
    children,
    className,
    hoverEffect = true,
    onClick
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hoverEffect ? { y: -5, transition: { duration: 0.2 } } : undefined}
            onClick={onClick}
            className={cn(
                "bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl shadow-slate-200/50 p-6",
                "dark:bg-slate-900/80 dark:border-slate-700/50 dark:shadow-black/20",
                className
            )}
        >
            {children}
        </motion.div>
    );
};
