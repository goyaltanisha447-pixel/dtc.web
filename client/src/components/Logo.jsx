import React from 'react';

export default function Logo({ className = "w-12 h-12" }) {
  return (
    <div className={`flex items-center justify-center shrink-0 ${className}`}>
      <style>{`
        @keyframes dtc-spin-cw {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes dtc-spin-ccw {
          from { transform: rotate(360deg); }
          to   { transform: rotate(0deg); }
        }
        @keyframes dtc-pulse-ring {
          0%, 100% { opacity: 0.25; r: 50; }
          50%       { opacity: 0.6;  r: 53; }
        }
        @keyframes dtc-glow-text {
          0%, 100% { filter: drop-shadow(0 0 2px #60a5fa); }
          50%       { filter: drop-shadow(0 0 9px #93c5fd) drop-shadow(0 0 18px #3b82f6); }
        }
        @keyframes dtc-shimmer {
          0%   { opacity: 0; transform: translateX(-80px) skewX(-15deg); }
          40%  { opacity: 0.5; }
          60%  { opacity: 0.5; }
          100% { opacity: 0; transform: translateX(80px) skewX(-15deg); }
        }
        @keyframes dtc-dot-pop {
          0%, 80%, 100% { transform: scale(1);   opacity: 0.7; }
          40%            { transform: scale(1.7); opacity: 1; }
        }
        @keyframes dtc-arc-dash {
          0%   { stroke-dashoffset: 220; opacity: 0.3; }
          50%  { stroke-dashoffset: 0;   opacity: 1; }
          100% { stroke-dashoffset: -220; opacity: 0.3; }
        }
        @keyframes dtc-tagline-fade {
          0%, 100% { opacity: 0.55; letter-spacing: 1.8px; }
          50%       { opacity: 1;   letter-spacing: 2.4px; }
        }
        @keyframes dtc-hex-breathe {
          0%, 100% { transform: scale(1);    }
          50%       { transform: scale(1.025); }
        }

        .dtc-ring-1 { 
          transform-origin: 60px 60px; 
          animation: dtc-spin-cw 10s linear infinite; 
        }
        .dtc-ring-2 { 
          transform-origin: 60px 60px; 
          animation: dtc-spin-ccw 14s linear infinite; 
        }
        .dtc-ring-3 { 
          transform-origin: 60px 60px; 
          animation: dtc-spin-cw 20s linear infinite; 
        }
        .dtc-pulse  { 
          transform-origin: 60px 60px;
          animation: dtc-pulse-ring 2.5s ease-in-out infinite; 
        }
        .dtc-text   { animation: dtc-glow-text 2.8s ease-in-out infinite; }
        .dtc-shimmer { animation: dtc-shimmer 3.5s ease-in-out infinite; }
        .dtc-dot-1  { animation: dtc-dot-pop 1.8s ease-in-out infinite 0s; }
        .dtc-dot-2  { animation: dtc-dot-pop 1.8s ease-in-out infinite 0.6s; }
        .dtc-dot-3  { animation: dtc-dot-pop 1.8s ease-in-out infinite 1.2s; }
        .dtc-arc    { animation: dtc-arc-dash 4s ease-in-out infinite; }
        .dtc-hex    { 
          transform-origin: 60px 60px;
          animation: dtc-hex-breathe 3s ease-in-out infinite; 
        }
        .dtc-tagline { animation: dtc-tagline-fade 3s ease-in-out infinite; }
      `}</style>

      <svg viewBox="0 0 120 120" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Navy shield gradient */}
          <linearGradient id="dtc-shield" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%"   stopColor="#1e3a8a" />
            <stop offset="50%"  stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>

          {/* Inner glow gradient on shield */}
          <radialGradient id="dtc-inner" cx="50%" cy="35%" r="55%">
            <stop offset="0%"   stopColor="#3b82f6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
          </radialGradient>

          {/* Gold accent gradient */}
          <linearGradient id="dtc-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#f59e0b" />
            <stop offset="50%"  stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>

          {/* Clip for shimmer */}
          <clipPath id="dtc-clip">
            <polygon points="60,9 103,32 103,80 60,110 17,80 17,32" />
          </clipPath>
        </defs>

        {/* ── Pulsing outer ghost ring ── */}
        <circle
          className="dtc-pulse"
          cx="60" cy="60" r="50"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="1"
        />

        {/* ── Spinning dashed ring 1 (outermost) ── */}
        <circle
          className="dtc-ring-1"
          cx="60" cy="60" r="55"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="1.2"
          strokeDasharray="6 10"
          opacity="0.35"
        />

        {/* ── Spinning dashed ring 2 (counter, tighter) ── */}
        <circle
          className="dtc-ring-2"
          cx="60" cy="60" r="48"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="0.8"
          strokeDasharray="3 14"
          opacity="0.3"
        />

        {/* ── Spinning arc ring 3 (sweeping highlight) ── */}
        <circle
          className="dtc-ring-3"
          cx="60" cy="60" r="57"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="0.6"
          strokeDasharray="20 60"
          opacity="0.2"
        />

        {/* ── Hexagonal shield body ── */}
        <polygon
          className="dtc-hex"
          points="60,9 103,32 103,80 60,110 17,80 17,32"
          fill="url(#dtc-shield)"
        />

        {/* ── Inner radial glow overlay ── */}
        <polygon
          points="60,9 103,32 103,80 60,110 17,80 17,32"
          fill="url(#dtc-inner)"
        />

        {/* ── Shimmer sweep ── */}
        <rect
          className="dtc-shimmer"
          x="-20" y="0"
          width="35" height="120"
          fill="white"
          opacity="0"
          clipPath="url(#dtc-clip)"
        />

        {/* ── Blue accent inner hex border ── */}
        <polygon
          points="60,15 97,35 97,77 60,104 23,77 23,35"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="1.2"
          opacity="0.5"
        />

        {/* ── Top gold bar accent ── */}
        <rect x="38" y="24" width="44" height="2.5" rx="1.25" fill="url(#dtc-gold)" opacity="0.85" />

        {/* ── Animated arc over the top ── */}
        <path
          className="dtc-arc"
          d="M 25 55 A 36 36 0 0 1 95 55"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="70 220"
          opacity="0.7"
        />

        {/* ── DTC Main Text ── */}
        <text
          className="dtc-text"
          x="60" y="72"
          fontFamily="'Georgia', 'Times New Roman', serif"
          fontWeight="900"
          fontSize="33"
          textAnchor="middle"
          letterSpacing="3"
          fill="white"
        >
          DTC
        </text>

        {/* ── Gold divider line ── */}
        <line x1="28" y1="80" x2="92" y2="80" stroke="url(#dtc-gold)" strokeWidth="1" opacity="0.8" />

        {/* ── Tagline ── */}
        <text
          className="dtc-tagline"
          x="60" y="91"
          fontFamily="'Arial', 'Helvetica', sans-serif"
          fontWeight="700"
          fontSize="6"
          textAnchor="middle"
          letterSpacing="1.8"
          fill="#93c5fd"
        >
          DRISHA TRADING CO.
        </text>

        {/* ── Animated bottom 3 dots ── */}
        <circle className="dtc-dot-1" cx="48" cy="100" r="2" fill="#fbbf24" />
        <circle className="dtc-dot-2" cx="60" cy="102" r="2.5" fill="#3b82f6" />
        <circle className="dtc-dot-3" cx="72" cy="100" r="2" fill="#fbbf24" />
      </svg>
    </div>
  );
}
