export function runPriority(processes) {
    var waiting = processes.slice();

    waiting.sort(function (a, b) {
        return a.arrival - b.arrival;
    });

    var completed = [];
    var segments = [];
    var currentTime = 0;

    while (completed.length < processes.length) {
        var available = [];

        for (var i = 0; i < waiting.length; i++) {
            var process = waiting[i];
            var alreadyCompleted = false;

            for (var j = 0; j < completed.length; j++) {
                if (completed[j] === process.id) {
                    alreadyCompleted = true;
                    break;
                }
            }

            if (process.arrival <= currentTime && !alreadyCompleted) {
                available.push(process);
            }
        }

        if (available.length === 0) {
            currentTime++;
            continue;
        }

        available.sort(function (a, b) {
            if (a.priority !== b.priority) {
                return a.priority - b.priority;
            }
            return a.arrival - b.arrival;
        });

        var selected = available[0];

        segments.push({
            pid: selected.id,
            start: currentTime,
            end: currentTime + selected.burst
        });

        currentTime += selected.burst;
        completed.push(selected.id);
    }

    return segments;
}
