import { motion } from 'framer-motion';

export function ResumeMockup() {
    // Animation variants for "typing/appearing" effect
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const item = {
        hidden: { scaleX: 0, opacity: 0, originX: 0 },
        show: { scaleX: 1, opacity: 1, originX: 0, transition: { duration: 0.4 } }
    };

    const popIn = {
        hidden: { scale: 0, opacity: 0 },
        show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 200 } }
    };

    return (
        <div className="relative isolate group cursor-default">
            {/* Glow Effect behind */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />

            {/* Main Resume Paper */}
            <motion.div
                initial={{ y: 20, opacity: 0, rotateX: 10 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full bg-white rounded-sm shadow-2xl overflow-hidden border border-gray-100 relative aspect-[1/1.4]"
                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
            >
                {/* Header Section */}
                <div className="bg-slate-900 text-white p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />

                    <div className="flex gap-4 items-center relative z-10">
                        <motion.div
                            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: 'spring' }}
                            className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white/20 shadow-inner flex items-center justify-center text-xl font-bold"
                        >
                            JD
                        </motion.div>
                        <motion.div variants={container} initial="hidden" animate="show" className="space-y-2">
                            <motion.div variants={item} className="h-6 w-48 bg-white/20 rounded-md" />
                            <motion.div variants={item} className="h-3 w-32 bg-white/10 rounded-md" />
                        </motion.div>
                    </div>
                </div>

                {/* Body */}
                <div className="p-8 grid grid-cols-3 gap-6 h-full">
                    {/* Left Column (Skills) */}
                    <div className="col-span-1 space-y-6 border-r border-gray-100 pr-4">
                        <motion.div variants={container} initial="hidden" animate="show" className="space-y-2">
                            <div className="h-3 w-16 bg-gray-200 rounded" />
                            {[1, 2, 3, 4].map(i => (
                                <motion.div key={i} variants={item} className="h-1.5 w-full bg-blue-50 rounded" />
                            ))}
                        </motion.div>
                    </div>

                    {/* Right Column (Experience) */}
                    <div className="col-span-2 space-y-8">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1 + (i * 0.2) }}
                                className="space-y-2"
                            >
                                <div className="flex justify-between items-center">
                                    <div className="h-4 w-32 bg-gray-800 rounded opacity-80" />
                                    <div className="h-3 w-12 bg-gray-100 rounded" />
                                </div>
                                <div className="space-y-1.5 pt-1">
                                    <div className="h-2 w-full bg-gray-100 rounded" />
                                    <div className="h-2 w-full bg-gray-100 rounded" />
                                    <div className="h-2 w-5/6 bg-gray-100 rounded" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Magic "AI Applying" Cursor/Badge */}
                <motion.div
                    variants={popIn}
                    initial="hidden"
                    animate="show"
                    transition={{ delay: 2.2 }}
                    className="absolute bottom-8 right-8 bg-blue-600 text-white px-4 py-2 rounded-xl shadow-lg shadow-blue-500/30 flex items-center gap-2 z-20"
                >
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-sm font-bold">Resume Ready</span>
                </motion.div>
            </motion.div>
        </div>
    );
}
