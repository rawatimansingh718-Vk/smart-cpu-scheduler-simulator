
import { getProcesses } from "./processes.js";
import { renderGanttChart } from "./gantt.js";

let selectedAlgorithm = "fcfs";

const algorithmButtons = document.querySelectorAll(".algorithm-card");
const quantumField = document.getElementById("quantumField");
const runButton = document.getElementById("runBtn");
const message = document.getElementById("simulationMessage");

algorithmButtons.forEach(button => {
    button.addEventListener("click", () => {
        algorithmButtons.forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedAlgorithm = button.dataset.algorithm;

        quantumField.classList.toggle(
            "visible",
            selectedAlgorithm === "rr"
        );

        message.textContent =
            `${button.querySelector("strong").textContent} selected. Add processes to prepare your simulation.`;
    });
});

runButton.addEventListener("click", () => {
    const processes = getProcesses();

    if (processes.length === 0) {
        alert("Please add processes before running simulation.");
        return;
    }

    let quantum = 2;

    if (selectedAlgorithm === "rr") {
        quantum = Number(document.getElementById("quantum").value);

        if (!Number.isInteger(quantum) || quantum <= 0) {
            alert("Please enter a valid positive time quantum.");
            return;
        }
    }

    // TEMPORARY TEST DATA — replace with real algorithm output later.
    const testSegments = [
        { pid: "P1", start: 0, end: 5 },
        { pid: "P2", start: 5, end: 8 },
        { pid: "P3", start: 8, end: 10 },
        { pid: "P4", start: 10, end: 14 }
    ];

    renderGanttChart(testSegments);

    message.textContent =
        "Gantt chart test successful. Real scheduling algorithms are not connected yet.";

    alert("Gantt chart test completed successfully!");
});

console.log("SchedulerLab dashboard initialized.");
