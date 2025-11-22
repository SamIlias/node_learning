import * as path from 'path'
import * as fs from 'fs'

const inputPath = process.argv[2];

if (!inputPath) {
    console.error('Input path must be provided');
    process.exit(1);
}

if (!fs.existsSync(inputPath)) {
    console.error('The file is not found');
}

const absolute = path.resolve(inputPath);
const dir = path.dirname(absolute);
const ext = path.extname(absolute);
const baseName = path.basename(absolute);
const name = path.basename(absolute, ext);

console.log(`Absolute path: ${absolute}`);
console.log(`File name: ${baseName}`);
console.log(`Extension: ${ext}`);
console.log(`Directory: ${dir}`);
console.log(`File name without ext: ${name}`);
