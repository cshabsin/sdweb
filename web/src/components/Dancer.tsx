
import React from 'react';

type DancerProps = {
  x: number; // grid x
  y: number; // grid y
  isBoy: boolean;
  label: string;
  facing: 'N' | 'S' | 'E' | 'W';
  color?: string;
};

const GRID_UNIT = 44;
const OFFSET = 41;

export const Dancer: React.FC<DancerProps> = ({ x, y, isBoy, label, facing, color = 'lightskyblue' }) => {
  const cx = OFFSET + x * GRID_UNIT;
  const cy = OFFSET + y * GRID_UNIT;

  // Render "nose" based on facing
  const nosePos = {
    N: { dx: 0, dy: -9 },
    S: { dx: 0, dy: 9 },
    E: { dx: 9, dy: 0 },
    W: { dx: -9, dy: 0 },
  }[facing];

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {isBoy ? (
        <rect x={-9} y={-9} width={18} height={18} fill={color} stroke="black" />
      ) : (
        <circle r={9} fill={color} stroke="black" />
      )}
      {/* The Nose */}
      <circle cx={nosePos.dx} cy={nosePos.dy} r={3} fill="black" />
      {/* Label */}
      <text
        dy=".3em"
        textAnchor="middle"
        fontSize="12"
        fill="black"
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {label}
      </text>
    </g>
  );
};
