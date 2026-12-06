export function runAging(processes) {
    var waiting = processes.slice();
    var completed = [];
    var segments = [];
    var currentTime = 0;
    var AGING_INTERVAL = 2;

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
            var waitA = currentTime - a.arrival;
            var waitB = currentTime - b.arrival;

            var effectiveA = Math.max(
                1, a.priority - Math.floor(waitA / AGING_INTERVAL)
            );

            var effectiveB = Math.max(
                1, b.priority - Math.floor(waitB / AGING_INTERVAL)
            );

            if (effectiveA !== effectiveB) {
                return effectiveA - effectiveB;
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
