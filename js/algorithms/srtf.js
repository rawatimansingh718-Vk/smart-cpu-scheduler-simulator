export function runSRTF(processes) {
    const remaining = processes.map(process => ({
        ...process,
        remainingTime: process.burst
    }));

    const segments = [];
    let currentTime = 0;
    let completed = 0;
    let currentProcess = null;

    while (completed < remaining.length) {
        const available = remaining
            .filter(p => p.arrival <= currentTime && p.remainingTime > 0)
            .sort((a, b) =>
                a.remainingTime - b.remainingTime ||
                a.arrival - b.arrival
            );

        if (available.length === 0) {
            currentTime++;
            currentProcess = null;
            continue;
        }

        const selected = available[0];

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
