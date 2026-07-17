import React from 'react';

// Full-bleed generated scene: sunset transmission towers + substation (left),
// digital city skyline with a data/network overlay (right), a glowing light-trail
// road in the foreground, and a faint world-map dot grid up top right.
export function LoginScene({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      className={className}
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1c3d" />
          <stop offset="45%" stopColor="#132a52" />
          <stop offset="100%" stopColor="#0a1628" />
        </linearGradient>
        <linearGradient id="sunset" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#f6b877" stopOpacity="0.85" />
          <stop offset="30%" stopColor="#e08a6e" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#9a6c98" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#9a6c98" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d2440" stopOpacity="0" />
          <stop offset="100%" stopColor="#04101f" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="citySkyGlow" cx="80%" cy="10%" r="60%">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="1600" height="900" fill="url(#sky)" />
      <rect x="0" y="380" width="720" height="300" fill="url(#sunset)" />
      <rect x="900" y="0" width="700" height="500" fill="url(#citySkyGlow)" />

      {/* Faint world-map dot grid, upper right */}
      <g fill="#5eb8ff" opacity="0.35">
        {Array.from({ length: 14 }).map((_, row) =>
          Array.from({ length: 22 }).map((_, col) => {
            const x = 950 + col * 24;
            const y = 40 + row * 18;
            // sparse pseudo-random mask so it reads as a continent silhouette, not a solid grid
            const on = (row * 7 + col * 13) % 5 === 0 || (row + col) % 9 === 0;
            return on ? <circle key={`${row}-${col}`} cx={x} cy={y} r="2" /> : null;
          })
        )}
      </g>
      {/* connecting network lines over the map */}
      <g stroke="#7dd3fc" strokeOpacity="0.4" strokeWidth="1.2" fill="none">
        <path d="M1020 120 L1160 70 L1300 130 L1430 90" />
        <path d="M1160 70 L1220 200 M1300 130 L1360 220" />
      </g>
      <g fill="#a5e6ff">
        <circle cx="1020" cy="120" r="4" />
        <circle cx="1160" cy="70" r="5" />
        <circle cx="1300" cy="130" r="4" />
        <circle cx="1430" cy="90" r="4.5" />
        <circle cx="1220" cy="200" r="3.5" />
        <circle cx="1360" cy="220" r="3.5" />
      </g>

      {/* ===== LEFT: transmission towers + substation, sunset silhouette ===== */}
      <g fill="none" stroke="#0d1b30" strokeWidth="4" opacity="0.92">
        {/* distant smaller tower */}
        <path d="M40 620 L60 430 L30 430 L70 300 L110 430 L80 430 L100 620" />
        <line x1="45" y1="470" x2="95" y2="470" />
        {/* main foreground tower */}
        <path d="M120 680 L155 330 M290 680 L255 330" strokeWidth="5" />
        <path d="M155 330 L200 250 L245 330" strokeWidth="5" />
        <line x1="140" y1="360" x2="260" y2="360" strokeWidth="4" />
        <line x1="130" y1="430" x2="270" y2="430" strokeWidth="4" />
        <line x1="122" y1="510" x2="278" y2="510" strokeWidth="4" />
        <path d="M140 360 L270 430 M260 360 L130 430 M130 430 L278 510 M270 430 L122 510 M122 510 L290 680 M278 510 L120 680" strokeWidth="3" />
      </g>

      {/* Substation: transformer tanks with radiator fins + small poles */}
      <g>
        <rect x="330" y="600" width="150" height="70" rx="4" fill="#0e1d33" stroke="#16283f" strokeWidth="2" />
        <rect x="345" y="580" width="18" height="24" fill="#0e1d33" />
        <rect x="450" y="580" width="18" height="24" fill="#0e1d33" />
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x={340 + i * 17} y="655" width="4" height="26" fill="#0a1628" />
        ))}
        {/* lightning glyphs on the tanks, matching the reference photo's glowing bolts */}
        <path d="M400 610 L388 634 L398 634 L392 656 L410 628 L400 628 Z" fill="#22d3ee" opacity="0.9" />
        <path d="M355 615 L346 632 L353 632 L348 648 L361 626 L354 626 Z" fill="#22d3ee" opacity="0.75" />
      </g>
      <g stroke="#0d1b30" strokeWidth="3" fill="none">
        <line x1="500" y1="670" x2="500" y2="560" />
        <line x1="480" y1="580" x2="520" y2="580" />
        <line x1="540" y1="670" x2="540" y2="540" />
        <line x1="518" y1="560" x2="562" y2="560" />
      </g>

      {/* Wires strung across the whole left scene */}
      <g stroke="#12233f" strokeOpacity="0.8" strokeWidth="2.5" fill="none">
        <path d="M-20 380 Q 90 400 200 360 T 620 380" />
        <path d="M-20 420 Q 90 448 200 430 T 620 420" />
      </g>

      {/* ===== RIGHT: digital city skyline ===== */}
      {[
        { x: 900, w: 55, h: 200 },
        { x: 960, w: 40, h: 150 },
        { x: 1005, w: 70, h: 280 },
        { x: 1080, w: 45, h: 180 },
        { x: 1130, w: 75, h: 320 },
        { x: 1210, w: 50, h: 220 },
        { x: 1265, w: 60, h: 260 },
        { x: 1330, w: 45, h: 170 },
        { x: 1380, w: 75, h: 300 },
        { x: 1460, w: 50, h: 200 },
        { x: 1515, w: 65, h: 240 },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={680 - b.h} width={b.w} height={b.h} fill="#0b1a2e" stroke="#152840" strokeWidth="1" />
          {Array.from({ length: Math.floor(b.h / 24) }).map((_, row) =>
            Array.from({ length: Math.max(1, Math.floor(b.w / 13)) }).map((_, col) => (
              <rect
                key={`${row}-${col}`}
                x={b.x + 5 + col * 13}
                y={680 - b.h + 8 + row * 24}
                width="5"
                height="7"
                fill={(row + col) % 3 === 0 ? '#5eead4' : '#38bdf8'}
                fillOpacity={(row + col) % 4 === 0 ? 0.85 : 0.3}
              />
            ))
          )}
        </g>
      ))}

      {/* Circular network icon badges floating over the city (tower / building / pins / bar-chart) */}
      <g stroke="#7dd3fc" strokeWidth="2" fill="#0a1930" fillOpacity="0.6">
        <circle cx="990" cy="470" r="34" />
        <circle cx="1230" cy="420" r="34" />
        <circle cx="1090" cy="500" r="17" />
        <circle cx="1290" cy="500" r="17" />
        <circle cx="1500" cy="590" r="30" />
      </g>
      <g stroke="#bff0ff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* small tower glyph */}
        <path d="M980 484 L985 460 L980 460 L990 448 L1000 460 L995 460 L1000 484" />
        <line x1="978" y1="466" x2="1002" y2="466" />
        {/* building glyph */}
        <rect x="1216" y="410" width="12" height="24" />
        <rect x="1230" y="402" width="12" height="32" />
        {/* pins */}
        <path d="M1090 492 a7 7 0 1 0 0.1 0 Z M1090 492 L1090 510" />
        <path d="M1290 492 a7 7 0 1 0 0.1 0 Z M1290 492 L1290 510" />
        {/* bar chart glyph */}
        <line x1="1488" y1="600" x2="1488" y2="580" />
        <line x1="1500" y1="600" x2="1500" y2="572" />
        <line x1="1512" y1="600" x2="1512" y2="588" />
      </g>
      <g stroke="#5eb8ff" strokeOpacity="0.5" strokeWidth="1.2">
        <line x1="1024" y1="470" x2="1073" y2="497" />
        <line x1="1264" y1="425" x2="1273" y2="483" />
        <line x1="1107" y1="510" x2="1200" y2="560" />
        <line x1="1307" y1="510" x2="1470" y2="580" />
      </g>

      {/* Grid floor */}
      <rect x="0" y="700" width="1600" height="200" fill="url(#floor)" />
      <g stroke="#1c3a5e" strokeOpacity="0.5" strokeWidth="1">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 120 - 40} y1="700" x2={i * 120 - 200} y2="900" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={700 + i * 33} x2="1600" y2={700 + i * 33} />
        ))}
      </g>

      {/* Glowing light-trail road sweeping from the substation across the floor */}
      <g fill="none" strokeLinecap="round">
        <path d="M-40 760 Q 220 700 420 730 T 900 760" stroke="#22d3ee" strokeWidth="5" opacity="0.8" />
        <path d="M-40 780 Q 220 730 420 758 T 900 790" stroke="#22d3ee" strokeWidth="3" opacity="0.55" />
        <path d="M-40 800 Q 220 760 420 788 T 900 820" stroke="#4ade80" strokeWidth="3" opacity="0.5" />
        <path d="M-40 820 Q 220 790 420 812 T 900 845" stroke="#4ade80" strokeWidth="2" opacity="0.35" />
      </g>
    </svg>
  );
}
