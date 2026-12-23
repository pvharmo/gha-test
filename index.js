const WORLD_CITIES = [
  { city: "UTC", timeZone: "UTC" },
  { city: "New York", timeZone: "America/New_York" },
  { city: "London", timeZone: "Europe/London" },
  { city: "Tokyo", timeZone: "Asia/Tokyo" },
  { city: "Sydney", timeZone: "Australia/Sydney" },
];

function getClockEntries(date = new Date()) {
  return WORLD_CITIES.map(({ city, timeZone }) => ({
    city,
    timeZone,
    time: new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone,
      hour12: false,
    }).format(date),
  }));
}

function formatWorldClock(date = new Date()) {
  return getClockEntries(date)
    .map(({ city, time }) => `${city.padEnd(10)} ${time}`)
    .join("\n");
}

if (require.main === module) {
  console.log("World Clock");
  console.log("-----------");
  console.log(formatWorldClock());
}

module.exports = { WORLD_CITIES, getClockEntries, formatWorldClock };
