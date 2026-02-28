import React from 'react';
import { Setup, SetupKindNames } from '@/lib/types';
import { Dancer } from './Dancer';
import { getDancerCoordinates } from '@/lib/formations';

type FormationProps = {
  setup: Setup;
};

export const Formation: React.FC<FormationProps> = ({ setup }) => {
  const kindName = SetupKindNames[setup.kind];
  
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white inline-block shadow-sm">
      <svg width={400} height={400} viewBox="0 0 400 400">
        {/* Render a grid */}
        <g stroke="#f0f0f0" strokeWidth="1">
          {[...Array(9)].map((_, i) => (
            <React.Fragment key={i}>
              <line x1={41 + i * 44} y1={0} x2={41 + i * 44} y2={400} />
              <line x1={0} y1={41 + i * 44} x2={400} y2={41 + i * 44} />
            </React.Fragment>
          ))}
        </g>
        
        {setup.people.map((dancer, index) => {
          const coords = getDancerCoordinates(kindName, index);
          if (!coords) {
            // Fallback: stack them in the corner if we don't know the formation coordinates
            return (
              <Dancer 
                key={dancer.id} 
                x={0} 
                y={index * 0.5} 
                dancer={dancer} 
                color={getDancerColor(dancer.id)}
              />
            );
          }
          
          return (
            <Dancer 
              key={dancer.id} 
              x={coords.x} 
              y={coords.y} 
              dancer={dancer} 
              color={getDancerColor(dancer.id)}
            />
          );
        })}
      </svg>
      <div className="mt-2 text-center font-mono text-sm text-gray-500">
        Formation: {kindName} ({setup.kind})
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
    '#ff99cc',      // Dancer 7
    '#99ffcc',      // Dancer 8
  ];
  return colors[id % colors.length];
}
