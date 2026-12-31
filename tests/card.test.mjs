const { default: assert } = await import("node:assert/strict");
const { default: test } = await import("node:test");
const { readFileSync } = await import("node:fs");
const { default: vm } = await import("node:vm");
const context = vm.createContext({
  customElements: new Map(),
  window: {},
  HTMLElement: class {},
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
  assert.doesNotMatch(css, /input:not\(\[type="checkbox"\]\)\s*\{[^}]*display:\s*block/);
});
test("ACE RGB and hex colors are accepted, unsafe values are ignored", () => {
  const instance = Object.create(Card.prototype);
  instance.draft = helpers.blank();
  instance.a = {
    caps: { ace: true },
    live: {
      online: false,
      slots: [[0, 68, 255], "ab2300", [300, 3, 5], "#abcdef;background:red"]
        .map((color, i) => ({ slot: i + 1, color })),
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
