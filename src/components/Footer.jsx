import { Button } from './ui/Button';
import { FileText, Twitter, Linkedin, Github, Send } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
    return (
        <footer className="bg-slate-950 text-white pt-24 pb-12 border-t border-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Top Section: Brand + Newsletter */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <Logo light />
                        </div>
                        <p className="text-slate-400 max-w-sm text-lg leading-relaxed">
                            We help 5M+ professionals land their dream jobs with ATS-friendly resumes, AI writing assistance, and beautiful templates.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-white hover:text-black transition-all duration-300">
                                <Github size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800">
                        <h3 className="text-xl font-bold mb-2">Subscribe to our newsletter</h3>
                        <p className="text-slate-400 mb-6">Get the latest career advice and resume tips delivered to your inbox.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                            />
                            <Button className="px-6">Subscribe</Button>
                        </div>
                    </div>
                </div>

                {/* Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-900 pt-16">
                    {[
                        { title: "Product", links: ["Templates", "Examples", "Pricing", "AI Writer", "ATS Checker"] },
                        { title: "Resources", links: ["Career Blog", "Resume Guide", "Cover Letter Tips", "Interview Prep"] },
                        { title: "Company", links: ["About Us", "Careers", "Press", "Contact"] },
                        { title: "Legal", links: ["Terms", "Privacy", "Cookie Policy", "Security"] }
                    ].map((col, i) => (
                        <div key={i}>
                            <h4 className="font-bold text-lg mb-6 text-slate-200">{col.title}</h4>
                            <ul className="space-y-4">
                                {col.links.map((link, j) => (
                                    <li key={j}>
                                        <a href="#" className="text-slate-400 hover:text-blue-500 transition-colors">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-600">
                    <p>© 2024 ResuMakers Inc. All rights reserved.</p>
                    <div className="flex gap-8">
                        <span>Made with ❤️ in San Francisco</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
