
import fs from 'fs';
import path from 'path';

const sourcePath = path.join(__dirname, '../../sd_source/sdtables.cpp');
const outputPath = path.join(__dirname, '../src/lib/formations.json');

type FormationDef = {
  name: string;
  xca: number[];
  yca: number[];
};

function extract() {
  const content = fs.readFileSync(sourcePath, 'utf8');
  const lines = content.split(/\r?\n/);

  // 1. Extract all coordrec "things"
  const things: Record<string, FormationDef> = {};
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('static const coordrec')) {
      const nameMatch = line.match(/static const coordrec (\w+)/);
      if (!nameMatch) continue;
      const name = nameMatch[1];
      
      let xca: number[] = [];
      let yca: number[] = [];
      let searchIdx = i;
      let foundX = false;
      let foundY = false;
      
      while (searchIdx < i + 10) {
        const nextLine = lines[searchIdx];
        if (!foundX && nextLine.includes('{')) {
          const match = nextLine.match(/\{([^}]+)\}/);
          if (match) {
            xca = match[1].split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
            foundX = true;
            searchIdx++;
            continue;
          }
        }
        if (foundX && !foundY && nextLine.includes('{')) {
          const match = nextLine.match(/\{([^}]+)\}/);
          if (match) {
            yca = match[1].split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
            foundY = true;
            break;
          }
        }
        searchIdx++;
      }
      if (foundX && foundY) things[name] = { name, xca, yca };
    }
  }

  // 2. Parse setup_attrs table to map enum names to things
  // Example: {3, // sdmd
  //           &thingdmd,
  const formations: Record<string, FormationDef> = {};
  
  // Find start of table
  const tableStart = lines.findIndex(l => l.includes('const setup_attr setup_attrs[] = {'));
  if (tableStart !== -1) {
    for (let i = tableStart + 1; i < lines.length; i++) {
      const line = lines[i];
      if (line.includes('// s')) {
        const enumMatch = line.match(/\/\/ (s\w+)/);
        if (enumMatch) {
          const enumName = enumMatch[1];
          // Look at next line for &thing...
          const nextLine = lines[i+1];
          const thingMatch = nextLine.match(/&(\w+)/);
          if (thingMatch) {
            const thingName = thingMatch[1];
            if (things[thingName]) {
              formations[enumName] = things[thingName];
            }
          }
        }
      }
      if (line.trim() === '};') break;
    }
  }

  // Add specific mappings for cases where the enum name in the comment doesn't match perfectly
  // or is abbreviated. For now, the comment-based extraction should get most.

  fs.writeFileSync(outputPath, JSON.stringify(formations, null, 2));
  console.log(`Mapped ${Object.keys(formations).length} formations to coordinates.`);
}

extract();
