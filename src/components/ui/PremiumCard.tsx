import React from 'react';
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
        <div
            onClick={onClick}
            className={cn(
                "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm transition-all duration-300",
                hoverEffect && "hover:shadow-md hover:border-indigo-500/30 dark:hover:border-indigo-500/30",
                "backdrop-blur-none", // Removed glassmorphism for cleaner, solid premium look
                className
            )}
        >
            {children}
        </div>
    );
};
