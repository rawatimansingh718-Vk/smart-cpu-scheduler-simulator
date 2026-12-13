# Scheduling Algorithm Interface

The simulator implements three algorithms: FCFS, SJF, and Round Robin.

Each algorithm receives process data containing:
- id
- arrival
- burst

Each algorithm returns execution segments containing:
- pid
- start
- end

The main application uses these results to generate the Gantt chart,
calculate performance metrics, and compare the algorithms.
