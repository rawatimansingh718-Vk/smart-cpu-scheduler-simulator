import { calculateMetrics } from "./metrics.js";

import { runFCFS } from "./algorithms/fcfs.js";
import { runSJF } from "./algorithms/sjf.js";
import { runSRTF } from "./algorithms/srtf.js";
import { runPriority } from "./algorithms/priority.js";
import { runAging } from "./algorithms/aging.js";
import { runRoundRobin } from "./algorithms/roundRobin.js";
import { runHRRN } from "./algorithms/hrrn.js";

export function compareAllAlgorithms(processes, quantum) {
    const algorithms = [
        { name: "FCFS", run: () => runFCFS(processes) },
        { name: "SJF", run: () => runSJF(processes) },
        { name: "SRTF", run: () => runSRTF(processes) },
        { name: "Priority", run: () => runPriority(processes) },
        { name: "Aging", run: () => runAging(processes) },
        { name: "Round Robin", run: () => runRoundRobin(processes, quantum) },
        { name: "HRRN", run: () => runHRRN(processes) }
    ];

    return algorithms.map(algorithm => {
        const segments = algorithm.run();
        const metrics = calculateMetrics(processes, segments);

        const waitingTimes = processes.map(process => {
            const processSegments = segments.filter(
                segment => segment.pid === process.id
            );

            const completion = Math.max(
                ...processSegments.map(segment => segment.end)
            );

            return completion - process.arrival - process.burst;
        });

        const waitingSpread =
            Math.max(...waitingTimes) - Math.min(...waitingTimes);

        return {
            name: algorithm.name,
            metrics,
            waitingSpread,
            segments
        };
    });
}

export function displayComparison(results, container) {
    const best = {
        waiting: Math.min(...results.map(r => r.metrics.averageWaitingTime)),
        turnaround: Math.min(...results.map(r => r.metrics.averageTurnaroundTime)),
        response: Math.min(...results.map(r => r.metrics.averageResponseTime)),
        throughput: Math.max(...results.map(r => r.metrics.throughput)),
        fairness: Math.min(...results.map(r => r.waitingSpread))
    };

    const format = (value, target) => {
        const isBest = Math.abs(value - target) < 0.000001;

        return `
            <strong>${value.toFixed(2)}</strong>
            ${isBest ? '<span class="comparison-best">BEST</span>' : ""}
        `;
    };

    const rows = results.map(result => `
        <tr>
            <th scope="row">${result.name}</th>
            <td>${format(result.metrics.averageWaitingTime, best.waiting)}</td>
            <td>${format(result.metrics.averageTurnaroundTime, best.turnaround)}</td>
            <td>${format(result.metrics.averageResponseTime, best.response)}</td>
            <td>${format(result.metrics.throughput, best.throughput)}</td>
            <td>${format(result.waitingSpread, best.fairness)}</td>
        </tr>
    `).join("");

    container.innerHTML = `
        <div class="comparison-results">
            <div class="comparison-table-wrapper">
                <table class="comparison-table">
                    <thead>
                        <tr>
                            <th>Algorithm</th>
                            <th>Avg. Waiting<br>(units)</th>
                            <th>Avg. Turnaround<br>(units)</th>
                            <th>Avg. Response<br>(units)</th>
                            <th>Throughput<br>(processes/unit)</th>
                            <th>Waiting Spread<br>(units)</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>

            <p class="comparison-legend">
                <span class="comparison-best">BEST</span>
                indicates the best value for that column.
                Lower is better for waiting, turnaround, response and waiting spread.
                Higher is better for throughput.
            </p>

            <div class="comparison-explanation">
                <h4>Understanding Fairness and Starvation</h4>
                <p>
                    Waiting-time spread is the difference between the longest
                    and shortest individual waiting times. A smaller spread
                    indicates more evenly distributed waiting times in this workload.
                </p>
                <p>
                    <strong>Starvation:</strong> A process may wait for a very
                    long time if other processes repeatedly receive priority.
                </p>
                <p>
                    <strong>Aging:</strong> Gradually improves the priority of
                    waiting processes to help prevent starvation.
                </p>
                <p>
                    <strong>Important:</strong> Waiting-time spread is a simple
                    fairness indicator, not a complete measure of fairness.
                </p>
            </div>
        </div>
    `;
}
