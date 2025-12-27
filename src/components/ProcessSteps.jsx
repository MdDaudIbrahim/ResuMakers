import { motion } from 'framer-motion';
import { MousePointer2, Keyboard, Download } from 'lucide-react';

export function ProcessSteps() {
    const steps = [
        {
            icon: <MousePointer2 className="w-8 h-8 text-blue-600" />,
            title: "Pick a Template",
            desc: "Choose from our gallery of ATS-optimized designs."
        },
        {
            icon: <Keyboard className="w-8 h-8 text-purple-600" />,
            title: "Fill in Details",
            desc: "Use our AI Assistant to write role-specific content."
        },
        {
            icon: <Download className="w-8 h-8 text-green-600" />,
            title: "Download PDF",
            desc: "Get your resume instantly in PDF or Word format."
        }
    ];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">How it works</h2>
                    <p className="text-gray-500">Three simple steps to your new job.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-12 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-100 via-purple-100 to-green-100 -z-10" />

                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="relative flex flex-col items-center text-center group"
                        >
                            <div className="w-24 h-24 bg-white rounded-2xl shadow-lg border border-gray-100 flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 relative z-10">
                                <div className="absolute inset-0 bg-gray-50 rounded-2xl transform rotate-6 scale-90 -z-10 group-hover:rotate-12 transition-transform" />
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                            <p className="text-gray-500 max-w-xs">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
