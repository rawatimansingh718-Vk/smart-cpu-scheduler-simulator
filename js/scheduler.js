import { runFCFS } from "./algorithms/fcfs.js";
import { runSJF } from "./algorithms/sjf.js";
import { runSRTF } from "./algorithms/srtf.js";
import { runPriority } from "./algorithms/priority.js";
import { runAging } from "./algorithms/aging.js";
import { runRoundRobin } from "./algorithms/roundRobin.js";
import { runHRRN } from "./algorithms/hrrn.js";

export function runScheduler(algorithm, processes, options) {
    if (!options) {
        options = {};
    }

    if (algorithm === "fcfs") {
        return runFCFS(processes);
    }

    if (algorithm === "sjf") {
        return runSJF(processes);
    }

    if (algorithm === "srtf") {
        return runSRTF(processes);
    }

    if (algorithm === "priority") {
        return runPriority(processes, options);
    }

    if (algorithm === "aging") {
        return runAging(processes, options);
    }

    if (algorithm === "rr") {
        return runRoundRobin(processes, options.quantum);
    }

    if (algorithm === "hrrn") {
        return runHRRN(processes);
    }

    throw new Error("Unknown scheduling algorithm: " + algorithm);
}
