
import React from 'react';

import { Dancer as DancerType, Facing } from '@/lib/types';

type DancerProps = {
  x: number; // grid x
  y: number; // grid y
  dancer: DancerType;
  color?: string;
};

const GRID_UNIT = 44;
const OFFSET = 41;

export const Dancer: React.FC<DancerProps> = ({ x, y, dancer, color = 'lightskyblue' }) => {
  const cx = OFFSET + x * GRID_UNIT;
  const cy = OFFSET + y * GRID_UNIT;
  const { gender, facing, id } = dancer;

  // Render "nose" based on facing
  const nosePos = {
    N: { dx: 0, dy: -9 },
    S: { dx: 0, dy: 9 },
    E: { dx: 9, dy: 0 },
    W: { dx: -9, dy: 0 },
  }[facing];

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {gender === 'Boy' ? (
        <rect x={-9} y={-9} width={18} height={18} fill={color} stroke="black" />
      ) : (
        <circle r={9} fill={color} stroke="black" />
      )}
      {/* The Nose */}
      <circle cx={nosePos.dx} cy={nosePos.dy} r={3} fill="black" />
      {/* Label - showing ID+1 for standard dancer numbers 1-8 */}
      <text
        dy=".3em"
        textAnchor="middle"
        fontSize="12"
        fill="black"
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {id + 1}
      </text>
    </g>
  );
};
