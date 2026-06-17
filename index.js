const WORLD_CITIES = [
  { city: "UTC", timeZone: "UTC" },
  { city: "New York", timeZone: "America/New_York" },
  { city: "London", timeZone: "Europe/London" },
  { city: "Tokyo", timeZone: "Asia/Tokyo" },
  { city: "Sydney", timeZone: "Australia/Sydney" },
];

function formatWorldClock(date = new Date()) {
  return WORLD_CITIES.map(({ city, timeZone }) => {
    const time = new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone,
      hour12: false,
    }).format(date);
    return `${city.padEnd(10)} ${time}`;
  }).join("\n");
}

if (require.main === module) {
  console.log("World Clock");
  console.log("-----------");
  console.log(formatWorldClock());
}

module.exports = { formatWorldClock };
