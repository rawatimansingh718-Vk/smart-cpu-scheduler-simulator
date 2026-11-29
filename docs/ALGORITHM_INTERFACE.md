# Algorithm Interface Rules

## Project: Smart CPU Scheduler Simulator

All team members must follow these rules.

## 1. Input Format

Every algorithm receives processes in this format:

[
  { id: "P1", arrival: 0, burst: 5, priority: 2 },
  { id: "P2", arrival: 1, burst: 3, priority: 1 },
  { id: "P3", arrival: 2, burst: 8, priority: 3 }
]

- id: Process name
- arrival: Arrival time
- burst: CPU burst time
- priority: Priority number (lower number = higher priority)

All time values must be non-negative.
Burst time must be greater than zero.

## 2. Output Format

Every algorithm must return an array of execution segments:

[
  { pid: "P1", start: 0, end: 5 },
  { pid: "P2", start: 5, end: 8 },
  { pid: "IDLE", start: 8, end: 10 }
]

- pid: Process ID, or IDLE when CPU is unused
- start: Starting time
- end: Ending time

Segments must be chronological and have positive duration.

Preemptive algorithms may return multiple segments
for the same process.

## 3. Algorithm Functions

Each file must export one function:

- fcfs.js: runFCFS(processes)
- sjf.js: runSJF(processes)
- srtf.js: runSRTF(processes)
- priority.js: runPriority(processes, options)
- aging.js: runAging(processes, options)
- roundRobin.js: runRoundRobin(processes, quantum)
- hrrn.js: runHRRN(processes)

## 4. Scheduling Rules

- FCFS: Non-preemptive.
- SJF: Non-preemptive.
- SRTF: Preemptive.
- Priority: Support preemptive and non-preemptive modes.
- Aging: Increase the priority of waiting processes over time.
- Round Robin: Use a configurable time quantum.
- HRRN: Non-preemptive.

## 5. Testing

Each member must test their algorithm with:
- Different arrival times.
- Different burst times.
- Multiple processes arriving together.
- Processes arriving after CPU idle time.

## 6. Important

Do not modify the common input or output format
without discussing it with the project coordinator.

Use JavaScript ES modules and export the required function.
