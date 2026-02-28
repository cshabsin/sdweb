
import React from 'react';
import { Setup, Dancer as DancerType } from '@/lib/types';
import { Dancer } from './Dancer';

type FormationProps = {
  setup: Setup;
  // Temporary mapping for dancers to grid coordinates
  // In a full implementation, this will be calculated from setup.kind
  positions: { id: number, x: number, y: number }[];
};

export const Formation: React.FC<FormationProps> = ({ setup, positions }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white inline-block shadow-sm">
      <svg width={400} height={400} viewBox="0 0 400 400">
        {/* Optional: Render a grid/background */}
        <g stroke="#f0f0f0" strokeWidth="1">
          {[...Array(9)].map((_, i) => (
            <React.Fragment key={i}>
              <line x1={41 + i * 44} y1={0} x2={41 + i * 44} y2={400} />
              <line x1={0} y1={41 + i * 44} x2={400} y2={41 + i * 44} />
            </React.Fragment>
          ))}
        </g>
        
        {positions.map((pos) => {
          const dancer = setup.people.find(p => p.id === pos.id);
          if (!dancer) return null;
          return (
            <Dancer 
              key={dancer.id} 
              x={pos.x} 
              y={pos.y} 
              dancer={dancer} 
              color={getDancerColor(dancer.id)}
            />
          );
        })}
      </svg>
      <div className="mt-2 text-center font-mono text-sm text-gray-500">
        Formation: {setup.kind}
      </div>
    </div>
  );
};

// Colors from c4_book_rendering.md
function getDancerColor(id: number): string {
  const colors = [
    'lightskyblue', // Dancer 1
    'orange',       // Dancer 2
    'lightgreen',   // Dancer 3
    'lightcoral',   // Dancer 4
    'yellow',       // Dancer 5
    'mediumpurple', // Dancer 6
    '#ff99cc',      // Dancer 7 (Custom)
    '#99ffcc',      // Dancer 8 (Custom)
  ];
  return colors[id % colors.length];
}
