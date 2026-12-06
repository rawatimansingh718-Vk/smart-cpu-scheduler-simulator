export function calculateMetrics(processes, segments) {
    var results = [];

    // Calculate the waiting, turnaround and response time of each process.
    for (var i = 0; i < processes.length; i++) {
        var process = processes[i];
        var firstStart = Infinity;
        var completion = 0;

        for (var j = 0; j < segments.length; j++) {
            if (segments[j].pid === process.id) {
                if (segments[j].start < firstStart) {
                    firstStart = segments[j].start;
                }

                if (segments[j].end > completion) {
                    completion = segments[j].end;
                }
            }
        }

        if (firstStart === Infinity) {
            throw new Error("No execution found for " + process.id);
        }

        var turnaroundTime = completion - process.arrival;
        var waitingTime = turnaroundTime - process.burst;
        var responseTime = firstStart - process.arrival;

        results.push({
            waitingTime: waitingTime,
            turnaroundTime: turnaroundTime,
            responseTime: responseTime,
            completion: completion
        });
    }

    var count = processes.length;
    var totalWaiting = 0;
    var totalTurnaround = 0;
    var totalResponse = 0;
    var latestCompletion = 0;
    var earliestArrival = Infinity;

    for (var k = 0; k < results.length; k++) {
        totalWaiting += results[k].waitingTime;
        totalTurnaround += results[k].turnaroundTime;
        totalResponse += results[k].responseTime;

        if (results[k].completion > latestCompletion) {
            latestCompletion = results[k].completion;
        }
    }

    for (var m = 0; m < processes.length; m++) {
        if (processes[m].arrival < earliestArrival) {
            earliestArrival = processes[m].arrival;
        }
    }

    var totalTime = latestCompletion - earliestArrival;

    return {
        averageWaitingTime: totalWaiting / count,
        averageTurnaroundTime: totalTurnaround / count,
        averageResponseTime: totalResponse / count,
        throughput: count / totalTime
    };
}
