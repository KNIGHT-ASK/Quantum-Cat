import React from 'react';

interface QuantumCatLogoProps {
  className?: string;
  size?: number | string;
}

export const QuantumCatLogo: React.FC<QuantumCatLogoProps> = ({ className = '', size = '100%' }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-all duration-300`}
    >
      <defs>
        {/* Glowing Metallic Gold Gradient */}
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF1D0" />
          <stop offset="30%" stopColor="#F5CD79" />
          <stop offset="70%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#876527" />
        </linearGradient>

        {/* Ambient Violet Glow */}
        <radialGradient id="ambientGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>

        {/* Soft Gold Glow for circles */}
        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Background Soft Purple Glow Center */}
      <circle cx="50" cy="50" r="40" fill="url(#ambientGlow)" />

      {/* Outer Quantum Orbiting Rings */}
      <ellipse 
        cx="50" 
        cy="50" 
        rx="43" 
        ry="13" 
        transform="rotate(-28 50 50)" 
        stroke="url(#goldGradient)" 
        strokeWidth="1.2" 
        strokeDasharray="160" 
        strokeDashoffset="0"
        className="opacity-75"
        style={{
          strokeDasharray: '280',
          animation: 'spin-reverse 20s linear infinite',
          transformOrigin: '50px 50px'
        }}
      />
      
      <ellipse 
        cx="50" 
        cy="50" 
        rx="43" 
        ry="13" 
        transform="rotate(32 50 50)" 
        stroke="url(#goldGradient)" 
        strokeWidth="1.2"
        className="opacity-75"
        style={{
          strokeDasharray: '280',
          animation: 'spin-regular 25s linear infinite',
          transformOrigin: '50px 50px'
        }}
      />

      <ellipse 
        cx="50" 
        cy="50" 
        rx="45" 
        ry="8" 
        transform="rotate(90 50 50)" 
        stroke="url(#goldGradient)" 
        strokeWidth="0.8" 
        strokeDasharray="4 4" 
        className="opacity-40"
      />

      {/* Orbiting Quantum Electrons / Qubits */}
      <circle 
        cx="22" 
        cy="31" 
        r="2" 
        fill="#FFEFA6" 
        filter="url(#goldGlow)"
        className="animate-pulse"
        style={{ animationDuration: '2s' }}
      />
      <circle 
        cx="78" 
        cy="69" 
        r="2" 
        fill="#FFF7D1" 
        filter="url(#goldGlow)"
        className="animate-pulse"
        style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}
      />
      <circle 
        cx="72" 
        cy="28" 
        r="1.5" 
        fill="#FFEFA6" 
        className="animate-pulse"
        style={{ animationDuration: '3s', animationDelay: '1s' }}
      />
      <circle 
        cx="28" 
        cy="72" 
        r="1.5" 
        fill="#FFEFA6" 
        className="animate-pulse"
        style={{ animationDuration: '1.8s', animationDelay: '0.2s' }}
      />

      {/* The Minimal, Premium Geometric Cat Face */}
      <g>
        {/* Cat Ears and Head Outer Bounds */}
        <path 
          d="M 33 65 L 26 31 L 43 45 L 50 43 L 57 45 L 74 31 L 67 65 L 50 81 Z" 
          stroke="url(#goldGradient)" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          filter="url(#goldGlow)"
          className="drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]"
        />

        {/* Inner geometric accent: Forehead structure */}
        <path 
          d="M 43 45 L 50 58 L 57 45" 
          stroke="url(#goldGradient)" 
          strokeWidth="1" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="opacity-80"
        />

        {/* Jaw-line connection highlighting depth */}
        <path 
          d="M 33 65 L 50 58 L 67 65" 
          stroke="url(#goldGradient)" 
          strokeWidth="1" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="opacity-70"
        />

        {/* Minimalist Tech Eyes */}
        <path 
          d="M 38 52 L 44 52" 
          stroke="url(#goldGradient)" 
          strokeWidth="1.8" 
          strokeLinecap="round" 
        />
        <path 
          d="M 56 52 L 62 52" 
          stroke="url(#goldGradient)" 
          strokeWidth="1.8" 
          strokeLinecap="round" 
        />

        {/* Nose / Qubit Center */}
        <polygon 
          points="48,58 52,58 50,61" 
          fill="url(#goldGradient)" 
        />
        
        {/* Mouth/Whiskers anchor */}
        <path 
          d="M 50 61 L 50 65 L 46 67 M 50 65 L 54 67" 
          stroke="url(#goldGradient)" 
          strokeWidth="1" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="opacity-80"
        />

        {/* Sleek Whiskers (Vector beams) */}
        <path 
          d="M 29 61 L 18 60 M 29 64 L 16 66" 
          stroke="url(#goldGradient)" 
          strokeWidth="0.8" 
          strokeLinecap="round" 
          className="opacity-55"
        />
        <path 
          d="M 71 61 L 82 60 M 71 64 L 84 66" 
          stroke="url(#goldGradient)" 
          strokeWidth="0.8" 
          strokeLinecap="round" 
          className="opacity-55"
        />
      </g>
    </svg>
  );
};
