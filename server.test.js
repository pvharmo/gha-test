const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("./server");

async function withServer(run) {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  try {
    const { port } = server.address();
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test("GET /api/clocks returns clock entries as JSON", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/clocks`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /application\/json/);

    const entries = await res.json();
    assert.ok(Array.isArray(entries) && entries.length > 0);
    assert.ok(entries.some((entry) => entry.city === "Tokyo"));
    for (const entry of entries) {
      assert.equal(typeof entry.city, "string");
      assert.equal(typeof entry.timeZone, "string");
      assert.equal(typeof entry.time, "string");
    }
  });
});

test("GET / serves the world clock page", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /text\/html/);
    assert.match(await res.text(), /World Clock/);
  });
});

test("GET /missing returns 404", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/missing`);
    assert.equal(res.status, 404);
  });
});
