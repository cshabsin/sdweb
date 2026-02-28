import fs from 'fs';
import path from 'path';

// Simplified parser for sd_calls.txt
const sourcePath = path.join(__dirname, '../../sd_source/sd_calls.txt');
const outputPath = path.join(__dirname, '../src/lib/calls.json');

type CallDef = {
  name: string;
  level: string;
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
      currentCall = {
        name: callMatch[1],
        level: callMatch[2],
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
