// sjf.js

/**
 * Shortest Job First (SJF) Scheduling
 *
 * Non-preemptive scheduling.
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
export function runSJF(processes) {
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

    // Preserve original input order for tie-breaking
    const remainingProcesses = processes.map((process, index) => ({
        ...process,
        originalIndex: index
    }));

    const executionSegments = [];

    let currentTime = 0;

    while (remainingProcesses.length > 0) {
        // Find processes that have already arrived
        const availableProcesses = remainingProcesses.filter(
            (process) => process.arrival <= currentTime
        );

        // If no process is available, advance to the next arrival
        if (availableProcesses.length === 0) {
            const nextArrival = Math.min(
                ...remainingProcesses.map((process) => process.arrival)
            );

            executionSegments.push({
                pid: "IDLE",
                start: currentTime,
                end: nextArrival
            });

            currentTime = nextArrival;

            continue;
        }

        // Select the process with the shortest burst time
        const selectedProcess = availableProcesses.sort((a, b) => {
            return (
                a.burst - b.burst ||
                a.arrival - b.arrival ||
                a.originalIndex - b.originalIndex
            );
        })[0];

        // Execute the selected process until completion
        const start = currentTime;
        const end = start + selectedProcess.burst;

        executionSegments.push({
            pid: selectedProcess.id,
            start,
            end
        });

        currentTime = end;

        // Remove the completed process
        const selectedIndex = remainingProcesses.findIndex(
            (process) => process.originalIndex === selectedProcess.originalIndex
        );

        remainingProcesses.splice(selectedIndex, 1);
    }

    return executionSegments;
}