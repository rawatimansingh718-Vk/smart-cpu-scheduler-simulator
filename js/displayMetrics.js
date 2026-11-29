
export function displayMetrics(metrics) {
    document.getElementById("avgWaiting").textContent =
        `${metrics.averageWaitingTime.toFixed(2)} units`;

    document.getElementById("avgTurnaround").textContent =
        `${metrics.averageTurnaroundTime.toFixed(2)} units`;

    document.getElementById("avgResponse").textContent =
        `${metrics.averageResponseTime.toFixed(2)} units`;

    document.getElementById("throughput").textContent =
        `${metrics.throughput.toFixed(2)} processes/unit`;
}
