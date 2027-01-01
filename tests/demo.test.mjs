const { default: test } = await import("node:test");
const { default: assert } = await import("node:assert/strict");
const { readFileSync } = await import("node:fs");
const { runInNewContext } = await import("node:vm");
const read = (path) => readFileSync(path, "utf8");

function demo() {
  const nodes = Object.fromEntries(
    [
      "lang",
      "device",
      "notice",
      "hint",
      "manager",
      "cardLink",
      "reset",
      "theme",
      "context",
      "mount",
      "step",
      "stepper",
      "simulation",
    ].map((k) => [k, { setAttribute() {} }]),
  );
  nodes.device = { value: "all", options: [{}, {}], setAttribute() {} };
  const card = { action() {}, setConfig() {}, render() {} };
  nodes.mount.replaceChildren = () => (card.isConnected = true);
  runInNewContext(read("demo/demo.js"), {
    document: {
      getElementById: (id) => nodes[id],
      documentElement: {},
      body: { classList: { contains: () => false } },
      createElement: () => card,
    },
    navigator: { language: "en" },
    location: { search: "?lang=it", protocol: "https:" },
    URLSearchParams,
    structuredClone,
    setTimeout() {},
  });
  const call = async (service, args = {}) =>
    (await card.hass.callWS({ service, service_data: args })).response;
  return { card, nodes, call };
}

test("simulator has no live connection and only uses local file metadata", async () => {
  const html = read("demo/index.html");
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
  const { card, nodes, call } = demo();
  assert.equal(nodes.lang.value, "it");
  const file = {
    name: "sample.gcode",
    size: 15,
    get data() {
      throw Error("Read file contents");
    },
  };
  await card.hass.fetchWithAuth("", { body: { get: () => file } });
  assert.equal((await call("archive")).file.name, "sample.gcode");
  await card.action("camera");
  assert.match(card.error, /disattivato/);
});

test("stepping through a simulated print never starts a queued job", async () => {
  const { nodes, call } = demo();
  const { files } = await call("status");
  const p = { file_id: files[0].id, mode: "now", minutes: 60, heat_seconds: 0 };
  await call("preview", p);
  assert.equal((await call("status")).job, null);
  await call("schedule", { ...p, enqueue: true });
  assert.equal(nodes.stepper.hidden, true);
  await call("schedule", { ...p, file_id: files[1].id });
  for (const phase of ["preparing", "monitoring", "completed"]) {
    await nodes.step.onclick();
    assert.equal((await call("status")).job.phase, phase);
  }
  const state = await call("status");
  assert.equal(state.history.length, 1);
  assert.equal(state.queue.length, 1);
  assert.equal(nodes.stepper.hidden, true);
});
