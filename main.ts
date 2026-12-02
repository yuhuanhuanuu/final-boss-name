const fs = require('node:fs');
const path = require('node:path');

const name = 'The Last Sovereign';
const outputPath = process.env.OUTPUT_PATH || '/output/entry.txt';

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, name);
console.log(name);
