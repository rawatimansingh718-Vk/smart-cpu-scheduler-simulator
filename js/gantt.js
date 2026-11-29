
export function renderGanttChart(segments) {
    const chart = document.getElementById("ganttChart");

    if (!chart) {
        console.error("Gantt chart container not found.");
        return;
    }

    chart.innerHTML = "";

    if (!Array.isArray(segments) || segments.length === 0) {
        chart.innerHTML = `
            <div class="gantt-placeholder">
                <span>◈</span>
                <p>No scheduling results available.</p>
            </div>
        `;
        return;
    }

    const validSegments = segments.every(segment =>
        segment &&
        typeof segment.pid === "string" &&
        Number.isFinite(segment.start) &&
        Number.isFinite(segment.end) &&
        segment.end > segment.start
    );

    if (!validSegments) {
        chart.textContent = "Invalid scheduling data.";
        return;
    }

    const sortedSegments = [...segments].sort(
        (a, b) => a.start - b.start
    );

    const track = document.createElement("div");
    track.className = "gantt-track";

    const labels = document.createElement("div");
    labels.className = "gantt-time-labels";

    sortedSegments.forEach((segment, index) => {
        const duration = segment.end - segment.start;

        const block = document.createElement("div");
        block.className = "gantt-segment";

        if (segment.pid === "IDLE") {
            block.classList.add("gantt-idle");
        } else {
            block.classList.add(`gantt-color-${index % 6 + 1}`);
        }

        block.style.flexGrow = duration;
        block.style.flexBasis = "0";

        const name = document.createElement("strong");
        name.textContent = segment.pid;

        const durationText = document.createElement("small");
        durationText.textContent = `${duration} units`;

        block.append(name, durationText);
        track.appendChild(block);

        const time = document.createElement("span");
        time.textContent = segment.start;
        labels.appendChild(time);
    });

    const finalTime = document.createElement("span");
    finalTime.textContent =
        sortedSegments[sortedSegments.length - 1].end;

    labels.appendChild(finalTime);

    chart.append(track, labels);
}
	
