
let processes = [];

const form = document.getElementById("processForm");
const table = document.getElementById("processTable");
const totalDisplay = document.getElementById("totalProcesses");

function renderProcesses() {
    table.innerHTML = "";

    if (processes.length === 0) {
        table.innerHTML = `
            <tr class="empty-row">
                <td colspan="5">No processes added yet.</td>
            </tr>
        `;
    }

    processes.forEach((process, index) => {
        const row = document.createElement("tr");

        [process.id, process.arrival, process.burst, process.priority]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            processes.splice(index, 1);
            renderProcesses();
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        table.appendChild(row);
    });

    totalDisplay.textContent = processes.length;
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const id = document.getElementById("processId").value.trim();
    const arrival = Number(document.getElementById("arrivalTime").value);
    const burst = Number(document.getElementById("burstTime").value);
    const priority = Number(document.getElementById("priority").value);

    if (!id || processes.some(p => p.id.toLowerCase() === id.toLowerCase())) {
        alert("Enter a unique process ID.");
        return;
    }

    if (!Number.isInteger(arrival) || arrival < 0 ||
        !Number.isInteger(burst) || burst <= 0 ||
        !Number.isInteger(priority) || priority <= 0) {
        alert("Enter valid non-negative arrival time and positive burst time and priority.");
        return;
    }

    processes.push({ id, arrival, burst, priority });

    renderProcesses();
    form.reset();

    document.getElementById("arrivalTime").value = 0;
    document.getElementById("burstTime").value = 5;
    document.getElementById("priority").value = 1;
});

document.getElementById("sampleBtn").addEventListener("click", () => {
    processes = [
        { id: "P1", arrival: 0, burst: 5, priority: 2 },
        { id: "P2", arrival: 1, burst: 3, priority: 1 },
        { id: "P3", arrival: 2, burst: 8, priority: 3 },
        { id: "P4", arrival: 3, burst: 2, priority: 2 }
    ];

    renderProcesses();
});

document.getElementById("clearBtn").addEventListener("click", () => {
    processes = [];
    renderProcesses();
});

export function setProcesses(newProcesses) {
    processes = newProcesses.map(process => ({ ...process }));
    renderProcesses();
}

export function getProcesses() {
    return processes.map(process => ({ ...process }));
}

renderProcesses();
