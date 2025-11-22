import {parentPort, workerData} from "node:worker_threads";
import * as fs from 'fs'
import * as zlib from 'zlib'

const {filePath}: { filePath: string } = workerData;

function compress(file: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const read = fs.createReadStream(file);
        const zip = zlib.createGzip();
        const write = fs.createWriteStream(`${file}.gz`);

        read
            .pipe(zip)
            .pipe(write)
            .on('finish', () => resolve())
            .on('error', reject);
    })
}

try{
    await compress(filePath);
    parentPort.postMessage({status: 'done', file: filePath});
} catch(err) {
    parentPort.postMessage({status: 'error', file: filePath, error: err});
}
