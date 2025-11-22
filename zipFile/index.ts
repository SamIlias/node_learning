import * as fs from 'fs';
import * as zlib from 'zlib';

const from  = './big.txt'
const to = './big.txt.gz'

function zipFile(from, to) {
    fs.createReadStream(from).pipe(zlib.createGzip()).pipe(fs.createWriteStream(to));
}

zipFile(from, to);
