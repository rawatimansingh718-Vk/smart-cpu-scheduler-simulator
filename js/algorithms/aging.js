export function runAging(processes) {
    const waiting = [...processes];
    const completed = [];
    const segments = [];
    let currentTime = 0;

    const AGING_INTERVAL = 2;

    while (completed.length < processes.length) {
        const available = waiting.filter(
            p => p.arrival <= currentTime &&
            !completed.includes(p.id)
        );

        if (available.length === 0) {
            currentTime++;
            continue;
        }

        available.sort((a, b) => {
            const waitA = currentTime - a.arrival;
            const waitB = currentTime - b.arrival;

            const effectiveA =
                Math.max(1, a.priority - Math.floor(waitA / AGING_INTERVAL));

            const effectiveB =
                Math.max(1, b.priority - Math.floor(waitB / AGING_INTERVAL));

            return effectiveA - effectiveB ||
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
