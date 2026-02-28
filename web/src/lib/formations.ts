
import formationsData from './formations.json';

type FormationDef = {
  name: string;
  xca: number[];
  yca: number[];
};

const formations: Record<string, FormationDef> = formationsData;

/**
 * Returns the grid coordinates for a dancer at a specific index in a formation.
 * 
 * Note: The coordinates in the JSON are in "half-dancer" units from the legacy C++ code.
 * (e.g., -2 means -1 dancer width from the center).
 * We convert these to our 44px grid units.
 */
export function getDancerCoordinates(kindName: string, index: number): { x: number, y: number } | null {
  const formation = formations[kindName];
  if (!formation) return null;

  const xRaw = formation.xca[index];
  const yRaw = formation.yca[index];

  if (xRaw === undefined || yRaw === undefined) return null;

  // Convert legacy half-units (2 = 1 dancer) to grid units (1 = 1 dancer)
  // And center it on our grid (where 4,4 is roughly the center of an 8x8)
  return {
    x: 4 + (xRaw / 2),
    y: 4 - (yRaw / 2) // Legacy Y is usually up-positive, SVG is down-positive
  };
}
