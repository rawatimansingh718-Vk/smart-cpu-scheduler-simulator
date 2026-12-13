import { calculateMetrics } from "./metrics.js";
import { runFCFS } from "./algorithms/fcfs.js";
import { runSJF } from "./algorithms/sjf.js";
import { runRoundRobin } from "./algorithms/roundRobin.js";

export function compareAllAlgorithms(processes, quantum) {
    var algorithms = [
        { name: "FCFS", run: function (p) { return runFCFS(p); } },
        { name: "SJF", run: function (p) { return runSJF(p); } },
        { name: "Round Robin", run: function (p) { return runRoundRobin(p, quantum); } }
    ];

    var results = [];

    for (var i = 0; i < algorithms.length; i++) {
        var segments = algorithms[i].run(processes);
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

            waitingTimes.push(completion - process.arrival - process.burst);
        }

        results.push({
            name: algorithms[i].name,
            metrics: metrics,
            waitingSpread: Math.max.apply(null, waitingTimes) -
                           Math.min.apply(null, waitingTimes)
        });
    }

    return results;
}

export function displayComparison(results, container) {
    var best = {
        waiting: Math.min(...results.map(r => r.metrics.averageWaitingTime)),
        turnaround: Math.min(...results.map(r => r.metrics.averageTurnaroundTime)),
        response: Math.min(...results.map(r => r.metrics.averageResponseTime)),
        throughput: Math.max(...results.map(r => r.metrics.throughput)),
        fairness: Math.min(...results.map(r => r.waitingSpread))
    };

    function format(value, target) {
        var output = "<strong>" + value.toFixed(2) + "</strong>";
        if (Math.abs(value - target) < 0.000001) {
            output += " <span class='comparison-best'>BEST</span>";
        }
        return output;
    }

    var rows = "";

    results.forEach(function (r) {
        rows += "<tr>";
        rows += "<th scope='row'>" + r.name + "</th>";
        rows += "<td>" + format(r.metrics.averageWaitingTime, best.waiting) + "</td>";
        rows += "<td>" + format(r.metrics.averageTurnaroundTime, best.turnaround) + "</td>";
        rows += "<td>" + format(r.metrics.averageResponseTime, best.response) + "</td>";
        rows += "<td>" + format(r.metrics.throughput, best.throughput) + "</td>";
        rows += "<td>" + format(r.waitingSpread, best.fairness) + "</td>";
        rows += "</tr>";
    });

    container.innerHTML =
        "<div class='comparison-results'>" +
        "<div class='comparison-table-wrapper'>" +
        "<table class='comparison-table'>" +
        "<thead><tr>" +
        "<th>Algorithm</th>" +
        "<th>Avg. Waiting<br>(units)</th>" +
        "<th>Avg. Turnaround<br>(units)</th>" +
        "<th>Avg. Response<br>(units)</th>" +
        "<th>Throughput<br>(processes/unit)</th>" +
        "<th>Waiting Spread<br>(units)</th>" +
        "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
        "<p class='comparison-legend'><span class='comparison-best'>BEST</span> " +
        "indicates the best value in each column. Lower is better for waiting, " +
        "turnaround, response and waiting spread. Higher is better for throughput.</p>" +
        "</div>";
}
