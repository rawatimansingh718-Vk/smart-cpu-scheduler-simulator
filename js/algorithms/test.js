import { runFCFS } from "./fcfs.js";
import { runSJF } from "./sjf.js";

const processes = [
    { id: "P1", arrival: 0, burst: 5, priority: 2 },
    { id: "P2", arrival: 1, burst: 3, priority: 1 },
    { id: "P3", arrival: 2, burst: 8, priority: 3 }
];

console.log("FCFS:");
console.table(runFCFS(processes));

console.log("SJF:");
console.table(runSJF(processes));