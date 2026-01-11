import { PremiumCard } from '../../../../components/ui/PremiumCard';

interface MiniStatisticsProps {
    name: string;
    value: string;
    growth?: string;
    icon?: React.ReactNode;
    startContent?: React.ReactNode;
    endContent?: React.ReactNode;
}

const MiniStatistics = ({ name, value, growth, startContent, endContent }: MiniStatisticsProps) => {
    return (
        <PremiumCard className="flex items-center justify-between p-4">
            {startContent && <div className="mr-4">{startContent}</div>}
            <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{name}</p>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    {value}
                    {growth && (
                        <span className="text-xs font-medium text-green-500 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
                            {growth}
                        </span>
                    )}
                </h4>
            </div>
            {endContent && <div className="ml-4">{endContent}</div>}
        </PremiumCard>
    );
};

export default MiniStatistics;
