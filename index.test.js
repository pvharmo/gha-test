const test = require("node:test");
const assert = require("node:assert/strict");
const { formatWorldClock } = require("./index");

test("formatWorldClock includes configured cities", () => {
  const output = formatWorldClock(new Date("2026-01-01T00:00:00.000Z"));

  assert.match(output, /^UTC\s+/m);
  assert.match(output, /^New York\s+/m);
  assert.match(output, /^London\s+/m);
  assert.match(output, /^Tokyo\s+/m);
  assert.match(output, /^Sydney\s+/m);
});
