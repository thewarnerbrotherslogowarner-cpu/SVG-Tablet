
import React from 'react';

const ChromeIcon: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => {
  const r = size / 2;
  const innerR = r / 2;
  const strokeWidth = r / 4;
  const center = r;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx={center} cy={center} r={r} fill="#fff" />
      <circle cx={center} cy={center} r={r - strokeWidth / 2} stroke="#EA4335" strokeWidth={strokeWidth} strokeDasharray={`${Math.PI * (r - strokeWidth / 2) * 0.333} ${Math.PI * (r - strokeWidth / 2) * 0.667}`} transform={`rotate(120 ${center} ${center})`} />
      <circle cx={center} cy={center} r={r - strokeWidth / 2} stroke="#34A853" strokeWidth={strokeWidth} strokeDasharray={`${Math.PI * (r - strokeWidth / 2) * 0.333} ${Math.PI * (r - strokeWidth / 2) * 0.667}`} transform={`rotate(0 ${center} ${center})`} />
      <circle cx={center} cy={center} r={r - strokeWidth / 2} stroke="#FBBC05" strokeWidth={strokeWidth} strokeDasharray={`${Math.PI * (r - strokeWidth / 2) * 0.333} ${Math.PI * (r - strokeWidth / 2) * 0.667}`} transform={`rotate(240 ${center} ${center})`} />
      <circle cx={center} cy={center} r={innerR} fill="#4285F4" />
    </g>
  );
};


const CameraIcon: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => {
    return (
        <g transform={`translate(${x}, ${y})`}>
            <rect width={size} height={size} rx={size * 0.25} fill="url(#cameraIconGradient)" />
            <circle cx={size/2} cy={size/2} r={size*0.35} fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
            <circle cx={size/2} cy={size/2} r={size*0.2} fill="#333" />
            <circle cx={size*0.58} cy={size*0.42} r={size*0.05} fill="#fff" opacity="0.5" />
        </g>
    );
};

export const TabletSvg: React.FC = () => {
  return (
    <svg viewBox="0 0 500 800" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An SVG illustration of a black Samsung tablet computer.">
      <defs>
        <linearGradient id="wallpaperGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a2a43" />
          <stop offset="100%" stopColor="#0b3f68" />
        </linearGradient>
        <linearGradient id="swooshGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5edfff" stopOpacity="0.8"/>
            <stop offset="100%" stopColor="#0ca9e1" stopOpacity="0.5"/>
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="15" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        </filter>
        <linearGradient id="cameraIconGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2e8f0"/>
            <stop offset="100%" stopColor="#cbd5e1"/>
        </linearGradient>
      </defs>

      {/* Tablet Body */}
      <rect x="0" y="0" width="500" height="800" rx="40" fill="#1a1a1a" />
      <rect x="2" y="2" width="496" height="796" rx="38" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="2" />
      
      {/* Side Buttons */}
      <rect x="490" y="180" width="8" height="50" rx="4" fill="#111" />
      <rect x="490" y="250" width="8" height="90" rx="4" fill="#111" />

      {/* Screen Area */}
      <rect x="20" y="20" width="460" height="760" rx="30" fill="#0c0c0c" />
      <rect x="30" y="80" width="440" height="640" fill="url(#wallpaperGradient)" />

      {/* Wallpaper Design */}
      <g filter="url(#glow)">
        <path
          d="M -100 400 C 150 250, 300 550, 550 450 L 550 800 L -100 800 Z"
          fill="url(#swooshGradient)"
          transform="translate(0, -100)"
          opacity="0.5"
        />
        <path 
            d="M 250 450 C 350 420, 380 520, 480 500"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeOpacity="0.1"
        />
      </g>
      
      {/* Top Bezel Content */}
      <text x="50%" y="55" fontFamily="sans-serif" fontSize="18" fontWeight="bold" fill="#6b7280" textAnchor="middle" letterSpacing="1">
        SAMSUNG
      </text>
      <circle cx="205" cy="50" r="5" fill="#1f1f1f" />
      <circle cx="205" cy="50" r="3.5" fill="#2a2a2a" />

      {/* Screen Content */}
      <g id="screen-content" transform="translate(30, 80)">
        {/* Status Bar */}
        <g id="status-bar" fill="#e2e8f0">
            <text x="400" y="22" fontFamily="sans-serif" fontSize="12" textAnchor="end">100%</text>
            <rect x="405" y="10" width="22" height="12" rx="2" stroke="#e2e8f0" strokeWidth="1" fill="none"/>
            <rect x="407" y="12" width="18" height="8" rx="1" fill="#e2e8f0"/>
            <rect x="427" y="13" width="2" height="6" rx="1" fill="#e2e8f0"/>
        </g>

        {/* Clock */}
        <g id="clock" textAnchor="middle" fill="white" fontFamily="sans-serif">
          <text x="220" y="190" fontSize="80" fontWeight="200">12:45</text>
          <text x="220" y="225" fontSize="18" fontWeight="400" opacity="0.9">Fri, July 15</text>
        </g>

        {/* Dock Icons */}
        <g id="dock" transform="translate(0, 560)">
           <ChromeIcon x={50} y={0} size={44} />
           <CameraIcon x={346} y={0} size={44} />
        </g>
      </g>

      {/* Bottom Bezel Content */}
      <g id="bottom-bezel" fill="#4b5563">
        {/* Recents button */}
        <rect x="132" y="750" width="20" height="2" rx="1" transform="rotate(90 142 751)"/>
        <rect x="137" y="750" width="20" height="2" rx="1" transform="rotate(90 147 751)"/>

        {/* Home button */}
        <rect x="210" y="740" width="80" height="32" rx="8" stroke="#374151" strokeWidth="1.5" fill="none" />
        
        {/* Back button */}
        <path d="M 355 756 L 365 748 L 365 764 Z" />
      </g>

    </svg>
  );
};
