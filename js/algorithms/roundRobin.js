export function runRoundRobin(processes, quantum) {
    if (!Number.isInteger(quantum) || quantum <= 0) {
        throw new Error("Time Quantum must be a positive integer.");
    }

    var sorted = [];

    for (var i = 0; i < processes.length; i++) {
        sorted.push({
            id: processes[i].id,
            arrival: processes[i].arrival,
            burst: processes[i].burst,
            remainingTime: processes[i].burst,
            index: i
        });
    }

    sorted.sort(function (a, b) {
        if (a.arrival !== b.arrival) {
            return a.arrival - b.arrival;
        }
        return a.index - b.index;
    });

    var queue = [];
    var segments = [];
    var currentTime = 0;
    var nextProcess = 0;
    var completed = 0;

    while (completed < sorted.length) {
        while (nextProcess < sorted.length &&
            sorted[nextProcess].arrival <= currentTime) {
            queue.push(sorted[nextProcess]);
            nextProcess++;
        }

        // Record idle CPU time when no process is ready.
        if (queue.length === 0) {
            var nextArrival = sorted[nextProcess].arrival;

            if (nextArrival > currentTime) {
                segments.push({
                    pid: "IDLE",
                    start: currentTime,
                    end: nextArrival
                });
            }

            currentTime = nextArrival;
            continue;
        }

        var selected = queue.shift();
        var runTime = Math.min(quantum, selected.remainingTime);

        segments.push({
            pid: selected.id,
            start: currentTime,
            end: currentTime + runTime
        });

        currentTime += runTime;
        selected.remainingTime -= runTime;

        while (nextProcess < sorted.length &&
            sorted[nextProcess].arrival <= currentTime) {
            queue.push(sorted[nextProcess]);
            nextProcess++;
        }

        if (selected.remainingTime > 0) {
            queue.push(selected);
        } else {
            completed++;
        }
    }

    return segments;
}
