import { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { FileText, Menu, X, Github, Twitter, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Footer } from '../components/Footer';
import { Logo } from '../components/Logo';
import { useNavigate } from 'react-router-dom';

export function Layout({ children }) {
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            {/* Navbar */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm py-3' : 'bg-transparent py-6'
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Logo />
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Features</a>
                        <a href="#templates" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Templates</a>
                        <a href="#pricing" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Pricing</a>
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Login</Button>
                            <Button variant="primary" size="sm" onClick={() => navigate('/editor')}>Get Started</Button>
                        </div>
                    </div>

                    {/* Mobile Toggle */}
                    <button className="md:hidden p-2 text-gray-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-b absolute w-full overflow-hidden"
                        >
                            <div className="px-4 py-8 flex flex-col gap-6">
                                <a href="#features" className="text-lg font-medium text-gray-900" onClick={() => setMobileMenuOpen(false)}>Features</a>
                                <a href="#templates" className="text-lg font-medium text-gray-900" onClick={() => setMobileMenuOpen(false)}>Templates</a>
                                <a href="#pricing" className="text-lg font-medium text-gray-900" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
                                <div className="h-px bg-gray-100" />
                                <Button variant="ghost" className="w-full justify-center" onClick={() => navigate('/login')}>Login</Button>
                                <Button className="w-full justify-center" onClick={() => navigate('/editor')}>Create Resume Now</Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Main Content */}
            <main className="flex-grow pt-20">
                {children}
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}
