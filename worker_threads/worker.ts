import {parentPort, workerData} from "node:worker_threads";

const {n} = workerData;

function factorialWithProgress(n: number): bigint {
    let result = 1n;

    for (let i = 1; i <= n; i++) {
        result *= BigInt(i);

        const progress = Math.floor((i / n) * 100);
        parentPort.postMessage({type: 'progress', value: progress});
    }

    return result;
}

const result = factorialWithProgress(n);
parentPort.postMessage({type: 'result', value: result.toString()});
