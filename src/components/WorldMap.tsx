import React from 'react';

interface WorldMapProps {
  children?: React.ReactNode;
}

const WorldMap: React.FC<WorldMapProps> = ({ children }) => {
  return (
    <div className="relative w-full h-full bg-slate-900 rounded-lg overflow-hidden">
      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full"
        style={{ background: 'radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)' }}
      >
        {/* Grid overlay */}
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#334155" strokeWidth="0.5" opacity="0.3"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Simplified world map continents */}
        <g fill="#374151" stroke="#4b5563" strokeWidth="1">
          {/* North America */}
          <path d="M 150 120 L 250 100 L 280 140 L 270 180 L 200 200 L 160 160 Z" />
          
          {/* South America */}
          <path d="M 220 260 L 250 240 L 270 280 L 260 350 L 240 360 L 220 320 Z" />
          
          {/* Europe */}
          <path d="M 450 120 L 500 110 L 520 140 L 480 160 L 440 150 Z" />
          
          {/* Africa */}
          <path d="M 480 180 L 520 170 L 530 240 L 510 300 L 480 280 L 470 220 Z" />
          
          {/* Asia */}
          <path d="M 550 100 L 700 90 L 750 130 L 720 180 L 650 200 L 580 160 Z" />
          
          {/* Australia */}
          <path d="M 720 320 L 780 310 L 790 340 L 750 350 Z" />
        </g>
        
        {/* Major cities as glowing dots */}
        <g>
          <circle cx="200" cy="150" r="3" fill="#06b6d4" className="animate-pulse" />
          <circle cx="450" cy="130" r="3" fill="#06b6d4" className="animate-pulse" />
          <circle cx="650" cy="140" r="3" fill="#06b6d4" className="animate-pulse" />
          <circle cx="240" cy="300" r="3" fill="#06b6d4" className="animate-pulse" />
          <circle cx="500" cy="220" r="3" fill="#06b6d4" className="animate-pulse" />
          <circle cx="750" cy="330" r="3" fill="#06b6d4" className="animate-pulse" />
        </g>
        
        {children}
      </svg>
    </div>
  );
};

export default WorldMap;