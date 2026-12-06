export function runPriority(processes) {
    const waiting = [...processes].sort(
        (a, b) => a.arrival - b.arrival
    );

    const completed = [];
    const segments = [];
    let currentTime = 0;

    while (completed.length < processes.length) {
        const available = waiting.filter(
            p => p.arrival <= currentTime &&
            !completed.includes(p.id)
        );

        if (available.length === 0) {
            currentTime++;
            continue;
        }

        available.sort(
            (a, b) =>
                a.priority - b.priority ||
                a.arrival - b.arrival
        );

        const selected = available[0];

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
