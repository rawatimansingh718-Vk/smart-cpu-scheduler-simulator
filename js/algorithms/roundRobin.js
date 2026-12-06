export function runRoundRobin(processes, quantum) {
    if (!Number.isInteger(quantum) || quantum <= 0) {
        throw new Error("Time Quantum must be a positive integer.");
    }

    const remaining = processes.map((process, index) => ({
        ...process,
        remainingTime: process.burst,
        index
    }));

    const queue = [];
    const segments = [];

    let currentTime = 0;
    let nextProcess = 0;
    let completed = 0;

    const sorted = [...remaining].sort(
        (a, b) => a.arrival - b.arrival || a.index - b.index
    );

    while (completed < sorted.length) {
        while (
            nextProcess < sorted.length &&
            sorted[nextProcess].arrival <= currentTime
        ) {
            queue.push(sorted[nextProcess]);
            nextProcess++;
        }

        if (queue.length === 0) {
            currentTime = sorted[nextProcess].arrival;
            continue;
        }

        const selected = queue.shift();
        const runTime = Math.min(quantum, selected.remainingTime);

        segments.push({
            pid: selected.id,
            start: currentTime,
            end: currentTime + runTime
        });

        currentTime += runTime;
        selected.remainingTime -= runTime;

        while (
            nextProcess < sorted.length &&
            sorted[nextProcess].arrival <= currentTime
        ) {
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
