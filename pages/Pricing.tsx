import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { QuantumCatLogo } from '../components/QuantumCatLogo';

const Pricing = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        // Scroll to top when pricing loads
        window.scrollTo(0, 0);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const starterTools = [
        { name: "validate_physics", desc: "Safety — catches physics violations before execution" },
        { name: "circuit_guidance", desc: "Design — expert circuit design advisory" },
        { name: "knowledge", desc: "Education — verified knowledge base queries" },
        { name: "recommend_algorithm", desc: "Discovery — algorithm selection expert system" },
        { name: "recommend", desc: "Discovery — grounded QEC/algorithm recommendations" },
        { name: "hamiltonian_builder", desc: "Construction — build Hamiltonians from physics" },
        { name: "resource_estimator", desc: "Planning — estimate qubits, depth, feasibility" },
        { name: "visualize_state", desc: "Understanding — Bloch, City, Hinton visualizations" },
        { name: "symbolic_quantum", desc: "Theory — SymPy symbolic math" },
        { name: "encode_data", desc: "Basic QML — quantum feature maps" },
        { name: "query_hardware", desc: "Awareness — live backend calibration (T1, T2)" },
        { name: "workspace", desc: "Productivity — stateful iterative sessions" }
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
                        className="inline-block mb-4 px-4 py-1.5 border border-brand-violetLight text-brand-violetLight text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-brand-violet/10"
                    >
                        Transparent Pricing
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-serif text-5xl md:text-7xl mb-6 text-brand-cream drop-shadow-md"
                    >
                        Plans for every scale
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg md:text-xl text-stone-400 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        Compute runs local or on your configured cloud backends. Choose the plan tailored for your research scale.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {/* Early Access Free Trial Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="bg-brand-violet/5 backdrop-blur-xl p-8 rounded-3xl border border-brand-gold/30 shadow-[0_0_20px_rgba(197,160,89,0.15)] flex flex-col relative overflow-hidden group"
                    >
                        <div className="absolute top-4 right-4 bg-brand-gold text-brand-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Early Users Only</div>
                        
                        <h3 className="text-2xl text-brand-cream mb-2 font-serif relative z-10">Free Trial</h3>
                        <p className="text-stone-400 mb-6 relative z-10 text-sm">Experience the full power for 3 days.</p>
                        <div className="text-4xl text-brand-cream mb-6 font-serif relative z-10">$0<span className="text-lg text-stone-500 font-sans">/3 days</span></div>
                        
                        <div className="flex-grow relative z-10 mb-8">
                            <h4 className="text-xs uppercase tracking-widest text-brand-gold mb-4 font-bold flex items-center gap-2">
                                <CheckCircle2 size={16} /> Beta Access
                            </h4>
                            <ul className="space-y-4 text-brand-cream text-sm">
                                <li className="flex gap-3">
                                    <CheckCircle2 size={16} className="text-brand-violetLight flex-shrink-0 mt-0.5" /> 
                                    <span className="text-stone-300">3 days full access to all tools of Pro and full Quality of product</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 size={16} className="text-brand-violetLight flex-shrink-0 mt-0.5" /> 
                                    <span className="text-stone-300">Unlimited sessions</span>
                                </li>
                                <li className="flex gap-3 pt-4 border-t border-brand-gold/20">
                                    <span className="text-brand-gold/80 italic text-xs">"Perfect for evaluating our quantum physics validations."</span>
                                </li>
                            </ul>
                        </div>
                        
                        <a 
                            href="https://buy.polar.sh/polar_cl_h31wmiH2JSB9evxgS9JGMaBYMeNG2HxvzTzrG254Vg8"
                            className="w-full py-3 text-center rounded-full border border-brand-gold/50 text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-colors font-medium relative z-10 block"
                        >
                            Start 3-Day Free Trial
                        </a>
                    </motion.div>

                    {/* Starter Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="bg-[#111111]/80 backdrop-blur-xl p-8 rounded-3xl border border-stone-800 flex flex-col hover:border-brand-violet/50 transition-colors shadow-2xl relative overflow-hidden group lg:transform lg:translate-y-4"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <span className="font-serif text-8xl">$</span>
                        </div>
                        <h3 className="text-2xl text-brand-cream mb-2 font-serif relative z-10">Starter</h3>
                        <p className="text-stone-400 mb-6 relative z-10 text-sm">For students and hobbyists.</p>
                        <div className="text-4xl text-brand-cream mb-6 font-serif relative z-10">$19<span className="text-lg text-stone-500 font-sans">/mo</span></div>
                        
                        <div className="flex-grow relative z-10 mb-8">
                            <h4 className="text-xs uppercase tracking-widest text-brand-gold mb-3 font-bold flex items-center gap-2">
                                <CheckCircle2 size={16} /> 12 Core Tools Included
                            </h4>
                            <ul className="space-y-3">
                                {starterTools.map((tool, i) => (
                                    <li key={i} className="flex gap-2 text-xs">
                                        <div className="text-brand-violetLight mt-0.5">•</div>
                                        <div>
                                            <span className="text-brand-cream font-mono text-[10px] block mb-0.5">{tool.name}</span>
                                            <span className="text-stone-400">{tool.desc}</span>
                                        </div>
                                    </li>
                                ))}
                                <li className="flex gap-2 text-xs pt-3 border-t border-stone-800">
                                    <CheckCircle2 size={14} className="text-brand-violetLight flex-shrink-0 mt-0.5" />
                                    <span className="text-stone-300">30 tool calls per every tool a day</span>
                                </li>
                                <li className="flex gap-2 text-xs">
                                    <CheckCircle2 size={14} className="text-brand-violetLight flex-shrink-0 mt-0.5" />
                                    <span className="text-stone-300">10 workspace sessions</span>
                                </li>
                                <li className="flex gap-2 text-xs">
                                    <CheckCircle2 size={14} className="text-brand-violetLight flex-shrink-0 mt-0.5" />
                                    <span className="text-stone-300">No Discord support, email support if needed</span>
                                </li>
                            </ul>
                        </div>
                        
                        <a 
                            href="https://buy.polar.sh/polar_cl_d9bibEEmwqXQvOfI0gv4v748t6Zo9bsbuE7f731Xyto"
                            className="w-full py-3 text-center rounded-full border border-stone-600 text-brand-cream hover:bg-stone-800 transition-colors font-medium relative z-10 block text-sm"
                        >
                            Get Purchase
                        </a>
                    </motion.div>

                    {/* Pro Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="bg-brand-violet/10 backdrop-blur-xl p-8 rounded-3xl border border-brand-violet shadow-[0_0_40px_rgba(76,29,149,0.3)] flex flex-col relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold rounded-full mix-blend-screen filter blur-[80px] opacity-20"></div>
                        <div className="absolute top-4 right-4 bg-brand-gold text-brand-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">Most Popular</div>
                        
                        <h3 className="text-2xl text-brand-cream mb-2 font-serif relative z-10">Pro</h3>
                        <p className="text-stone-300 mb-6 relative z-10 text-sm">For researchers and engineers.</p>
                        <div className="text-4xl text-brand-cream mb-6 font-serif relative z-10">$49<span className="text-lg text-brand-gold/60 font-sans">/mo</span></div>
                        
                        <div className="flex-grow relative z-10 mb-8">
                            <h4 className="text-xs uppercase tracking-widest text-brand-gold mb-4 font-bold flex items-center gap-2">
                                <CheckCircle2 size={16} /> Everything in Starter, plus:
                            </h4>
                            <ul className="space-y-4 text-brand-cream text-sm">
                                <li className="flex gap-3">
                                    <CheckCircle2 size={16} className="text-brand-violetLight flex-shrink-0 mt-0.5" /> 
                                    <span className="text-stone-200">All 24 advanced quantum tools</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 size={16} className="text-brand-violetLight flex-shrink-0 mt-0.5" /> 
                                    <span className="text-stone-200">Unlimited sessions per day</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 size={16} className="text-brand-violetLight flex-shrink-0 mt-0.5" /> 
                                    <span className="text-stone-200">Direct email support from experts</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 size={16} className="text-brand-violetLight flex-shrink-0 mt-0.5" /> 
                                    <span className="text-stone-200">Full noise-aware routing and advanced transpilation</span>
                                </li>
                                <li className="flex gap-3 pt-4 border-t border-brand-violet/30">
                                    <span className="text-stone-300 italic text-xs">"The sweet spot for active research."</span>
                                </li>
                            </ul>
                        </div>
                        
                        <a 
                            href="https://buy.polar.sh/polar_cl_4lkqPOs2z0fsa0ZFArWkPzm5pHiICql7aYq3V1KjkAW"
                            className="w-full py-3 text-center rounded-full bg-brand-violet text-brand-cream hover:bg-brand-violetLight hover:shadow-[0_0_20px_rgba(76,29,149,0.5)] transition-all font-medium text-sm relative z-10 block"
                        >
                            Get Pro
                        </a>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default Pricing;
