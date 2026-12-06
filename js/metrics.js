export function calculateMetrics(processes, segments) {
    const results = processes.map(process => {
        const processSegments = segments.filter(
            segment => segment.pid === process.id
        );

        if (processSegments.length === 0) {
            throw new Error(`No execution found for ${process.id}`);
        }

        const firstStart = Math.min(
            ...processSegments.map(segment => segment.start)
        );

        const completion = Math.max(
            ...processSegments.map(segment => segment.end)
        );

        const turnaroundTime = completion - process.arrival;
        const waitingTime = turnaroundTime - process.burst;
        const responseTime = firstStart - process.arrival;

        return { waitingTime, turnaroundTime, responseTime, completion };
    });

    const count = processes.length;
    const totalTime =
        Math.max(...results.map(result => result.completion)) -
        Math.min(...processes.map(process => process.arrival));

    return {
        averageWaitingTime:
            results.reduce((sum, r) => sum + r.waitingTime, 0) / count,
        averageTurnaroundTime:
            results.reduce((sum, r) => sum + r.turnaroundTime, 0) / count,
        averageResponseTime:
            results.reduce((sum, r) => sum + r.responseTime, 0) / count,
        throughput: count / totalTime
    };
}
