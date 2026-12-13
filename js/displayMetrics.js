export function displayMetrics(metrics) {
    const waiting = document.getElementById("avgWaiting");
    const turnaround = document.getElementById("avgTurnaround");
    const response = document.getElementById("avgResponse");
    const throughput = document.getElementById("throughput");

    if (waiting) {
        waiting.textContent = metrics.averageWaitingTime.toFixed(2) + " units";
    }

    if (turnaround) {
        turnaround.textContent = metrics.averageTurnaroundTime.toFixed(2) + " units";
    }

    if (response) {
        response.textContent = metrics.averageResponseTime.toFixed(2) + " units";
    }

    if (throughput) {
        throughput.textContent = metrics.throughput.toFixed(2);
    }
}
