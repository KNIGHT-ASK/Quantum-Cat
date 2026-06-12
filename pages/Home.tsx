import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HeroScene, QuantumComputerScene } from '../components/QuantumScene';
import { ArrowDown, Menu, X, CheckCircle2 } from 'lucide-react';
import { QuantumCatLogo } from '../components/QuantumCatLogo';

const PersonaCard = ({ name, title, role, pain, solution, delay }: { name: string, title: string, role: string, pain: string, solution: string, delay: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-start p-8 bg-[#111111] rounded-xl border border-brand-violet/20 hover:border-brand-gold/50 transition-all duration-300 w-full hover:-translate-y-1" style={{ animationDelay: delay }}>
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-brand-violet rounded-full flex items-center justify-center text-brand-gold font-serif text-xl font-bold">{name[0]}</div>
        <div>
          <h3 className="font-serif text-xl text-brand-cream">{name}</h3>
          <p className="text-xs text-brand-gold uppercase tracking-widest">{title}</p>
        </div>
      </div>
      <p className="text-sm text-stone-400 mb-4">{role}</p>
      <div className="w-full h-px bg-stone-800 mb-4"></div>
      <div className="mb-4">
        <strong className="text-xs text-brand-gold uppercase block mb-1">Core Pain</strong>
        <p className="text-sm text-stone-300">"{pain}"</p>
      </div>
      <div>
        <strong className="text-xs text-brand-violetLight uppercase block mb-1">Solution</strong>
        <p className="text-sm text-stone-300">{solution}</p>
      </div>
    </div>
  );
};

const FeatureItem = ({ title, desc, icon: Icon }: { title: string, desc: string, icon?: any }) => (
  <div className="flex gap-4">
    <div className="flex-shrink-0 mt-1">
      {Icon ? <Icon size={20} className="text-brand-gold" /> : <CheckCircle2 size={20} className="text-brand-violetLight" />}
    </div>
    <div>
      <h4 className="text-lg font-medium text-brand-cream mb-2">{title}</h4>
      <p className="text-stone-400 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const Home: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#400e75] via-[#090412] to-[#78591f] text-stone-300 selection:bg-brand-violet selection:text-white font-sans relative">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-black/85 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-16 h-16 relative flex items-center justify-center overflow-hidden rounded-2xl border border-brand-gold/40 bg-gradient-to-br from-brand-violet/20 via-brand-black/80 to-brand-gold/10 p-1.5 transition-all duration-300 group-hover:border-brand-gold/90 group-hover:shadow-[0_0_20px_rgba(197,160,89,0.3)]">
              <QuantumCatLogo size="100%" />
            </div>
            <span className={`font-serif font-bold text-2xl tracking-wide transition-all text-brand-cream ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              Quantum-Cat
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-400">
            <a href="#problem" onClick={scrollToSection('problem')} className="hover:text-brand-gold transition-colors cursor-pointer uppercase text-xs tracking-widest">Solutions</a>
            <Link to="/services" className="text-brand-gold hover:text-stone-100 font-semibold transition-colors cursor-pointer uppercase text-xs tracking-widest">Explore Tools</Link>
            <a href="#suite" onClick={scrollToSection('suite')} className="hover:text-brand-gold transition-colors cursor-pointer uppercase text-xs tracking-widest">The Toolkit</a>
            <a href="#personas" onClick={scrollToSection('personas')} className="hover:text-brand-gold transition-colors cursor-pointer uppercase text-xs tracking-widest">For You</a>
            <Link to="/pricing" className="hover:text-brand-gold transition-colors cursor-pointer uppercase text-xs tracking-widest">Pricing</Link>
            <Link to="/download" className="hover:text-brand-gold transition-colors cursor-pointer uppercase text-xs tracking-widest">Download</Link>
            <Link 
              to="/pricing"
              className="px-5 py-2 bg-transparent text-brand-cream border border-brand-gold/50 rounded-full hover:border-brand-gold hover:bg-brand-gold/10 transition-colors cursor-pointer text-xs uppercase tracking-widest text-brand-gold"
            >
              Start Free Trial
            </Link>
          </div>

          <button className="md:hidden text-brand-cream p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-brand-black flex flex-col items-center justify-center gap-8 text-xl font-serif">
            <a href="#problem" onClick={scrollToSection('problem')} className="hover:text-brand-gold transition-colors cursor-pointer uppercase">Solutions</a>
            <Link to="/services" onClick={() => setMenuOpen(false)} className="text-brand-gold hover:text-stone-100 transition-colors cursor-pointer uppercase">Explore Tools</Link>
            <a href="#suite" onClick={scrollToSection('suite')} className="hover:text-brand-gold transition-colors cursor-pointer uppercase">The Toolkit</a>
            <a href="#personas" onClick={scrollToSection('personas')} className="hover:text-brand-gold transition-colors cursor-pointer uppercase">Personas</a>
            <Link to="/pricing" onClick={() => setMenuOpen(false)} className="hover:text-brand-gold transition-colors cursor-pointer uppercase">Pricing</Link>
            <Link to="/download" onClick={() => setMenuOpen(false)} className="hover:text-brand-gold transition-colors cursor-pointer uppercase">Download</Link>
            <Link 
              to="/pricing"
              onClick={() => setMenuOpen(false)} 
              className="px-6 py-3 bg-brand-violet text-brand-cream rounded-full shadow-lg border border-brand-violetLight cursor-pointer"
            >
              Start Free Trial
            </Link>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(10,10,10,0.4)_0%,rgba(10,10,10,0.8)_60%,rgba(10,10,10,1)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center mt-20">
          <div className="inline-block mb-6 px-4 py-1.5 border border-brand-gold/30 text-brand-gold text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-brand-gold/10">
            Early Access • 3-Day Free Trial Available
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-6 text-brand-cream drop-shadow-lg">
            Quantum-Cat
          </h1>
          <p className="text-2xl md:text-3xl text-brand-gold font-serif italic mb-8">AI-Powered Quantum Computing Toolkit</p>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-400 font-light leading-relaxed mb-12">
            A powerful developer toolkit that turns AI into a quantum expert—enabling it to write correct, physics-aware quantum code that actually works on real hardware.
          </p>
          
          <div className="flex justify-center gap-4">
             <Link to="/services" className="px-8 py-3 bg-brand-violet text-brand-cream rounded-full hover:bg-brand-violetLight transition-colors shadow-[0_0_20px_rgba(76,29,149,0.4)] tracking-wide font-medium">
               Explore Tools
             </Link>
             <Link to="/pricing" className="px-8 py-3 bg-transparent text-brand-cream border border-stone-700 rounded-full hover:border-brand-gold transition-colors tracking-wide font-medium">
               View Pricing
             </Link>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce text-stone-500">
            <ArrowDown size={24} />
        </div>
      </header>

      <main>
        {/* The Problem We Solve */}
        <section id="problem" className="py-24 bg-black/40 backdrop-blur-sm relative border-b border-white/5">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-16">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-brand-violetLight uppercase">The Bottleneck</div>
              <h2 className="font-serif text-4xl leading-tight text-brand-cream mb-6">Real challenges in quantum workflows</h2>
              <p className="text-lg text-stone-400 max-w-2xl mx-auto">
                Quantum computing has enormous potential — but accessing that potential is brutally difficult. Even experienced researchers lose weeks to infrastructure problems.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <FeatureItem 
                title="The Simulation Bottleneck" 
                desc="Computational chemists know the quantum mechanics — but not Qiskit. Quantum-Cat eliminates boilerplate setup with hamiltonian_builder and run_vqe tools."
              />
              <FeatureItem 
                title="Wasted QPU Credits" 
                desc="Hardware platforms charge real money. Engineers run blind. Our query_hardware and noise_aware_transpile tools prevent expensive failed runs before they happen."
              />
              <FeatureItem 
                title="QNN Debugging is Nearly Impossible" 
                desc="Quantum Neural Networks fail silently. We help isolate barren plateaus and kernel concentrations in minutes using build_qnn and debug_circuit."
              />
              <FeatureItem 
                title="AI Tools Hallucinate Code" 
                desc="Standard LLMs generate plausible-looking circuits that violate fundamental physics. Quantum-Cat validates the physics before any code is written."
              />
            </div>
          </div>
        </section>

        {/* 24-Tool Suite */}
        <section id="suite" className="py-24 bg-transparent relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    <div className="lg:col-span-5 relative order-2 lg:order-1">
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-brand-violet/20 bg-brand-black shadow-[0_0_30px_rgba(76,29,149,0.1)]">
                            <QuantumComputerScene />
                            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                                <p className="text-xs text-brand-gold font-mono">Status: Connected to IBM_Kyoto | Fidelity: 99.4%</p>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-7 order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-violet/20 text-brand-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-brand-violet/30">
                            The 24-Tool Suite
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-brand-cream">A verified expert system embedded in your workflow</h2>
                        <ul className="space-y-6">
                            <li className="border-l-2 border-brand-violet pl-6">
                                <h4 className="text-lg text-brand-cream mb-1">Intelligence & Guidance</h4>
                                <p className="text-sm text-stone-400">validate_physics checks No-Cloning & Unitarity. recommend_algorithm acts as an expert system to choose your approach.</p>
                            </li>
                            <li className="border-l-2 border-brand-gold pl-6">
                                <h4 className="text-lg text-brand-cream mb-1">Hardware & Noise Management</h4>
                                <p className="text-sm text-stone-400">query_hardware captures live calibration. pulse_scheduler injects CPMG/XY4 dynamically.</p>
                            </li>
                            <li className="border-l-2 border-stone-600 pl-6">
                                <h4 className="text-lg text-brand-cream mb-1">Honest Quantum vs. Classical</h4>
                                <p className="text-sm text-stone-400">optimize_portfolio mandates SLSQP & Brute Force comparisons to honestly benchmark QAOA performance.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        {/* Personas */}
        <section id="personas" className="py-24 bg-black/40 backdrop-blur-sm border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-4xl mb-4 text-brand-cream">Who uses Quantum-Cat?</h2>
                    <p className="text-stone-400 max-w-2xl mx-auto">Built specifically for the practitioners actively writing code and shipping research.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <PersonaCard 
                        name="Aisha" 
                        title="The Academic Quantumist"
                        role="PhD Candidate, Quantum Chemistry"
                        pain="Get a working VQE simulation for my molecule done without spending three days on transpiler settings."
                        solution="hamiltonian_builder and run_vqe handle the boilerplate."
                        delay="0s" 
                    />
                    <PersonaCard 
                        name="Tariq" 
                        title="The Quantum Engineer"
                        role="Quantum Software Engineer, Startup"
                        pain="Stop wasting IBM Quantum credits on circuits that fail because of bad routing."
                        solution="noise_aware_transpile ensures code actually runs on hardware."
                        delay="0.1s" 
                    />
                    <PersonaCard 
                        name="Dr. Chen" 
                        title="The Quant Researcher"
                        role="Quantitative Analyst, Hedge Fund"
                        pain="Can't trust quantum hype. I need a reproducible, honest comparison of QAOA vs SLSQP."
                        solution="optimize_portfolio forces rigorous classical benchmarks."
                        delay="0.2s" 
                    />
                </div>
            </div>
        </section>

      </main>

      <footer className="bg-black text-stone-400 py-12 border-t border-white/10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-brand-cream font-serif font-bold text-2xl mb-2">Quantum-Cat</div>
                <p className="text-sm">AI-Powered Quantum Computing Toolkit (MCP Protocol)</p>
            </div>
            <div className="flex gap-6 text-sm">
                <Link to="/download" className="hover:text-brand-gold transition-colors">Download</Link>
                <a href="#" className="hover:text-brand-gold transition-colors">Documentation</a>
                <a href="#" className="hover:text-brand-gold transition-colors">GitHub</a>
                <a href="#" className="hover:text-brand-gold transition-colors">Contact</a>
            </div>
        </div>
        <div className="text-center mt-12 text-xs text-stone-600">
            &copy; 2026 Quantum-Cat. Marketing & Investor Brief.
        </div>
      </footer>
    </div>
  );
};

export default Home;
