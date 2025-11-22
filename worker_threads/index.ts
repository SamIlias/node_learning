import {Worker} from 'worker_threads'

const input = process.argv[2];

if (!input) {
    console.error('input argument is required');
    process.exit(1);
}

const n = Number(input);

if (isNaN(n) || n < 0) {
    console.error('input has to be a positive number');
    process.exit(1);
}

const worker = new Worker('./worker.ts', {workerData: {n}});

worker.on('message', (message) => {
    if (message.type === 'progress') {
        console.log(`Current progress: ${message.value}%`);
    }
})

worker.on('message', (message) => {
    if (message.type === 'result') {
        console.log(`Factorial ${n} is ${message.value}`);
    }
})

worker.on('error', (err) => {
    console.error(err.message)
})

worker.on('exit', (code) => {
    if (code !== 0) {
        console.error(`The worker exited with code ${code}`);
    }
})

