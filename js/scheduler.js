
import { runFCFS } from "./algorithms/fcfs.js";
import { runSJF } from "./algorithms/sjf.js";
import { runSRTF } from "./algorithms/srtf.js";
import { runPriority } from "./algorithms/priority.js";
import { runAging } from "./algorithms/aging.js";
import { runRoundRobin } from "./algorithms/roundRobin.js";
import { runHRRN } from "./algorithms/hrrn.js";

export function runScheduler(algorithm, processes, options = {}) {
    switch (algorithm) {
        case "fcfs":
            return runFCFS(processes);

        case "sjf":
            return runSJF(processes);

        case "srtf":
            return runSRTF(processes);

        case "priority":
            return runPriority(processes, options);

        case "aging":
            return runAging(processes, options);

        case "rr":
            return runRoundRobin(processes, options.quantum);

        case "hrrn":
            return runHRRN(processes);

        default:
            throw new Error(`Unknown scheduling algorithm: ${algorithm}`);
    }
}
