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
        currentCall.definitions.push({ type: 'setup', content: line });
      } else if (line.startsWith('array')) {
        currentCall.definitions.push({ type: 'array', content: line });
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
