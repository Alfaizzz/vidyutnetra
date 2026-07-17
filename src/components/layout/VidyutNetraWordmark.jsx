import React from 'react';
import VidyutNetraLogo from './VidyutNetraLogo';

// Crisp icon + wordmark + tagline, rendered as real text/SVG (never blurry, unlike a raster crop).
export default function VidyutNetraWordmark({ iconSize = 48, textClassName = '', dark = false }) {
  return (
    <div className={`flex items-center gap-3 ${textClassName}`}>
      <VidyutNetraLogo size={iconSize} />
      <div className="leading-tight">
        <div className="font-extrabold tracking-tight text-lg sm:text-xl">
          <span className={dark ? 'text-white' : 'text-[#1a237e]'}>JISTOKA </span>
          <span className={dark ? 'text-white' : 'text-[#1a237e]'}>VIDYUT</span>
          <span className="text-green-600">NETRA</span>
        </div>
        <p className={`text-[10px] sm:text-xs tracking-wide ${dark ? 'text-white/60' : 'text-gray-500'}`}>
          AI-Powered Energy Theft Detection &amp; Grid Accountability System
        </p>
      </div>
    </div>
  );
}
