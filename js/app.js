import { getProcesses, setProcesses } from "./processes.js";
import { renderGanttChart } from "./gantt.js";
import { displayMetrics } from "./displayMetrics.js";
import { calculateMetrics } from "./metrics.js";
import { compareAllAlgorithms, displayComparison } from "./comparison.js";

import { runFCFS } from "./algorithms/fcfs.js";
import { runSJF } from "./algorithms/sjf.js";
import { runSRTF } from "./algorithms/srtf.js";
import { runPriority } from "./algorithms/priority.js";
import { runAging } from "./algorithms/aging.js";
import { runRoundRobin } from "./algorithms/roundRobin.js";
import { runHRRN } from "./algorithms/hrrn.js";

let selectedAlgorithm = "fcfs";

const algorithmButtons = document.querySelectorAll(".algorithm-card");
const quantumField = document.getElementById("quantumField");
const runButton = document.getElementById("runBtn");
const message = document.getElementById("simulationMessage");

algorithmButtons.forEach(button => {
    button.addEventListener("click", () => {
        algorithmButtons.forEach(item =>
            item.classList.remove("selected")
        );

        button.classList.add("selected");
        selectedAlgorithm = button.dataset.algorithm;

        quantumField.classList.toggle(
            "visible",
            selectedAlgorithm === "rr"
        );

        message.textContent =
            `${button.querySelector("strong").textContent} selected.`;
    });
});

runButton.addEventListener("click", () => {
    const processes = getProcesses();

    if (processes.length === 0) {
        alert("Please add processes before running simulation.");
        return;
    }

    try {
        let segments;

        if (selectedAlgorithm === "fcfs") {
            segments = runFCFS(processes);
        } else if (selectedAlgorithm === "sjf") {
            segments = runSJF(processes);
        } else if (selectedAlgorithm === "srtf") {
            segments = runSRTF(processes);
        } else if (selectedAlgorithm === "priority") {
            segments = runPriority(processes);
        } else if (selectedAlgorithm === "aging") {
            segments = runAging(processes);
        } else if (selectedAlgorithm === "rr") {
            const quantum = Number(document.getElementById("quantum").value);
            segments = runRoundRobin(processes, quantum);
        } else if (selectedAlgorithm === "hrrn") {
            segments = runHRRN(processes);
        } else {
            message.textContent =
                "This algorithm is not connected yet. All seven scheduling algorithms are available.";
            return;
        }

        const metrics = calculateMetrics(processes, segments);

        renderGanttChart(segments);
        displayMetrics(metrics);

        message.textContent =
            `${selectedAlgorithm.toUpperCase()} simulation completed successfully.`;
    } catch (error) {
        console.error(error);
        message.textContent = `Simulation error: ${error.message}`;
    }
});


const compareButton = document.getElementById("compareBtn");
const comparisonResults = document.getElementById("comparisonResults");

compareButton.addEventListener("click", () => {
    const processes = getProcesses();

    if (processes.length === 0) {
        message.textContent = "Please add processes before comparing algorithms.";
        return;
    }

    try {
        const quantum = Number(document.getElementById("quantum").value);

        const results = compareAllAlgorithms(processes, quantum);

        displayComparison(results, comparisonResults);

        message.textContent =
            "All seven scheduling algorithms compared successfully.";
    } catch (error) {
        console.error(error);
        message.textContent = `Comparison error: ${error.message}`;
    }
});

console.log("SchedulerLab initialized. All seven scheduling algorithms connected.");

// AGING STARVATION DEMONSTRATION
const agingDemoButton = document.getElementById("agingDemoBtn");

agingDemoButton.addEventListener("click", () => {
    const demoProcesses = [
        { id: "P1", arrival: 0, burst: 2, priority: 5 },
        { id: "P2", arrival: 0, burst: 2, priority: 1 },
        { id: "P3", arrival: 2, burst: 2, priority: 1 },
        { id: "P4", arrival: 4, burst: 2, priority: 1 },
        { id: "P5", arrival: 6, burst: 2, priority: 1 },
        { id: "P6", arrival: 8, burst: 2, priority: 1 }
    ];

    // Update the visible process table
    setProcesses(demoProcesses);

    // Select Aging in the algorithm controls
    selectedAlgorithm = "aging";

    algorithmButtons.forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.algorithm === "aging"
        );
    });

    quantumField.classList.remove("visible");

    // Run Aging and update the Gantt chart and metrics
    const segments = runAging(demoProcesses);
    const metrics = calculateMetrics(demoProcesses, segments);

    renderGanttChart(segments);
    displayMetrics(metrics);

    // Compare all seven algorithms using the same workload
    const results = compareAllAlgorithms(demoProcesses, 2);
    displayComparison(results, comparisonResults);

    message.textContent =
        "Aging demonstration completed. All sections now show the six-process workload.";
});
