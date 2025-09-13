import React, { useEffect, useState } from 'react';
import { Attack } from '../types/Attack';
import { createAttackArc, getAttackColor } from '../utils/animations';

interface AttackArcProps {
  attack: Attack;
  mapWidth: number;
  mapHeight: number;
  onAnimationComplete: () => void;
}

const AttackArc: React.FC<AttackArcProps> = ({ 
  attack, 
  mapWidth, 
  mapHeight, 
  onAnimationComplete 
}) => {
  const [isVisible, setIsVisible] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onAnimationComplete();
    }, 3000); // Animation duration

    return () => clearTimeout(timer);
  }, [onAnimationComplete]);

  if (!isVisible) return null;

  const pathData = createAttackArc(
    attack.origin.coordinates,
    attack.target.coordinates,
    mapWidth,
    mapHeight
  );
  
  const color = getAttackColor(attack.type);
  
  // Convert coordinates to SVG positions
  const originX = ((attack.origin.coordinates[0] + 180) / 360) * mapWidth;
  const originY = ((90 - attack.origin.coordinates[1]) / 180) * mapHeight;
  const targetX = ((attack.target.coordinates[0] + 180) / 360) * mapWidth;
  const targetY = ((90 - attack.target.coordinates[1]) / 180) * mapHeight;

  return (
    <g>
      {/* Attack path */}
      <path
        d={pathData}
        fill="none"
        stroke={color}
        strokeWidth="2"
        opacity="0.8"
        className="animate-pulse"
        style={{
          filter: `drop-shadow(0 0 4px ${color})`,
          strokeDasharray: '5,5',
          animation: 'dash 1s linear infinite'
        }}
      />
      
      {/* Origin pulse */}
      <circle
        cx={originX}
        cy={originY}
        r="4"
        fill={color}
        opacity="0.9"
        className="animate-ping"
      />
      
      {/* Target pulse */}
      <circle
        cx={targetX}
        cy={targetY}
        r="4"
        fill={color}
        opacity="0.9"
        className="animate-ping"
        style={{ animationDelay: '0.5s' }}
      />
      
      {/* Moving dot along path */}
      <circle r="3" fill={color}>
        <animateMotion dur="2s" repeatCount="1">
          <mpath href={`#path-${attack.id}`} />
        </animateMotion>
      </circle>
      
      {/* Hidden path for animation */}
      <path id={`path-${attack.id}`} d={pathData} fill="none" opacity="0" />
    </g>
  );
};

export default AttackArc;