export function runSRTF(processes) {
    var remaining = [];

    for (var i = 0; i < processes.length; i++) {
        remaining.push({
            id: processes[i].id,
            arrival: processes[i].arrival,
            burst: processes[i].burst,
            priority: processes[i].priority,
            remainingTime: processes[i].burst
        });
    }

    var segments = [];
    var currentTime = 0;
    var completed = 0;
    var currentProcess = null;

    while (completed < remaining.length) {
        var available = [];

        for (var j = 0; j < remaining.length; j++) {
            if (remaining[j].arrival <= currentTime &&
                remaining[j].remainingTime > 0) {
                available.push(remaining[j]);
            }
        }

        available.sort(function (a, b) {
            if (a.remainingTime !== b.remainingTime) {
                return a.remainingTime - b.remainingTime;
            }
            return a.arrival - b.arrival;
        });

        if (available.length === 0) {
            currentTime++;
            currentProcess = null;
            continue;
        }

        var selected = available[0];

        if (currentProcess !== selected.id) {
            segments.push({
                pid: selected.id,
                start: currentTime,
                end: currentTime + 1
            });
        } else {
            segments[segments.length - 1].end++;
        }

        selected.remainingTime--;
        currentTime++;

        if (selected.remainingTime === 0) {
            completed++;
        }

        currentProcess = selected.id;
    }

    return segments;
}
