import React from 'react';

// Crisp, vector-drawn icon (circular circuit ring + lightning bolt + tower) — kept sharp at any size.
export default function VidyutNetraLogo({ size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="vnRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="55%" stopColor="#16a34a" />
          <stop offset="60%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <radialGradient id="vnFill" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#1e3a6e" />
          <stop offset="100%" stopColor="#0a1628" />
        </radialGradient>
      </defs>

      {/* Outer ring: green top-right, blue bottom-left */}
      <circle cx="52" cy="50" r="38" stroke="url(#vnRing)" strokeWidth="5" fill="url(#vnFill)" />

      {/* Circuit traces extending left */}
      <g stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round">
        <line x1="4" y1="38" x2="24" y2="38" />
        <line x1="12" y1="50" x2="24" y2="50" />
        <line x1="4" y1="62" x2="24" y2="62" />
      </g>
      <g fill="#fff" stroke="#1d4ed8" strokeWidth="2">
        <circle cx="4" cy="38" r="3.5" />
        <circle cx="12" cy="50" r="3.5" />
        <circle cx="4" cy="62" r="3.5" />
      </g>

      {/* Transmission tower silhouette (right side of the badge) */}
      <path
        d="M74 78 L76 55 L72 55 L74 40 L82 40 L84 55 L80 55 L82 78"
        fill="#ffffff"
        opacity="0.9"
      />
      <line x1="66" y1="48" x2="90" y2="48" stroke="#ffffff" strokeWidth="2" opacity="0.9" />
      <line x1="68" y1="58" x2="88" y2="58" stroke="#ffffff" strokeWidth="2" opacity="0.9" />

      {/* Lightning bolt (main icon, over the tower) */}
      <path
        d="M58 20 L38 54 L50 54 L44 82 L70 46 L56 46 Z"
        fill="#ffffff"
      />
    </svg>
  );
}
