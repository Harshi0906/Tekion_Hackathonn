import { ArrowUpRight, Clock } from 'lucide-react';
import { PremiumCard } from '../../../components/ui/PremiumCard';

const MOCK_NEWS = [
    {
        id: 1,
        title: "EV Market Soars: Sales Hit Record High in Q3",
        source: "AutoWeekly",
        time: "2h ago",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=200",
        category: "Market",
        url: "https://news.google.com/search?q=EV+electric+vehicle+market+sales+record"
    },
    {
        id: 2,
        title: "New Battery Tech Promises 1000km Range",
        source: "TechDrive",
        time: "5h ago",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=200",
        category: "Technology",
        url: "https://news.google.com/search?q=new+battery+technology+1000km+range+electric+vehicle"
    },
    {
        id: 3,
        title: "Luxury SUV Segment Sees Major Design Shift",
        source: "CarDesign",
        time: "1d ago",
        image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=200',
        category: "Design",
        url: "https://news.google.com/search?q=luxury+SUV+design+trends+automotive"
    },
    {
        id: 4,
        title: "Autonomous Driving Regulations Update 2024",
        source: "IndustryIns",
        time: "2d ago",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=200",
        category: "Policy",
        url: "https://news.google.com/search?q=autonomous+driving+regulations+2024+self+driving+cars"
    }
];

export const NewsPanel = () => {
    return (

        <div className="space-y-6">
            <div className="space-y-4">
                {MOCK_NEWS.map((news) => (
                    <PremiumCard key={news.id} className="p-4" hoverEffect>
                        <a
                            href={news.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block group cursor-pointer"
                        >
                            <div className="flex gap-4 items-start">
                                <div className="relative w-32 h-24 rounded-sm overflow-hidden flex-shrink-0 shadow-sm">
                                    <img
                                        src={news.image}
                                        alt={news.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <div className="flex-1 min-w-0 flex flex-col justify-between h-24">
                                    <div>
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <span className="text-[11px] uppercase font-bold text-indigo-600  tracking-wider bg-indigo-50  px-2.5 py-1 rounded-full">
                                                {news.category}
                                            </span>
                                            <div className="flex items-center text-slate-400  text-xs font-medium flex-shrink-0">
                                                <Clock className="w-3.5 h-3.5 mr-1" />
                                                {news.time}
                                            </div>
                                        </div>
                                        <h4 className="text-sm font-bold text-slate-900  leading-tight mb-1.5 group-hover:text-indigo-600  transition-colors line-clamp-2">
                                            {news.title}
                                        </h4>
                                    </div>
                                    <p className="text-xs text-slate-500  font-medium truncate">
                                        {news.source}
                                    </p>
                                </div>
                            </div>
                            {/* Separator - Only show if not the last item */}
                            <div className="mt-5 mb-1 border-b border-slate-100  last:hidden md:group-last:hidden" />
                        </a>
                    </PremiumCard>
                ))}
            </div>

                <a
                    href="https://news.google.com/search?q=automotive+industry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-6 py-3 text-sm font-medium text-slate-600  hover:text-indigo-600  flex items-center justify-center gap-2 transition-colors border-t border-slate-100  pt-4"
                >
                    View All News
                    <ArrowUpRight className="w-4 h-4" />
                </a>
            </PremiumCard>
            <a
                href="https://news.google.com/search?q=automotive+industry"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full gap-2 px-4 py-3 text-sm font-semibold transition-all border rounded-lg text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-600 hover:text-indigo-600 dark:hover:text-indigo-400 dark:hover:border-indigo-500 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm"
            >
                View All News
                <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Newsletter Mini Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full blur-3xl -mr-8 -mt-8 pointer-events-none" />
                <h4 className="font-bold mb-2 relative z-10 text-slate-900">Stay Ahead of the Curve</h4>
                <p className="text-sm text-slate-500 mb-4 relative z-10">Get the latest automotive trends delivered to your inbox.</p>
                <div className="relative z-10">
                    <input
                        type="email"
                        placeholder="Email address"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400 text-slate-900"
                    />
                    <button className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-lg text-sm hover:bg-slate-800 transition-colors">
                        Subscribe
                    </button>
                </div>
            </div>
        </div>
    );
};
