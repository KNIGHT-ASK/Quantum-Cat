import React, { useEffect, useState } from 'react';
import { ArrowLeft, Monitor, Apple, Terminal, Download as DownloadIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { QuantumCatLogo } from '../components/QuantumCatLogo';

const Download = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        window.scrollTo(0, 0);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const osOptions = [
        {
            name: "Windows",
            icon: <Monitor size={48} className="text-brand-gold mb-4" />,
            version: "Windows 10/11 (64-bit)",
            link: "https://github.com/KNIGHT-ASK/Quantum-FROge-Quantum-dev-tool-information-and-details/releases/download/v1.0.0/Quantum-Cat_Setup.exe",
            filename: "Quantum-Cat_Setup.exe"
        },
        {
            name: "macOS",
            icon: <Apple size={48} className="text-brand-gold mb-4" />,
            version: "macOS 12+ (Intel & Apple Silicon)",
            link: "https://github.com/KNIGHT-ASK/Quantum-FROge-Quantum-dev-tool-information-and-details/releases/download/v1.0.0/Quantum-Cat_Mac.tar.gz",
            filename: "Quantum-Cat_Mac.tar.gz"
        },
        {
            name: "Linux",
            icon: <Terminal size={48} className="text-brand-gold mb-4" />,
            version: "Debian, Ubuntu, Fedora (64-bit)",
            link: "https://github.com/KNIGHT-ASK/Quantum-FROge-Quantum-dev-tool-information-and-details/releases/download/v1.0.0/Quantum-Cat_Linux.tar.gz",
            filename: "Quantum-Cat_Linux.tar.gz"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#400e75] via-[#090412] to-[#78591f] text-stone-300 selection:bg-brand-violet selection:text-white font-sans relative overflow-hidden">
            {/* Removed the dot/pulse backgrounds per user request for straight moving gradients */}
 
            {/* Navigation */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-black/85 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-5'}`}>
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2 text-stone-400 hover:text-brand-gold transition-colors">
                        <ArrowLeft size={20} />
                        <span className="text-sm uppercase tracking-widest font-medium">Back to Home</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 relative flex items-center justify-center overflow-hidden rounded-2xl border border-brand-gold/40 bg-gradient-to-br from-brand-violet/20 via-brand-black/80 to-brand-gold/10 p-1.5 transition-all duration-300">
                            <QuantumCatLogo size="100%" />
                        </div>
                        <span className="font-serif font-bold text-2xl tracking-wide text-brand-cream">
                            Quantum-Cat
                        </span>
                    </div>
                </div>
            </nav>

            <main className="relative z-10 pt-32 pb-24 container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-20">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block mb-4 px-4 py-1.5 border border-brand-gold/50 text-brand-gold text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-brand-gold/10"
                    >
                        Download & Install
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-serif text-5xl md:text-7xl mb-6 text-brand-cream drop-shadow-md"
                    >
                        Get Quantum-Cat
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg md:text-xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-sm"
                    >
                        Download the professional toolkit for your operating system and start verifying your quantum experiments in minutes.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {osOptions.map((os, index) => (
                        <motion.div 
                            key={os.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.3 + index * 0.1 }}
                            className="bg-[#0f0f0f]/60 backdrop-blur-xl p-8 rounded-3xl border border-brand-gold/20 hover:border-brand-gold/60 shadow-[0_0_30px_rgba(197,160,89,0.05)] hover:shadow-[0_0_40px_rgba(197,160,89,0.2)] flex flex-col items-center text-center transition-all group overflow-hidden relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            
                            <div className="relative z-10 flex flex-col items-center w-full">
                                {os.icon}
                                <h3 className="text-2xl text-brand-cream mb-2 font-serif">{os.name}</h3>
                                <p className="text-stone-400 mb-8 text-sm h-10">{os.version}</p>
                                
                                <a 
                                    href={os.link}
                                    download={os.filename}
                                    className="w-full py-4 text-center flex justify-center items-center gap-3 rounded-full bg-brand-violet text-brand-cream hover:bg-[#5a23b0] hover:shadow-[0_0_20px_rgba(90,35,176,0.6)] transition-all font-medium relative z-10 border border-brand-violetLight"
                                >
                                    <DownloadIcon size={18} />
                                    Download for {os.name}
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
                
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="mt-20 text-center text-stone-500 text-sm max-w-xl mx-auto bg-black/50 p-6 rounded-2xl border border-white/5 backdrop-blur-md"
                >
                    <p>Current Version: <span className="text-brand-gold">v1.0.0</span></p>
                    <p className="mt-2">Requires an active subscription or free trial to use MCP features. <Link to="/pricing" className="text-brand-violetLight hover:text-brand-gold transition-colors underline underline-offset-4">View pricing plans</Link>.</p>
                </motion.div>
            </main>
        </div>
    );
};

export default Download;
