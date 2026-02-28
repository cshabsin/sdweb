import fs from 'fs';
import path from 'path';

// Simplified parser for sd_calls.txt
const sourcePath = path.join(__dirname, '../../sd_source/sd_calls.txt');
const outputPath = path.join(__dirname, '../src/lib/calls.json');

// Duplicate enums for script usage (Node.js doesn't easily import from src/lib/types.ts)
enum DanceLevel {
  XYZ = 0, Mainstream = 1, Plus = 2, PQR = 3, A1 = 4, A2 = 5, C1 = 6, C2 = 7,
  C3A = 8, C3 = 9, C3X = 10, C4A = 11, C4 = 12, C4X = 13, DontShow = 14
}

const levelMap: Record<string, number> = {
  "xyz": DanceLevel.XYZ,
  "mainstream": DanceLevel.Mainstream,
  "plus": DanceLevel.Plus,
  "pqr": DanceLevel.PQR,
  "a1": DanceLevel.A1,
  "a2": DanceLevel.A2,
  "c1": DanceLevel.C1,
  "c2": DanceLevel.C2,
  "c3a": DanceLevel.C3A,
  "c3": DanceLevel.C3,
  "c3x": DanceLevel.C3X,
  "c4a": DanceLevel.C4A,
  "c4": DanceLevel.C4,
  "c4x": DanceLevel.C4X,
  "dontshow": DanceLevel.DontShow
};

type CallDef = {
  name: string;
  level: number;
  tags: string[];
  definitions: any[];
};

type ActionInstruction = {
  raw: string;
  endSlot: number;
  endFacing: string;
  roll: string;
  turns: string[];
  isIllegal: boolean;
};

function parseActionToken(token: string): ActionInstruction {
  if (token === '0') {
    return { raw: token, endSlot: -1, endFacing: 'N', roll: 'None', turns: [], isIllegal: true };
  }
  const match = token.match(/^([CA]*)([RLMZ]?)(\d+)([NSEW])$/);
  if (!match) return { raw: token, endSlot: -1, endFacing: 'N', roll: 'None', turns: [], isIllegal: true };
  const [, turnsStr, rollChar, slotStr, facingChar] = match;
  const turns = [...turnsStr].map(c => c === 'C' ? 'CW' : 'CCW');
  let roll = 'None';
  if (rollChar === 'R') roll = 'Right';
  else if (rollChar === 'L') roll = 'Left';
  else if (rollChar === 'M') roll = 'Middle';
  return {
    raw: token,
    endSlot: parseInt(slotStr, 10),
    endFacing: facingChar,
    roll,
    turns,
    isIllegal: false
  };
}

function parse() {
  const content = fs.readFileSync(sourcePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const calls: CallDef[] = [];

  let currentCall: CallDef | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('//') || line.startsWith('/*')) continue;

    const callMatch = line.match(/^call\s+"([^"]+)"\s+(\w+)(.*)/);
    if (callMatch) {
      if (currentCall) calls.push(currentCall);
      const levelStr = callMatch[2].toLowerCase();
      currentCall = {
        name: callMatch[1],
        level: levelMap[levelStr] ?? DanceLevel.C4X,
        tags: callMatch[3].trim().split(/\s+/).filter(t => t),
        definitions: []
      };
      continue;
    }

    if (currentCall) {
      if (line.startsWith('setup')) {
        // Parse setup line: setup <start> <end> [rotation]
        const parts = line.split(/\s+/);
        const startSetup = parts[1];
        const endSetup = parts[2];
        
        // Look ahead for array line
        let arrayLine = '';
        for (let j = i + 1; j < i + 5; j++) {
          if (lines[j]?.trim().startsWith('array')) {
            arrayLine = lines[j].trim();
            break;
          }
        }

        if (arrayLine) {
          const arrayMatch = arrayLine.match(/array\s+\[(.*)\]/);
          if (arrayMatch) {
            const tokens = arrayMatch[1].trim().split(/\s+/);
            const actions = tokens.map(parseActionToken);
            currentCall.definitions.push({
              type: 'array',
              startSetup,
              endSetup,
              actions
            });
          }
        }
      } else if (line.startsWith('seq')) {
        currentCall.definitions.push({ type: 'seq', content: line });
      }
    }
  }

  if (currentCall) calls.push(currentCall);

  fs.writeFileSync(outputPath, JSON.stringify(calls, null, 2));
  console.log(`Parsed ${calls.length} calls to ${outputPath}`);
}

parse();
