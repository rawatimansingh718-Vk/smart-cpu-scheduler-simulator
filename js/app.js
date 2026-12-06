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

// Store the currently selected algorithm.
var selectedAlgorithm = "fcfs";

// Get the HTML elements.
var algorithmButtons = document.querySelectorAll(".algorithm-card");
var quantumField = document.getElementById("quantumField");
var runButton = document.getElementById("runBtn");
var message = document.getElementById("simulationMessage");
var compareButton = document.getElementById("compareBtn");
var comparisonResults = document.getElementById("comparisonResults");
var agingDemoButton = document.getElementById("agingDemoBtn");

// Select an algorithm when its button is clicked.
for (var i = 0; i < algorithmButtons.length; i++) {
    algorithmButtons[i].addEventListener("click", function () {
        for (var j = 0; j < algorithmButtons.length; j++) {
            algorithmButtons[j].classList.remove("selected");
        }

        this.classList.add("selected");
        selectedAlgorithm = this.dataset.algorithm;

        if (selectedAlgorithm === "rr") {
            quantumField.classList.add("visible");
        } else {
            quantumField.classList.remove("visible");
        }

        message.textContent =
            this.querySelector("strong").textContent + " selected.";
    });
}

// Run the selected scheduling algorithm.
runButton.addEventListener("click", function () {
    var processes = getProcesses();

    if (processes.length === 0) {
        alert("Please add processes before running simulation.");
        return;
    }

    try {
        var segments;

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
            var quantum = Number(document.getElementById("quantum").value);
            segments = runRoundRobin(processes, quantum);
        } else if (selectedAlgorithm === "hrrn") {
            segments = runHRRN(processes);
        } else {
            message.textContent =
                "This algorithm is not connected yet. All seven scheduling algorithms are available.";
            return;
        }

        var metrics = calculateMetrics(processes, segments);

        renderGanttChart(segments);
        displayMetrics(metrics);

        message.textContent =
            selectedAlgorithm.toUpperCase() +
            " simulation completed successfully.";

    } catch (error) {
        console.error(error);
        message.textContent = "Simulation error: " + error.message;
    }
});

// Compare all seven scheduling algorithms.
compareButton.addEventListener("click", function () {
    var processes = getProcesses();

    if (processes.length === 0) {
        message.textContent =
            "Please add processes before comparing algorithms.";
        return;
    }

    try {
        var quantum = Number(document.getElementById("quantum").value);

        var results = compareAllAlgorithms(processes, quantum);

        displayComparison(results, comparisonResults);

        message.textContent =
            "All seven scheduling algorithms compared successfully.";

    } catch (error) {
        console.error(error);
        message.textContent = "Comparison error: " + error.message;
    }
});

console.log("SchedulerLab initialized. All seven scheduling algorithms connected.");

// AGING STARVATION DEMONSTRATION
agingDemoButton.addEventListener("click", function () {
    var demoProcesses = [
        { id: "P1", arrival: 0, burst: 2, priority: 5 },
        { id: "P2", arrival: 0, burst: 2, priority: 1 },
        { id: "P3", arrival: 2, burst: 2, priority: 1 },
        { id: "P4", arrival: 4, burst: 2, priority: 1 },
        { id: "P5", arrival: 6, burst: 2, priority: 1 },
        { id: "P6", arrival: 8, burst: 2, priority: 1 }
    ];

    // Update the visible process table.
    setProcesses(demoProcesses);

    // Select Aging.
    selectedAlgorithm = "aging";

    for (var i = 0; i < algorithmButtons.length; i++) {
        if (algorithmButtons[i].dataset.algorithm === "aging") {
            algorithmButtons[i].classList.add("selected");
        } else {
            algorithmButtons[i].classList.remove("selected");
        }
    }

    quantumField.classList.remove("visible");

    // Run Aging and update the Gantt chart and metrics.
    var segments = runAging(demoProcesses);
    var metrics = calculateMetrics(demoProcesses, segments);

    renderGanttChart(segments);
    displayMetrics(metrics);

    // Compare all seven algorithms using the same workload.
    var results = compareAllAlgorithms(demoProcesses, 2);
    displayComparison(results, comparisonResults);

    message.textContent =
        "Aging demonstration completed. All sections now show the six-process workload.";
});
