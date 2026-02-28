
import { Facing, RollDirection } from './types';

export type ActionInstruction = {
  raw: string;
  endSlot: number;
  endFacing: Facing;
  roll: RollDirection;
  turns: ('CW' | 'CCW')[];
  isIllegal: boolean;
};

/**
 * Parses a legacy SD action token like "CR3S", "AL0W", "ZM3N", or "0".
 * 
 * Token Format: [Turns][Roll][Slot][Facing]
 * - Turns: Combination of 'C' (Clockwise) and 'A' (Anti-clockwise). 
 *          Each letter usually represents one quadrant, except the last one 
 *          which indicates the direction of the final adjustment.
 * - Roll: 'R' (Right), 'L' (Left), 'M' (Middle/None), 'Z' (No info).
 * - Slot: Digit 0-9 (usually 0-7) indicating the index in the result setup.
 * - Facing: 'N', 'S', 'E', 'W' relative to the formation diagram.
 */
export function parseActionToken(token: string): ActionInstruction {
  if (token === '0') {
    return {
      raw: token,
      endSlot: -1,
      endFacing: 'N',
      roll: 'None',
      turns: [],
      isIllegal: true
    };
  }

  const result: ActionInstruction = {
    raw: token,
    endSlot: 0,
    endFacing: 'N',
    roll: 'None',
    turns: [],
    isIllegal: false
  };

  // Use regex to break down the parts
  // (Turns: [CA]*) (Roll: [RLMZ]?) (Slot: \d+) (Facing: [NSEW])
  const match = token.match(/^([CA]*)([RLMZ]?)(\d+)([NSEW])$/);
  
  if (!match) {
    // If it doesn't match the standard format, it might be a malformed or special case
    // We'll mark it as illegal for now
    return { ...result, isIllegal: true };
  }

  const [, turnsStr, rollChar, slotStr, facingChar] = match;

  // 1. Turns
  if (turnsStr) {
    for (const char of turnsStr) {
      result.turns.push(char === 'C' ? 'CW' : 'CCW');
    }
  }

  // 2. Roll
  switch (rollChar) {
    case 'R': result.roll = 'Right'; break;
    case 'L': result.roll = 'Left'; break;
    case 'M': result.roll = 'Middle'; break;
    case 'Z':
    default:
      result.roll = 'None'; 
      break;
  }

  // 3. Slot
  result.endSlot = parseInt(slotStr, 10);

  // 4. Facing
  result.endFacing = facingChar as Facing;

  return result;
}
