import { getProcesses } from "./processes.js";
import { renderGanttChart } from "./gantt.js";
import { displayMetrics } from "./displayMetrics.js";
import { calculateMetrics } from "./metrics.js";
import { compareAllAlgorithms, displayComparison } from "./comparison.js";

import { runFCFS } from "./algorithms/fcfs.js";
import { runSJF } from "./algorithms/sjf.js";
import { runRoundRobin } from "./algorithms/roundRobin.js";

// Store the selected algorithm.
var selectedAlgorithm = "fcfs";

// Get HTML elements.
var algorithmButtons = document.querySelectorAll(".algorithm-card");
var quantumField = document.getElementById("quantumField");
var runButton = document.getElementById("runBtn");
var message = document.getElementById("simulationMessage");
var compareButton = document.getElementById("compareBtn");
var comparisonResults = document.getElementById("comparisonResults");
var simulationTime = document.getElementById("simulationTime");

// Select an algorithm.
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
        } else if (selectedAlgorithm === "rr") {
            var quantum = Number(document.getElementById("quantum").value);

            if (!Number.isInteger(quantum) || quantum <= 0) {
                alert("Please enter a valid positive time quantum.");
                return;
            }

            segments = runRoundRobin(processes, quantum);
        } else {
            message.textContent = "Please select a valid scheduling algorithm.";
            return;
        }

        var metrics = calculateMetrics(processes, segments);

        renderGanttChart(segments);
        displayMetrics(metrics);

        // Update the total simulation time.
        if (simulationTime && segments.length > 0) {
            simulationTime.textContent =
                segments[segments.length - 1].end;
        }

        message.textContent =
            selectedAlgorithm.toUpperCase() +
            " simulation completed successfully.";

    } catch (error) {
        console.error(error);
        message.textContent = "Simulation error: " + error.message;
    }
});

// Compare FCFS, SJF, and Round Robin.
compareButton.addEventListener("click", function () {
    var processes = getProcesses();

    if (processes.length === 0) {
        message.textContent =
            "Please add processes before comparing algorithms.";
        return;
    }

    try {
        var quantum = Number(document.getElementById("quantum").value);

        if (!Number.isInteger(quantum) || quantum <= 0) {
            alert("Please enter a valid positive time quantum for comparison.");
            return;
        }

        var results = compareAllAlgorithms(processes, quantum);

        displayComparison(results, comparisonResults);

        message.textContent =
            "Three scheduling algorithms compared successfully.";

    } catch (error) {
        console.error(error);
        message.textContent = "Comparison error: " + error.message;
    }
});

console.log("SchedulerLab initialized. FCFS, SJF, and Round Robin connected.");
