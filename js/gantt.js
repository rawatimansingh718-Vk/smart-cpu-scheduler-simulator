export function renderGanttChart(segments) {
    var chart = document.getElementById("ganttChart");

    if (!chart) {
        console.error("Gantt chart container not found.");
        return;
    }

    chart.innerHTML = "";

    if (!Array.isArray(segments) || segments.length === 0) {
        chart.innerHTML =
            '<div class="gantt-placeholder">' +
            '<span>◈</span>' +
            '<p>No scheduling results available.</p>' +
            '</div>';
        return;
    }

    // Check that every segment contains valid information.
    for (var i = 0; i < segments.length; i++) {
        var segment = segments[i];

        if (!segment ||
            typeof segment.pid !== "string" ||
            typeof segment.start !== "number" ||
            !isFinite(segment.start) ||
            typeof segment.end !== "number" ||
            !isFinite(segment.end) ||
            segment.end <= segment.start) {
            chart.textContent = "Invalid scheduling data.";
            return;
        }
    }

    // Copy and sort the segments by start time.
    var sortedSegments = segments.slice();

    sortedSegments.sort(function (a, b) {
        return a.start - b.start;
    });

    var track = document.createElement("div");
    track.className = "gantt-track";

    var labels = document.createElement("div");
    labels.className = "gantt-time-labels";

    for (var j = 0; j < sortedSegments.length; j++) {
        var currentSegment = sortedSegments[j];
        var duration = currentSegment.end - currentSegment.start;

        var block = document.createElement("div");
        block.className = "gantt-segment";

        if (currentSegment.pid === "IDLE") {
            block.classList.add("gantt-idle");
        } else {
            block.classList.add("gantt-color-" + ((j % 6) + 1));
        }

        block.style.flexGrow = duration;
        block.style.flexBasis = "0";

        var name = document.createElement("strong");
        name.textContent = currentSegment.pid;

        var durationText = document.createElement("small");
        durationText.textContent = duration + " units";

        block.appendChild(name);
        block.appendChild(durationText);
        track.appendChild(block);

        var time = document.createElement("span");
        time.textContent = currentSegment.start;
        labels.appendChild(time);
    }

    var finalTime = document.createElement("span");
    finalTime.textContent = sortedSegments[sortedSegments.length - 1].end;
    labels.appendChild(finalTime);

    chart.appendChild(track);
    chart.appendChild(labels);
}
