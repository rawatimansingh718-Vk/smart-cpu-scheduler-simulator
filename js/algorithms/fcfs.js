// fcfs.js

/**
 * First Come, First Served (FCFS) Scheduling
 *
 * @param {Array<{
 *   id: string,
 *   arrival: number,
 *   burst: number,
 *   priority: number
 * }>} processes
 *
 * @returns {Array<{
 *   pid: string,
 *   start: number,
 *   end: number
 * }>}
 */
export function runFCFS(processes) {
    // Validate input
    if (!Array.isArray(processes)) {
        throw new TypeError("Processes must be an array.");
    }

    processes.forEach((process) => {
        if (
            !Number.isFinite(process.arrival) ||
            !Number.isFinite(process.burst) ||
            process.arrival < 0 ||
            process.burst <= 0
        ) {
            throw new Error(
                `Invalid arrival or burst time for process ${process.id}`
            );
        }
    });

    // Sort by arrival time.
    // Preserve original input order when arrival times are equal.
    const sortedProcesses = processes
        .map((process, index) => ({
            ...process,
            originalIndex: index
        }))
        .sort((a, b) => {
            return (
                a.arrival - b.arrival ||
                a.originalIndex - b.originalIndex
            );
        });

    const executionSegments = [];

    let currentTime = 0;

    for (const process of sortedProcesses) {
        // Handle CPU idle time
        if (currentTime < process.arrival) {
            executionSegments.push({
                pid: "IDLE",
                start: currentTime,
                end: process.arrival
            });

            currentTime = process.arrival;
        }

        // Execute the process until completion
        const start = currentTime;
        const end = start + process.burst;

        executionSegments.push({
            pid: process.id,
            start,
            end
        });

        currentTime = end;
    }

    return executionSegments;
}