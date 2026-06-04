const fs = require('fs');

const code = fs.readFileSync('src/lib/tools-data.ts', 'utf8');
const iconSet = new Set();
const matches = [...code.matchAll(/icon:\s*"([^"]+)"/g)];
for (const match of matches) {
  iconSet.add(match[1]);
}

// Add categories icons
const catMatches = [...code.matchAll(/icon:\s*"([^"]+)",/g)];
for (const match of catMatches) {
  iconSet.add(match[1]);
}

// Ensure basic icons we might use are there
const arr = Array.from(iconSet).sort();

const fileContent = `import {
  ${arr.join(',\n  ')}
} from "lucide-react";

export const iconMap: Record<string, React.ElementType> = {
  ${arr.map(i => `${i}`).join(',\n  ')}
};
`;

fs.writeFileSync('src/lib/icon-map.ts', fileContent);
console.log("Created icon-map.ts with icons:", arr.length);
