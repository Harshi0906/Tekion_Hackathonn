
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { PremiumButton } from '../../../components/ui/PremiumButton';

export const HeroSection = () => {
    return (
        <section className="relative w-full h-[500px] overflow-hidden rounded-3xl mb-12">
            {/* Background Image/Video Placeholder */}
            <div className="absolute inset-0 bg-slate-900">
                <img
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000"
                    alt="Luxury Car"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center px-8 md:px-16">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-xl text-white space-y-6"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                        <span className="text-xs font-semibold tracking-wider uppercase text-indigo-300">New Arrivals</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                        Powering Smarter <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                            Automotive Experiences
                        </span>
                    </h1>

                    <p className="text-lg text-slate-300 leading-relaxed">
                        Discover a curated collection of premium vehicles designed for performance, comfort, and reliability. Your perfect drive awaits.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <PremiumButton className="px-8 py-3 text-base">
                            Explore Cars
                            <ChevronRight className="ml-2 w-4 h-4" />
                        </PremiumButton>
                        <button className="px-8 py-3 rounded-xl border border-white/20 hover:bg-white/10 text-white font-medium transition-all backdrop-blur-sm">
                            Watch Video
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
