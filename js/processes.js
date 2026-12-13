var processes = [];

var form = document.getElementById("processForm");
var table = document.getElementById("processTable");
var totalDisplay = document.getElementById("totalProcesses");

// Display all processes in the table.
function renderProcesses() {
    table.innerHTML = "";

    if (processes.length === 0) {
        table.innerHTML =
            '<tr class="empty-row">' +
            '<td colspan="4">No processes added yet.</td>' +
            '</tr>';
    }

    for (var i = 0; i < processes.length; i++) {
        var process = processes[i];
        var row = document.createElement("tr");

        var values = [
            process.id,
            process.arrival,
            process.burst
        ];

        for (var j = 0; j < values.length; j++) {
            var cell = document.createElement("td");
            cell.textContent = values[j];
            row.appendChild(cell);
        }

        var actionCell = document.createElement("td");
        var deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.setAttribute("data-process-index", i);

        deleteButton.addEventListener("click", function () {
            var processIndex = Number(
                this.getAttribute("data-process-index")
            );

            processes.splice(processIndex, 1);
            renderProcesses();
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        table.appendChild(row);
    }

    totalDisplay.textContent = processes.length;
}

// Add a process when the form is submitted.
form.addEventListener("submit", function (event) {
    event.preventDefault();

    var id = document.getElementById("processId").value.trim();
    var arrival = Number(document.getElementById("arrivalTime").value);
    var burst = Number(document.getElementById("burstTime").value);

    if (!id) {
        alert("Enter a unique process ID.");
        return;
    }

    for (var i = 0; i < processes.length; i++) {
        if (processes[i].id.toLowerCase() === id.toLowerCase()) {
            alert("Enter a unique process ID.");
            return;
        }
    }

    if (!isFinite(arrival) || Math.floor(arrival) !== arrival || arrival < 0 ||
        !isFinite(burst) || Math.floor(burst) !== burst || burst <= 0) {
        alert("Enter a valid non-negative arrival time and positive burst time.");
        return;
    }

    processes.push({
        id: id,
        arrival: arrival,
        burst: burst
    });

    renderProcesses();
    form.reset();

    document.getElementById("arrivalTime").value = 0;
    document.getElementById("burstTime").value = 5;
});

// Load sample processes.
document.getElementById("sampleBtn").addEventListener("click", function () {
    processes = [
        { id: "P1", arrival: 0, burst: 5 },
        { id: "P2", arrival: 1, burst: 3 },
        { id: "P3", arrival: 2, burst: 8 },
        { id: "P4", arrival: 3, burst: 2 }
    ];

    renderProcesses();
});

// Remove all processes.
document.getElementById("clearBtn").addEventListener("click", function () {
    processes = [];
    renderProcesses();
});

// Replace the current process list.
export function setProcesses(newProcesses) {
    processes = [];

    for (var i = 0; i < newProcesses.length; i++) {
        var process = newProcesses[i];

        processes.push({
            id: process.id,
            arrival: process.arrival,
            burst: process.burst
        });
    }

    renderProcesses();
}

// Return a copy of the process list.
export function getProcesses() {
    var copy = [];

    for (var i = 0; i < processes.length; i++) {
        var process = processes[i];

        copy.push({
            id: process.id,
            arrival: process.arrival,
            burst: process.burst
        });
    }

    return copy;
}

renderProcesses();
