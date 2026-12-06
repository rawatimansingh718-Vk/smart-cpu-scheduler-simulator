export function runFCFS(processes) {
    if (!Array.isArray(processes)) {
        throw new TypeError("Processes must be an array.");
    }

    var sortedProcesses = [];

    for (var i = 0; i < processes.length; i++) {
        var process = processes[i];

        if (!isFinite(process.arrival) || !isFinite(process.burst) ||
            process.arrival < 0 || process.burst <= 0) {
            throw new Error("Invalid arrival or burst time for process " + process.id);
        }

        sortedProcesses.push({
            id: process.id,
            arrival: process.arrival,
            burst: process.burst,
            priority: process.priority,
            originalIndex: i
        });
    }

    sortedProcesses.sort(function (a, b) {
        if (a.arrival !== b.arrival) {
            return a.arrival - b.arrival;
        }
        return a.originalIndex - b.originalIndex;
    });

    var segments = [];
    var currentTime = 0;

    for (var j = 0; j < sortedProcesses.length; j++) {
        var selected = sortedProcesses[j];

        if (currentTime < selected.arrival) {
            segments.push({
                pid: "IDLE",
                start: currentTime,
                end: selected.arrival
            });
            currentTime = selected.arrival;
        }

        var start = currentTime;
        var end = start + selected.burst;

        segments.push({
            pid: selected.id,
            start: start,
            end: end
        });

        currentTime = end;
    }

    return segments;
}
