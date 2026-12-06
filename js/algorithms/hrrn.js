export function runHRRN(processes) {
    const completed = [];
    const segments = [];
    let currentTime = 0;

    while (completed.length < processes.length) {
        const available = processes.filter(
            p => p.arrival <= currentTime &&
            !completed.includes(p.id)
        );

        if (available.length === 0) {
            currentTime++;
            continue;
        }

        available.sort((a, b) => {
            const waitingA = currentTime - a.arrival;
            const waitingB = currentTime - b.arrival;

            const ratioA = (waitingA + a.burst) / a.burst;
            const ratioB = (waitingB + b.burst) / b.burst;

            return ratioB - ratioA ||
                   a.arrival - b.arrival;
        });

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
