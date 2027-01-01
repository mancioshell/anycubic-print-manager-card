const { default: assert } = await import("node:assert/strict");
const { default: test } = await import("node:test");
const { readFileSync } = await import("node:fs");
const { default: vm } = await import("node:vm");
const context = vm.createContext({
  customElements: new Map(),
  window: {},
  HTMLElement: class {},
  FormData,
  crypto: globalThis.crypto,
  AbortController,
  setTimeout,
  clearTimeout,
});
context.customElements.define = context.customElements.set;
const read = (path) => readFileSync(path, "utf8");
const src = read("dist/anycubic-print-manager-card.js");
vm.runInContext(src, context);
vm.runInContext(src, context);
const helpers = vm.runInContext(
  `(()=>{${read("src/shared.js")}\nreturn {blank,payload,flags,bed,escape,active}})()`,
  context,
);
const Card = context.customElements.get("anycubic-print-manager-card");
for (const preview of [false, true]) {
  test(`Lovelace preview=${preview} preserves the file diagram in plan and review`, () => {
    const card = Object.create(Card.prototype);
    // Lovelace sets these properties for dashboard cards and editor previews.
    card.layout = "grid";
    card.preview = preview;
    card.editMode = preview;
    card.a = {
      printer_name: "Test printer",
      caps: { compatible: true, ace: false, plug: false },
      live: {},
    };
    const file = {
      id: "fixture",
      name: "test.gcode",
      size: 12500,
      material: "PLA",
      minutes: 25,
      nozzle: 0.4,
      footprints: [
        [
          [10, 10],
          [50, 20],
          [20, 50],
        ],
      ],
    };
    card.files = [file];
    card.select(file.id);
    for (const html of [card.plan(), card.review()]) {
      assert.match(html, /test\.gcode/);
      assert.match(html, /<polygon points="10,10 50,20 20,50"/);
    }
    assert.equal(card.preview, preview);
  });
}
const stalled = () => new Promise(() => {});
function uploadFixture(stalledStage) {
  const instance = Object.create(Card.prototype);
  const file = new File(["G1 X1"], "part.gcode");
  const item = { id: "test", name: file.name, size: file.size };
  const calls = [];
  Object.assign(instance, {
    // Only the deliberately stalled stage should race a short timer.
    // The following read-back still needs a real asynchronous file digest.
    request(stage, run, ms) {
      return Card.prototype.request.call(
        this,
        stage,
        run,
        stage === stalledStage ? 1 : ms,
      );
    },
    files: [],
    config: { entity: "sensor.manager" },
    generation: 1,
    page: "library",
    render() {},
    h: {
      async fetchWithAuth() {
        calls.push("post");
        return { ok: true, json: async () => ({ file_id: "upload" }) };
      },
    },
  });
  return { instance, file, item, calls };
}
test("archive response opens preview without a second request or duplicate", async () => {
  const { instance, file, item, calls } = uploadFixture();
  instance.files = [item];
  instance.service = async (action) => {
    calls.push(action);
    return { file: item };
  };
  await instance.action("import", file);
  assert.deepEqual(calls, ["post", "archive"]);
  assert.equal(instance.page, "plan");
  assert.equal(instance.file.id, item.id);
  assert.equal(instance.files.length, 1);
  assert.equal(instance.busy, false);
});
test("a missing acknowledgement triggers one read and no second upload", async () => {
  const { instance, file, item, calls } = uploadFixture("archive");
  item.id = (await import("node:crypto"))
    .createHash("sha256")
    .update("G1 X1")
    .digest("hex");
  instance.service = async (action) => {
    calls.push(action);
    if (action === "archive") return stalled();
    return { files: [item] };
  };
  await instance.action("import", file);
  assert.deepEqual(calls, ["post", "archive", "status"]);
  assert.equal(instance.file.id, item.id);
  assert.equal(instance.busy, false);
});
test("a different file with the same name and size cannot be selected by recovery", async () => {
  const { instance, file, item } = uploadFixture();
  instance.service = async (action) => {
    if (action === "archive") throw Error("Connection lost");
    return { files: [item] };
  };
  await instance.action("import", file);
  assert.equal(instance.page, "library");
  assert(!instance.file);
  assert(instance.error);
  assert.equal(instance.busy, false);
});
test("timeout on the initial archive read unlocks the card and permits refresh", async () => {
  const { instance, item } = uploadFixture("status");
  instance.service = stalled;
  await instance.action("refresh");
  assert.match(instance.error, /No reply/);
  assert.equal(instance.busy, false);
  instance.service = async () => ({ files: [item] });
  await instance.action("refresh");
  assert.equal(instance.error, "");
  assert.equal(instance.files.length, 1);
});
test("a hanging upload response body cannot start a late archive request", async () => {
  const { instance, file, calls } = uploadFixture("upload");
  let finish;
  instance.h.fetchWithAuth = async () => ({
    ok: true,
    json: () =>
      new Promise((resolve) => {
        finish = resolve;
      }),
  });
  instance.service = async (action) => calls.push(action);
  await instance.action("import", file);
  assert.equal(instance.busy, false);
  assert(instance.error);
  finish({ file_id: "late" });
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(calls, []);
});
test("both upload views keep the native file picker hidden", () => {
  const instance = Object.create(Card.prototype);
  instance.a = { caps: {} };
  instance.files = [];
  for (const html of [instance.plan(), instance.library()]) {
    assert.equal(html.match(/data-action="upload"/g)?.length, 1);
    assert.equal(html.match(/<input type="file"/g)?.length, 1);
    assert.match(html, /<input type="file"[^>]* hidden>/);
  }
  // A display rule on all non-checkbox inputs overrides the hidden attribute.
  const css = read("src/card.css");
  assert.doesNotMatch(
    css,
    /input:not\(\[type="checkbox"\]\)\s*\{[^}]*display:\s*block/,
  );
});
test("ACE RGB and hex colors are accepted, unsafe values are ignored", () => {
  const instance = Object.create(Card.prototype);
  instance.draft = helpers.blank();
  instance.a = {
    caps: { ace: true },
    live: {
      online: false,
      slots: [
        [0, 68, 255],
        "ab2300",
        [300, 3, 5],
        "#abcdef;background:red",
      ].map((color, i) => ({ slot: i + 1, color })),
    },
  };
  const slots = instance.slots();
  assert.match(slots, /--filament:#0044ff/);
  assert.match(slots, /--filament:#ab2300/);
  assert.equal(slots.match(/--filament:#a6b0bd/g).length, 2);
  assert.match(slots, /Last known slots/);
  assert(!slots.includes("background:red"));
});
test("switch off overrides cached temperatures without hiding meter data", () => {
  const instance = Object.create(Card.prototype);
  instance.config = {};
  instance.a = {
    caps: { ace: true, power_meter: "sensor.meter" },
    live: { online: true, plug_state: "off", ace_temp: 47, watts: 0 },
  };
  const header = instance.header();
  assert.match(header, />Off</);
  assert(!header.includes("<b>47 "));
  assert(header.includes("<b>0 <em>W"));
  instance.a.live.plug_state = "on";
  assert(instance.header().includes("<b>47 "));
});
test("registers once and selects only manager sensors", () => {
  assert.equal(context.window.customCards.length, 1);
  assert.equal(
    Card.getStubConfig({
      states: {
        "sensor.a": { attributes: {} },
        "sensor.b": { attributes: { apm_api: 1 } },
      },
    }).entity,
    "sensor.b",
  );
  assert.equal(
    Card.getConfigForm().schema[0].selector.entity.filter.integration,
    "anycubic_print_manager",
  );
});
test("all five flags true and separate confirmation", () => {
  const d = helpers.blank();
  const params = helpers.payload(d, { id: "1", minutes: 95 }, { ace: false });
  assert.equal(helpers.flags.length, 5);
  assert(helpers.flags.every((k) => params[k] === true));
  assert(!params.confirmed && !params.at && !params.slot && !params.power_off);
  assert.equal(params.minutes, 95);
});
test("external spool cannot inherit ACE or power controls", () => {
  const d = { ...helpers.blank(), slot: 4, heat: 60, power_off: true };
  const p = helpers.payload(
    d,
    { id: "1", minutes: 95 },
    { ace: false, plug: false },
  );
  assert.equal(p.heat_seconds, 0);
  assert.equal(p.power_off, false);
  assert(!("slot" in p));
});
test("scheduled data and units", () => {
  const d = {
    ...helpers.blank(),
    mode: "power",
    at: "2032-04-04T06:00",
    slot: 2,
    heat: 35,
    ai_detect: false,
  };
  const p = helpers.payload(
    d,
    { id: "1", minutes: 95 },
    { ace: true, plug: true },
  );
  assert.equal(p.heat_seconds, 2100);
  assert.equal(p.at, d.at);
  assert.equal(p.slot, 2);
  assert.equal(p.ai_detect, false);
});
test("filenames and malformed outlines cannot insert markup", () => {
  assert(!helpers.escape('"><img>').includes("<"));
  assert(
    !helpers
      .bed({
        footprints: [
          [
            [1, 5],
            [2, 3],
            ["<script>", 1],
          ],
        ],
      })
      .includes("<script>"),
  );
});
test("call_service carries the specific manager and requests a reply", async () => {
  const instance = Object.create(Card.prototype);
  instance.config = { entity: "sensor.manager" };
  instance.h = {
    callWS: async (req) => {
      assert.equal(req.service_data.printer, "sensor.manager");
      assert.equal(req.domain, "anycubic_print_manager");
      assert.equal(req.type, "call_service");
      assert.equal(req.return_response, true);
      return { response: { ok: true } };
    },
  };
  assert.equal((await instance.service("status")).ok, true);
});

test("new fields are sent only to a planning-aware manager", () => {
  const d = {
    ...helpers.blank({ rates: { price_kg: 22 } }),
    mode: "print",
    at: "2032-01-02T18:00",
    slot: 2,
    heat: 60,
    enqueue: true,
    dry_by_material: true,
  };
  const file = { id: "f", minutes: 70 };
  const data = helpers.payload(d, file, { planning: 2, ace: true });
  assert.equal(data.price_kg, 22);
  assert.equal(data.enqueue, true);
  assert.equal(data.dry_by_material, true);
  assert.equal(data.mode, "print");
  assert.equal(data.heat_seconds, 3600);
  assert.equal(data.confirmed, undefined);
  assert.equal(helpers.payload(d, file, { ace: true }).enqueue, undefined);
});
test("the planner offers only start modes with and without a switch", () => {
  const c = Object.create(Card.prototype);
  c.files = [{ id: "f", name: "sample.gcode", size: 1000, minutes: 120 }];
  for (const plug of [true, false]) {
    c.a = { caps: { planning: 2, plug }, live: {} };
    c.select("f");
    const modes = Array.from(
      c.plan().matchAll(/data-action="mode" data-value="([^"]+)"/g),
      (m) => m[1],
    );
    assert.deepEqual(
      modes,
      plug ? ["now", "power", "print"] : ["now", "print"],
    );
  }
});
test("a legacy queue entry uses the original earliest print time in the HA zone", () => {
  const c = Object.create(Card.prototype);
  c.files = [{ id: "f" }];
  c.a = { caps: { planning: 2 }, zone: "Europe/Rome" };
  const old = {
    id: "old",
    file_id: "f",
    mode: "finish",
    at: "2032-01-02T18:00",
    not_before: Date.parse("2032-01-02T14:17:00Z") / 1000,
    minutes: 163,
  };
  c.queue = [old];
  c.loadJob("old");
  assert.equal(c.draft.mode, "print");
  assert.equal(c.draft.at, "2032-01-02T15:17");
  assert.equal(old.at, "2032-01-02T18:00");
  assert.equal(c.draft.confirmed, undefined);
  delete old.not_before;
  c.loadJob("old");
  assert.equal(c.draft.at, "");
});
test("reviewing a queued file keeps options, never carries the old confirmation", () => {
  const c = Object.create(Card.prototype);
  c.files = [{ id: "file" }];
  c.a = { caps: { planning: 2, ace: true }, job: null };
  c.queue = [
    {
      file_id: "file",
      id: "queued",
      options: { ai_detect: false },
      heat: 3600,
      slot: 4,
      mode: "print",
      at: "2032-01-02T08:00",
      minutes: 80,
    },
  ];
  c.loadJob("queued");
  assert.equal(c.draft.queued_id, "queued");
  assert.equal(c.draft.ai_detect, false);
  assert.equal(c.draft.confirmed, undefined);
  assert.equal(c.draft.heat, 60);
  assert.equal(c.page, "plan");
  c.a.job = { phase: "monitoring" };
  c.loadJob("queued");
  assert(c.draft.enqueue);
  c.select("file");
  assert(!c.draft.queued_id);
});
test("viewer is opt-in and accepts only an external camera domain", () => {
  const c = Object.create(Card.prototype);
  c.config = { external_camera: "switch.demo" };
  c.a = { caps: { cloud_camera: true }, live: { online: true } };
  assert(c.hasCloud);
  assert.equal(c.external, null);
  assert.match(c.header(), /data-action="camera"/);
  assert.doesNotMatch(
    c.header(),
    /camera_session|<video|<anycubic-printercard/,
  );
  c.config = { external_camera: "camera.demo", hide_cloud_camera: true };
  assert.equal(c.external, "camera.demo");
  assert(!c.hasCloud);
});
test("history escapes names and distinguishes missing costs", () => {
  const c = Object.create(Card.prototype);
  c.a = { zone: "Europe/Rome" };
  c.files = [];
  c.history = [
    {
      name: "<svg>",
      phase: "failed",
      changed: 1,
      reason: "<img>",
      cost: { currency: "EUR", filament: 3.27 },
    },
  ];
  const text = c.jobs();
  assert.doesNotMatch(text, /<svg>|<img>|Total/);
  assert.match(text, /3.27 EUR/);
});
