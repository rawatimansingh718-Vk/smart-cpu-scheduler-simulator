export function runSJF(processes) {
    if (!Array.isArray(processes)) {
        throw new TypeError("Processes must be an array.");
    }

    var remainingProcesses = [];

    for (var i = 0; i < processes.length; i++) {
        var process = processes[i];

        if (!isFinite(process.arrival) || !isFinite(process.burst) ||
            process.arrival < 0 || process.burst <= 0) {
            throw new Error("Invalid arrival or burst time for process " + process.id);
        }

        remainingProcesses.push({
            id: process.id,
            arrival: process.arrival,
            burst: process.burst,
            priority: process.priority,
            originalIndex: i
        });
    }

    var segments = [];
    var currentTime = 0;

    while (remainingProcesses.length > 0) {
        var available = [];

        for (var j = 0; j < remainingProcesses.length; j++) {
            if (remainingProcesses[j].arrival <= currentTime) {
                available.push(remainingProcesses[j]);
            }
        }

        if (available.length === 0) {
            var nextArrival = Infinity;

            for (var k = 0; k < remainingProcesses.length; k++) {
                if (remainingProcesses[k].arrival < nextArrival) {
                    nextArrival = remainingProcesses[k].arrival;
                }
            }

            segments.push({
                pid: "IDLE",
                start: currentTime,
                end: nextArrival
            });

            currentTime = nextArrival;
            continue;
        }

        available.sort(function (a, b) {
            if (a.burst !== b.burst) {
                return a.burst - b.burst;
            }
            if (a.arrival !== b.arrival) {
                return a.arrival - b.arrival;
            }
            return a.originalIndex - b.originalIndex;
        });

        var selected = available[0];
        var start = currentTime;
        var end = start + selected.burst;

        segments.push({
            pid: selected.id,
            start: start,
            end: end
        });

        currentTime = end;

        for (var m = 0; m < remainingProcesses.length; m++) {
            if (remainingProcesses[m].originalIndex === selected.originalIndex) {
                remainingProcesses.splice(m, 1);
                break;
            }
        }
    }

    return segments;
}
