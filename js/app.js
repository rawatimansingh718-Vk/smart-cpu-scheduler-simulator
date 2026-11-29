
import { getProcesses } from "./processes.js";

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

    if (selectedAlgorithm === "rr") {
        const quantum = Number(document.getElementById("quantum").value);

        if (!Number.isInteger(quantum) || quantum <= 0) {
            alert("Please enter a valid positive time quantum.");
            return;
        }
    }

    message.textContent =
        "Your workload is ready. Scheduling algorithms will be connected in the next development stage.";

    alert("Process data validated successfully! Algorithm integration is the next step.");
});

console.log("SchedulerLab dashboard initialized.");
