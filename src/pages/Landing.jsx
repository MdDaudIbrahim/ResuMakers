import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { ResumeMockup } from '../components/ResumeMockup';
import { LogoMarquee } from '../components/LogoMarquee';
import { ProcessSteps } from '../components/ProcessSteps';
import { StatsSection } from '../components/StatsSection';
import { FAQSection } from '../components/FAQSection';
import { motion } from 'framer-motion';
import { CheckCircle2, Wand2, LayoutTemplate, Star, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

// Import Assets
import templateModern from '../assets/template_modern.png';
import templateCreative from '../assets/template_creative.png';
import avatarDavid from '../assets/avatar_david.png';
import avatarEmily from '../assets/avatar_emily.png';

import { useNavigate } from 'react-router-dom';

export function Landing() {
    const navigate = useNavigate();
    const [heroAccent, setHeroAccent] = useState('blue');

    return (
        <div className="overflow-hidden bg-white selection:bg-blue-100 selection:text-blue-900">
            {/* Hero Section */}
            <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
                {/* Abstract Glass Backgrounds - "Uniqueness" */}
                <div className={`absolute top-0 right-[-10%] w-[1000px] h-[1000px] bg-gradient-to-b from-${heroAccent}-100/40 to-purple-50/20 rounded-[3rem] rotate-12 blur-3xl -z-10 transition-colors duration-1000`} />
                <div className={`absolute bottom-0 left-[-10%] w-[800px] h-[800px] bg-gradient-to-tr from-indigo-50/40 to-${heroAccent}-50/30 rounded-full blur-3xl -z-10 transition-colors duration-1000`} />

                {/* Grain Overlay */}
                <div className="absolute inset-0 bg-[url('https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png')] opacity-[0.03] pointer-events-none mix-blend-overlay -z-10" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        {/* Left Content */}
                        <div className="max-w-2xl relative z-10">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-md border border-white/60 px-4 py-2 rounded-full text-sm font-semibold mb-8 text-gray-600 shadow-sm ring-1 ring-gray-900/5"
                            >
                                <div className="flex -space-x-2">
                                    <img src={avatarDavid} className="w-6 h-6 rounded-full border border-white object-cover" alt="User" />
                                    <img src={avatarEmily} className="w-6 h-6 rounded-full border border-white object-cover" alt="User" />
                                    <div className="w-6 h-6 rounded-full bg-gray-100 border border-white flex items-center justify-center text-xs text-gray-500 font-bold">+5M</div>
                                </div>
                                <span className="ml-2 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">Join 5,000,000+ success stories</span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className="text-6xl lg:text-[5.5rem] font-serif font-bold text-gray-900 leading-[0.95] tracking-tight mb-8 text-balance"
                            >
                                The resume that gets you <span className={`text-transparent bg-clip-text bg-gradient-to-r from-${heroAccent}-600 to-indigo-600 transition-colors duration-500`}>hired</span>.
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2, duration: 0.8 }}
                                className="text-xl text-gray-500 mb-10 leading-relaxed font-sans max-w-lg text-balance"
                            >
                                Create a professional, ATS-friendly resume in minutes. Tested templates, AI-powered suggestions, and instant PDF download.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex flex-col sm:flex-row gap-4 mb-10"
                            >
                                <Button
                                    size="lg"
                                    onClick={() => navigate('/editor')}
                                    className={`text-lg px-8 py-6 rounded-2xl shadow-xl shadow-${heroAccent}-500/20 hover:shadow-${heroAccent}-500/30 transition-all hover:scale-[1.02] bg-${heroAccent}-600 hover:bg-${heroAccent}-700 border-none text-white`}
                                >
                                    Build My Resume
                                    <ArrowRight size={20} />
                                </Button>
                                <Button variant="secondary" size="lg" className="text-lg px-8 py-6 rounded-2xl bg-white/80 backdrop-blur-sm border-gray-200 hover:bg-white hover:border-gray-300 transition-all">
                                    View Templates
                                </Button>
                            </motion.div>

                            {/* Interactive Color Switcher */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="flex items-center gap-4 p-3 pr-6 bg-white/60 backdrop-blur-md rounded-full w-fit border border-white/60 shadow-sm"
                            >
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-3">Try it</span>
                                <div className="h-4 w-px bg-gray-300" />
                                <div className="flex gap-2">
                                    {['blue', 'purple', 'green', 'red'].map((c) => (
                                        <button
                                            key={c}
                                            onClick={() => setHeroAccent(c)}
                                            className={`w-6 h-6 rounded-full border-2 transition-all duration-300 shadow-sm ${heroAccent === c ? 'border-gray-900 scale-125' : 'border-transparent hover:scale-110'}`}
                                            style={{ backgroundColor: c === 'blue' ? '#2563eb' : c === 'purple' ? '#9333ea' : c === 'green' ? '#059669' : '#e11d48' }}
                                        />
                                    ))}
                                </div>
                            </motion.div>

                            <div className="mt-8 flex items-center gap-6 text-sm font-medium text-gray-500">
                                {['Free to try', 'ATS Optimized', '20+ Templates'].map((item, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <div className={`p-1 rounded-full bg-${heroAccent}-50 text-${heroAccent}-600 transition-colors duration-500`}>
                                            <CheckCircle2 size={14} />
                                        </div>
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Visual - Resume Mockup */}
                        <div className="relative mx-auto w-full max-w-md lg:max-w-full perspective-1000 z-0">
                            <ResumeMockup accentColor={heroAccent} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Infinite Marquee */}
            <section className="py-10 border-y border-gray-100 bg-gray-50/30 overflow-hidden">
                <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-8">Trusted by talent at world-class companies</p>
                <LogoMarquee />
            </section>

            {/* Stats Section */}
            <StatsSection />

            {/* Process Steps */}
            <ProcessSteps />

            {/* Features Grid */}
            <section id="features" className="py-24 md:py-32 relative bg-gray-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6 tracking-tight">Features that <span className="italic text-gray-500">actually</span> get results</h2>
                        <p className="text-lg text-gray-500">Everything you need to land your next role, built into one powerful tool.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Feature 1 */}
                        <div className="md:col-span-2 bg-white rounded-[2rem] p-10 relative overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-gray-100/50">
                            <div className="max-w-md relative z-10">
                                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-8 shadow-xl shadow-blue-500/20 group-hover:scale-110 transition-transform duration-500">
                                    <Wand2 size={24} />
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">AI-Powered Writing Assistant</h3>
                                <p className="text-gray-500 text-lg leading-relaxed">Stuck on what to write? Our AI suggests impactful, role-specific bullet points that impress recruiters and beat the blank page syndrome.</p>
                            </div>
                            <div className="absolute right-[-20px] bottom-[-20px] bg-gray-50 border border-gray-200 p-4 rounded-xl shadow-lg opacity-60 group-hover:opacity-100 transition-all duration-500 transform group-hover:-translate-y-6 group-hover:-translate-x-6 rotate-3 group-hover:rotate-0">
                                <div className="flex gap-2 items-center mb-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">AI Suggestion</span>
                                </div>
                                <div className="w-56 h-2 bg-gray-200 rounded mb-2" />
                                <div className="w-40 h-2 bg-gray-200 rounded" />
                            </div>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-slate-950 text-white rounded-[2rem] p-10 flex flex-col justify-between group overflow-hidden relative shadow-2xl">
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-white mb-8 border border-white/10 group-hover:bg-slate-700 transition-colors">
                                    <ShieldCheck size={24} />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">ATS Verified</h3>
                                <p className="text-slate-400 leading-relaxed">Built with parsers in mind. We ensure your resume gets read by humans, not rejected by robots.</p>
                            </div>
                            {/* Decoration */}
                            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-blue-600 text-white rounded-[2rem] p-10 group overflow-hidden relative shadow-xl shadow-blue-500/20">
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold mb-4">Real-time Preview</h3>
                                <p className="text-blue-100 leading-relaxed">See changes instantly as you type. No guesswork, just results.</p>
                            </div>
                            <Zap className="absolute bottom-4 right-4 text-white/10 w-48 h-48 rotate-12 group-hover:scale-110 transiton-transform duration-500" />
                        </div>

                        {/* Feature 4 */}
                        <div className="md:col-span-2 bg-white border border-gray-100/50 rounded-[2rem] p-10 hover:shadow-2xl transition-all duration-500 group">
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                <div className="flex-1">
                                    <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-8">
                                        <LayoutTemplate size={24} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">Professional Design System</h3>
                                    <p className="text-gray-500 text-lg leading-relaxed">Choose from 20+ layouts designed by HR experts. Switch templates with one click without losing data.</p>
                                </div>
                                <div className="flex-1 relative perspective-1000">
                                    {/* Feature 4 Image */}
                                    <img
                                        src={templateModern}
                                        className="w-full h-auto rounded-xl shadow-lg border border-gray-200 transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-transform duration-700"
                                        alt="Template Preview"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-24 bg-white text-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-serif font-bold text-center mb-8">Pricing</h2>
                    <p className="text-center text-lg mb-12">Choose the plan that fits your career goals.</p>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="border rounded-2xl p-6 text-center">
                            <h3 className="text-2xl font-bold mb-4">Free</h3>
                            <p className="mb-4">Basic resume builder</p>
                            <p className="text-3xl font-bold mb-6">$0</p>
                            <button className="bg-blue-600 text-white px-4 py-2 rounded">Get Started</button>
                        </div>
                        <div className="border rounded-2xl p-6 text-center bg-gray-50">
                            <h3 className="text-2xl font-bold mb-4">Pro</h3>
                            <p className="mb-4">AI suggestions & ATS checker</p>
                            <p className="text-3xl font-bold mb-6">$9.99/mo</p>
                            <button className="bg-blue-600 text-white px-4 py-2 rounded">Upgrade</button>
                        </div>
                        <div className="border rounded-2xl p-6 text-center">
                            <h3 className="text-2xl font-bold mb-4">Team</h3>
                            <p className="mb-4">Multiple resumes & analytics</p>
                            <p className="text-3xl font-bold mb-6">$29.99/mo</p>
                            <button className="bg-blue-600 text-white px-4 py-2 rounded">Contact Sales</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Templates Slider */}
            <section id="templates" className="py-32 bg-white text-gray-900 overflow-hidden relative border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 mb-20 flex flex-col md:flex-row justify-between items-end gap-6 text-center md:text-left">
                    <div>
                        <h2 className="text-4xl font-serif font-bold mb-4 tracking-tight">Curated Templates</h2>
                        <p className="text-gray-500 max-w-xl text-lg">Clean, modern, and professional designs for every career path. From creative portfolios to executive summaries.</p>
                    </div>
                    <Button variant="outline" className="border-gray-200 hover:bg-gray-50 rounded-xl px-6">View All Templates</Button>
                </div>

                <div className="flex gap-8 overflow-x-auto pb-20 px-4 sm:px-6 lg:px-8 no-scrollbar snap-x">
                    {/* Template Items */}
                    {[
                        { img: templateModern, title: "Modern Professional", tag: "Most Popular" },
                        { img: templateCreative, title: "Creative Designer", tag: "New" },
                        { img: templateModern, title: "Executive Suite", tag: "ATS Friendly" },
                        { img: templateCreative, title: "Tech Startup", tag: "Clean" },
                    ].map((tmpl, i) => (
                        <div key={i} className="min-w-[340px] cursor-pointer group snap-center perspective-1000">
                            <div className="aspect-[1/1.4] bg-white rounded-2xl overflow-hidden relative transition-all duration-500 group-hover:transform group-hover:-translate-y-4 group-hover:rotate-x-2 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] group-hover:shadow-[0_40px_60px_-15px_rgba(0,0,0,0.2)] border border-gray-100">
                                <img src={tmpl.img} className="w-full h-full object-cover object-top" alt={tmpl.title} />

                                <div className="absolute top-4 left-4 bg-gray-900/80 text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10">
                                    {tmpl.tag}
                                </div>

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 backdrop-blur-sm">
                                    <Button className="shadow-2xl scale-110">Use This Template</Button>
                                </div>
                            </div>
                            <h3 className="text-lg font-bold mt-6 text-center text-gray-900">{tmpl.title}</h3>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-blue-50/30 border-t border-blue-100/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4 tracking-tight">Success Stories</h2>
                        <div className="flex justify-center gap-1 text-yellow-500 mb-4">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="fill-current" size={20} />)}
                        </div>
                        <p className="text-gray-600 font-medium">Rated 4.9/5 by 10,000+ happy job seekers</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Sarah Jenkins",
                                role: "Marketing Director",
                                text: "I got 3 interviews in my first week. The templates are absolutely beautiful and standing out is so easy.",
                                img: avatarEmily
                            },
                            {
                                name: "David Chen",
                                role: "Software Engineer",
                                text: "The ATS checker is a lifesaver. Fixed my resume and got hired at a top tech company in San Francisco.",
                                img: avatarDavid
                            },
                            {
                                name: "Emily Rodriguez",
                                role: "Product Designer",
                                text: "As a designer, I'm picky. These templates are pixel-perfect and easy to customize. Highly recommended.",
                                img: avatarEmily
                            }
                        ].map((t, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                <div className="flex gap-1 text-yellow-400 mb-6">
                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="fill-current" size={16} />)}
                                </div>
                                <p className="text-gray-700 leading-relaxed mb-8">"{t.text}"</p>
                                <div className="flex items-center gap-4 border-t border-gray-50 pt-6">
                                    <img src={t.img} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md ring-2 ring-gray-50" alt={t.name} />
                                    <div>
                                        <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                                        <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQSection />

            {/* Final CTA */}
            <section className="py-32 bg-slate-950 relative overflow-hidden">
                {/* Abstract background */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600 rounded-full blur-[150px] opacity-10 -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600 rounded-full blur-[150px] opacity-10 translate-y-1/2 -translate-x-1/2" />

                <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 tracking-tight">Ready to land your <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">dream job?</span></h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">Join over 5 million professionals who have built their careers with ResuMakers. Start today for free.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            onClick={() => navigate('/editor')}
                            className="px-12 py-8 text-xl rounded-2xl bg-white text-slate-950 hover:bg-gray-100 shadow-2xl hover:scale-105 transition-transform font-bold"
                        >
                            Start Building for Free
                        </Button>
                    </div>
                    <p className="mt-8 text-sm text-gray-500 font-medium tracking-wide">NO CREDIT CARD REQUIRED • CANCEL ANYTIME</p>
                </div>
            </section>
        </div>
    );
}
