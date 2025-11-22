import * as fs from "fs";
import * as path from "path";
import { Worker } from "worker_threads";

const dirPath = process.argv[2];

if (!dirPath) {
    console.error("You have to provide directory path");
    process.exit(1);
}

const logFile = path.resolve("logs.txt");

function log(message: string) {
    fs.appendFileSync(logFile, `[${new Date().toISOString()}] ${message}\n`);
}

function getTxtFiles(dir: string): string[] {
    const all = fs.readdirSync(dir);
    return all
        .filter((f) => f.endsWith(".txt"))
        .map((f) => path.join(dir, f));
}

function runWorker(filePath: string) {
    return new Promise<void>((resolve) => {
        const worker = new Worker("./worker.ts", {
            workerData: { filePath },
        });

        worker.on("message", (msg) => {
            if (msg.status === "done") {
                log(`Zip finished: ${msg.file}`);
            }
            if (msg.status === "error") {
                log(`There is an error on zipping ${msg.file}: ${msg.error}`);
            }
        });

        worker.on("error", (err) => {
            log(`Worker error: ${err.message}`);
            resolve();
        });

        worker.on("exit", () => resolve());
    });
}

async function main() {
    const files = getTxtFiles(dirPath);

    if (files.length === 0) {
        console.log("There are no .txt files in directory.");
        return;
    }

    log(`Run handling ${files.length} files`);

    const workers = files.map((file) => runWorker(file));
    await Promise.all(workers);

    console.log("Ready");
    log("Ready");
}

main();
