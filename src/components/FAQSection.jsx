import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

function AccordionItem({ question, answer }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-100 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-blue-600 transition-colors"
            >
                <span className="text-lg font-medium text-gray-900">{question}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <ChevronDown className="text-gray-400" />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-gray-500 leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export function FAQSection() {
    const faqs = [
        {
            question: "Is ResuMakers completely free to try?",
            answer: "Yes! You can create, edit, and preview your resume completely for free. You only pay if you want to download premium PDF versions without watermarks."
        },
        {
            question: "Are the templates ATS-friendly?",
            answer: "Absolutely. All our templates are designed in collaboration with HR experts to ensure they are fully readable by Applicant Tracking Systems (ATS)."
        },
        {
            question: "Can I import my existing resume?",
            answer: "Yes, you can upload your existing PDF or Word resume and our AI will automatically parse the content and place it into our templates."
        },
        {
            question: "How do I cancel my subscription?",
            answer: "You can cancel anytime from your account settings. You will retain access until the end of your billing period."
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
                    <p className="text-gray-500">Have questions? We're here to help.</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 sm:p-12">
                    {faqs.map((faq, i) => (
                        <AccordionItem key={i} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </div>
        </section>
    );
}
