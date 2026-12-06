export function runHRRN(processes) {
    var completed = [];
    var segments = [];
    var currentTime = 0;

    while (completed.length < processes.length) {
        var available = [];

        for (var i = 0; i < processes.length; i++) {
            var process = processes[i];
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
            var waitingA = currentTime - a.arrival;
            var waitingB = currentTime - b.arrival;

            var ratioA = (waitingA + a.burst) / a.burst;
            var ratioB = (waitingB + b.burst) / b.burst;

            if (ratioA !== ratioB) {
                return ratioB - ratioA;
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
