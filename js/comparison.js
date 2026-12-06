import { calculateMetrics } from "./metrics.js";

import { runFCFS } from "./algorithms/fcfs.js";
import { runSJF } from "./algorithms/sjf.js";
import { runSRTF } from "./algorithms/srtf.js";
import { runPriority } from "./algorithms/priority.js";
import { runAging } from "./algorithms/aging.js";
import { runRoundRobin } from "./algorithms/roundRobin.js";
import { runHRRN } from "./algorithms/hrrn.js";

export function compareAllAlgorithms(processes, quantum) {
    var results = [];

    var algorithms = [
        { name: "FCFS", run: runFCFS },
        { name: "SJF", run: runSJF },
        { name: "SRTF", run: runSRTF },
        { name: "Priority", run: runPriority },
        { name: "Aging", run: runAging },
        { name: "Round Robin", run: runRoundRobin },
        { name: "HRRN", run: runHRRN }
    ];

    for (var i = 0; i < algorithms.length; i++) {
        var algorithm = algorithms[i];
        var segments;

        if (algorithm.name === "Round Robin") {
            segments = algorithm.run(processes, quantum);
        } else {
            segments = algorithm.run(processes);
        }

        var metrics = calculateMetrics(processes, segments);
        var waitingTimes = [];

        for (var j = 0; j < processes.length; j++) {
            var process = processes[j];
            var completion = 0;

            for (var k = 0; k < segments.length; k++) {
                if (segments[k].pid === process.id &&
                    segments[k].end > completion) {
                    completion = segments[k].end;
                }
            }

            var waitingTime = completion - process.arrival - process.burst;
            waitingTimes.push(waitingTime);
        }

        var minimumWaiting = Math.min.apply(null, waitingTimes);
        var maximumWaiting = Math.max.apply(null, waitingTimes);
        var waitingSpread = maximumWaiting - minimumWaiting;

        results.push({
            name: algorithm.name,
            metrics: metrics,
            waitingSpread: waitingSpread,
            segments: segments
        });
    }

    return results;
}

export function displayComparison(results, container) {
    var best = {
        waiting: Infinity,
        turnaround: Infinity,
        response: Infinity,
        throughput: -Infinity,
        fairness: Infinity
    };

    // Find the best value in each column.
    for (var i = 0; i < results.length; i++) {
        var result = results[i];

        if (result.metrics.averageWaitingTime < best.waiting) {
            best.waiting = result.metrics.averageWaitingTime;
        }

        if (result.metrics.averageTurnaroundTime < best.turnaround) {
            best.turnaround = result.metrics.averageTurnaroundTime;
        }

        if (result.metrics.averageResponseTime < best.response) {
            best.response = result.metrics.averageResponseTime;
        }

        if (result.metrics.throughput > best.throughput) {
            best.throughput = result.metrics.throughput;
        }

        if (result.waitingSpread < best.fairness) {
            best.fairness = result.waitingSpread;
        }
    }

    // Create one table row for each algorithm.
    var rows = "";

    for (var j = 0; j < results.length; j++) {
        var current = results[j];

        rows += "<tr>";
        rows += "<th scope='row'>" + current.name + "</th>";

        rows += "<td>" + formatValue(
            current.metrics.averageWaitingTime, best.waiting
        ) + "</td>";

        rows += "<td>" + formatValue(
            current.metrics.averageTurnaroundTime, best.turnaround
        ) + "</td>";

        rows += "<td>" + formatValue(
            current.metrics.averageResponseTime, best.response
        ) + "</td>";

        rows += "<td>" + formatValue(
            current.metrics.throughput, best.throughput
        ) + "</td>";

        rows += "<td>" + formatValue(
            current.waitingSpread, best.fairness
        ) + "</td>";

        rows += "</tr>";
    }

    container.innerHTML =
        "<div class='comparison-results'>" +
            "<div class='comparison-table-wrapper'>" +
                "<table class='comparison-table'>" +
                    "<thead>" +
                        "<tr>" +
                            "<th>Algorithm</th>" +
                            "<th>Avg. Waiting<br>(units)</th>" +
                            "<th>Avg. Turnaround<br>(units)</th>" +
                            "<th>Avg. Response<br>(units)</th>" +
                            "<th>Throughput<br>(processes/unit)</th>" +
                            "<th>Waiting Spread<br>(units)</th>" +
                        "</tr>" +
                    "</thead>" +
                    "<tbody>" + rows + "</tbody>" +
                "</table>" +
            "</div>" +

            "<p class='comparison-legend'>" +
                "<span class='comparison-best'>BEST</span> " +
                "indicates the best value for that column. " +
                "Lower is better for waiting, turnaround, response " +
                "and waiting spread. Higher is better for throughput." +
            "</p>" +

            "<div class='comparison-explanation'>" +
                "<h4>Understanding Fairness and Starvation</h4>" +
                "<p>" +
                    "Waiting-time spread is the difference between the longest " +
                    "and shortest individual waiting times. A smaller spread " +
                    "indicates more evenly distributed waiting times in this workload." +
                "</p>" +
                "<p><strong>Starvation:</strong> A process may wait for a very " +
                "long time if other processes repeatedly receive priority.</p>" +
                "<p><strong>Aging:</strong> Gradually improves the priority of " +
                "waiting processes to help prevent starvation.</p>" +
                "<p><strong>Important:</strong> Waiting-time spread is a simple " +
                "fairness indicator, not a complete measure of fairness.</p>" +
            "</div>" +
        "</div>";
}

// Format a value and mark it if it is the best.
function formatValue(value, target) {
    var output = "<strong>" + value.toFixed(2) + "</strong>";

    if (Math.abs(value - target) < 0.000001) {
        output += " <span class='comparison-best'>BEST</span>";
    }

    return output;
}
