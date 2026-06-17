const clocksEl = document.getElementById("clocks");

function render(entries) {
  clocksEl.replaceChildren(
    ...entries.map(({ city, timeZone, time }) => {
      const li = document.createElement("li");
      li.className = "clock-card";

      const cityEl = document.createElement("div");
      cityEl.className = "city";
      cityEl.textContent = city;

      const timeEl = document.createElement("div");
      timeEl.className = "time";
      timeEl.textContent = time;

      const zoneEl = document.createElement("div");
      zoneEl.className = "zone";
      zoneEl.textContent = timeZone;

      li.append(cityEl, timeEl, zoneEl);
      return li;
    }),
  );
}

async function refresh() {
  try {
    const res = await fetch("/api/clocks");
    render(await res.json());
  } catch {
    clocksEl.replaceChildren(
      Object.assign(document.createElement("li"), {
        className: "error",
        textContent: "Unable to load clocks.",
      }),
    );
  }
}

refresh();
setInterval(refresh, 1000);
