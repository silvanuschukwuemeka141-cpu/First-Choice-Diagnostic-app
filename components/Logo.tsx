
import React from 'react';

const Logo: React.FC<{ className?: string, dark?: boolean }> = ({ className = "w-10 h-10", dark = false }) => {
  // Brand Colors from the provided image
  const navy = "#1a2a4e"; // Deep navy background
  const cyan = "#76e1ff"; // Bright cyan/light blue accents
  const white = "#ffffff";

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 120 140" className="w-full h-full drop-shadow-md overflow-visible" xmlns="http://www.w3.org/2000/svg">
        {/* Shield Outer Glow/Border */}
        <path 
          d="M60 5 L115 25 L115 75 C115 100 90 125 60 135 C30 125 5 100 5 75 L5 25 L60 5 Z" 
          fill={white} 
        />
        
        {/* Inner Shield Body */}
        <path 
          d="M60 10 L110 28 L110 75 C110 97 88 118 60 130 C32 118 10 97 10 75 L10 28 L60 10 Z" 
          fill={navy} 
        />

        {/* Top-Side Accents (Cyan stripes on shield edges as per image) */}
        <path d="M10 32 L18 30 L18 60 L10 65 Z" fill={cyan} opacity="0.8" />
        <path d="M110 32 L102 30 L102 60 L110 65 Z" fill={cyan} opacity="0.8" />

        {/* Text Path for Curved Text */}
        <defs>
          <path id="curvePath" d="M25 48 Q60 30 95 48" />
        </defs>
        
        {/* FIRST CHOICE Text */}
        <text className="font-bold tracking-wider" fontSize="10.5" fill={white}>
          <textPath href="#curvePath" startOffset="50%" textAnchor="middle">
            FIRST CHOICE
          </textPath>
        </text>

        {/* Heartbeat/ECG Central Element */}
        <g transform="translate(60, 75)">
          {/* Concentric Circles */}
          <circle r="22" fill="none" stroke={cyan} strokeWidth="1.5" opacity="0.5" />
          <circle r="18" fill="none" stroke={cyan} strokeWidth="1.2" />
          
          {/* ECG Line Background Stroke (Horizontal) */}
          <line x1="-28" y1="0" x2="28" y2="0" stroke={white} strokeWidth="1.2" opacity="0.4" />
          
          {/* Heartbeat Line (White) */}
          <path 
            d="M-18 0 L-10 0 L-7 -12 L-1 15 L5 -10 L8 0 L18 0" 
            fill="none" 
            stroke={white} 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
        </g>

        {/* Bottom Decorative Elements */}
        {/* Stars */}
        <path d="M43 103 L44.5 105.5 L47 106 L45 107.5 L45.5 110 L43 108.5 L40.5 110 L41 107.5 L39 106 L41.5 105.5 Z" fill={white} />
        <path d="M77 103 L78.5 105.5 L81 106 L79 107.5 L79.5 110 L77 108.5 L74.5 110 L75 107.5 L73 106 L75.5 105.5 Z" fill={white} />

        {/* Cyan Heart at bottom */}
        <path 
          d="M60 122 C60 122 53 116 53 112 C53 110 55 108 57 108 C58.5 108 59.5 108.5 60 109.5 C60.5 108.5 61.5 108 63 108 C65 108 67 110 67 112 C67 116 60 122 60 122 Z" 
          fill={cyan} 
        />
      </svg>
    </div>
  );
};

export default Logo;
