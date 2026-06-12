import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Download from './pages/Download';
import Services from './pages/Services';

const App: React.FC = () => {
    return (
        <>
            <style>
                {`
                @keyframes sweep-shine {
                    0% { transform: translateX(-100vw); }
                    100% { transform: translateX(100vw); }
                }
                .animate-sweep-shine {
                    animation: sweep-shine 12s linear infinite;
                }
                @keyframes spin-regular {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                @keyframes spin-reverse {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(-360deg); }
                }
                `}
            </style>
            
            {/* Global Golden Shine that acts like a scanner over the entire screen */}
            <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden mix-blend-screen opacity-15">
                <div className="absolute top-0 bottom-0 w-[100vw] bg-gradient-to-r from-transparent via-brand-gold to-transparent animate-sweep-shine"></div>
            </div>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/download" element={<Download />} />
                <Route path="/services" element={<Services />} />
            </Routes>
        </>
    );
};

export default App;
