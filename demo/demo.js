const $ = (id) => document.getElementById(id);
const language = new URLSearchParams(location.search).get("lang");
$("lang").value = ["it", "en"].includes(language)
  ? language
  : navigator.language.startsWith("it") || location.protocol === "file:"
    ? "it"
    : "en";
function theme() {
  const dark = document.body.classList.contains("dark");
  $("theme").setAttribute("aria-pressed", String(dark));
  $("theme").setAttribute(
    "aria-label",
    $("lang").value === "it" ? "Tema scuro" : "Dark mode",
  );
}
function boot() {
  const full = $("device").value === "all",
    it = $("lang").value === "it";
  document.documentElement.lang = it ? "it" : "en";
  const t = (en, italian) => (it ? italian : en);
  document.title =
    "Anycubic Print Manager · " + t("Interactive demo", "Demo interattiva");
  $("hint").textContent = t(
    "Try scheduling a print with a sample file.",
    "Prova a pianificare una stampa con un file di esempio.",
  );
  $("notice").textContent = t(
    "Simulation only. Files stay in this browser. No printer connection.",
    "Solo simulazione. I file restano nel browser. Nessun collegamento alla stampante.",
  );
  $("context").textContent = t(
    "Changing the language or hardware resets the demo.",
    "Cambiando lingua o configurazione la demo riparte.",
  );
  $("manager").textContent = t("Integration", "Integrazione");
  $("cardLink").textContent = t("Dashboard card", "Scheda");
  $("lang").setAttribute("aria-label", t("Language", "Lingua"));
  $("reset").textContent = t("Reset", "Ricomincia");
  $("device").setAttribute(
    "aria-label",
    t("Printer setup", "Configurazione stampante"),
  );
  $("device").options[0].textContent = t(
    "Kobra S1 + ACE + Plug",
    "Kobra S1 + ACE + Presa",
  );
  $("device").options[1].textContent = t(
    "Kobra S1 · External spool",
    "Kobra S1 · Bobina esterna",
  );
  $("stepper").hidden = true;
  theme();
  const entity = "sensor.demo",
    card = document.createElement("anycubic-print-manager-card");
  const fixtures = [
    {
      name: "Organizer_modulare.gcode",
      minutes: 137,
      grams: 86.4,
      layers: 165,
      size: 12300000,
      footprints: [
        [
          [28, 32],
          [114, 32],
          [121, 39],
          [121, 207],
          [114, 214],
          [28, 214],
          [21, 207],
          [21, 39],
        ],
        [
          [140, 32],
          [217, 32],
          [224, 39],
          [224, 105],
          [217, 112],
          [140, 112],
          [133, 105],
          [133, 39],
        ],
        [
          [140, 126],
          [217, 126],
          [224, 133],
          [224, 207],
          [217, 214],
          [140, 214],
          [133, 207],
          [133, 133],
        ],
      ],
    },
    {
      name: "Supporto.gcode",
      minutes: 48,
      grams: 23.2,
      layers: 83,
      size: 3200000,
      footprints: [
        [
          [35, 85],
          [215, 85],
          [215, 165],
          [35, 165],
        ],
      ],
    },
    {
      name: "Portalampada.gcode",
      minutes: 98,
      grams: 61.5,
      layers: 215,
      size: 6400000,
      footprints: [
        Array.from({ length: 36 }, (_, i) => [
          125 + 85 * Math.cos((i * Math.PI) / 18),
          125 + 85 * Math.sin((i * Math.PI) / 18),
        ]),
      ],
    },
  ].map((x, i) => ({
    ...x,
    material: "PLA",
    model: "kobra_s1",
    nozzle: 0.4,
    id: String(i + 1).repeat(64),
  }));
  const attributes = {
    apm_api: 1,
    printer_name: it ? "Kobra S1 · Studio" : "Kobra S1 · Workshop",
    zone: "Europe/Rome",
    caps: {
      model: "kobra_s1",
      planning: 2,
      cloud_camera: full,
      drying_minutes: { PLA: 120 },
      currency: "EUR",
      rates: { price_kg: 22, price_kwh: 0.3, average_watts: 140 },
      ace: full,
      plug: full,
      compatible: true,
      cloud_version: "0.5.7-beta.5",
      nozzle: 0.4,
      profiles: { PLA: 45 },
      presets: [{ temperature: 45, minutes: 720 }],
      power_meter: full ? "sensor.demo_w" : null,
    },
    live: {
      online: true,
      busy: false,
      plug_state: full ? "on" : null,
      watts: 18,
      nozzle_temp: 24,
      bed_temp: 22,
      ace_temp: 26,
      slots: ["#fdfaf0", "#EE8958", "#51b1b1", "#273039"].map((color, i) => ({
        slot: i + 1,
        color,
        material_type: i === 2 ? "PETG" : "PLA",
        spool_loaded: true,
        consumables_percent: [84, 52, 93, 76][i],
      })),
    },
    job: null,
    queue: [],
    history: [],
  };
  let id = 4,
    upload;
  const hass = {
    states: { [entity]: { attributes, state: "idle" } },
    user: { id: "demo", is_admin: true },
    locale: { language: $("lang").value },
    themes: { darkMode: document.body.classList.contains("dark") },
    async fetchWithAuth(_, opts) {
      const { name, size } = opts.body.get("file");
      upload = { name, size };
      return { ok: true, json: async () => ({ file_id: "demo" }) };
    },
    async callWS({ service, service_data: p }) {
      if (service === "archive") {
        const file = {
          ...fixtures[0],
          name: upload.name,
          size: upload.size,
          id: String(id++).padStart(64, "0"),
          minutes: 36,
          grams: 14,
          material: "PLA",
          nozzle: 0.4,
          model: "kobra_s1",
          footprints: [],
        };
        fixtures.unshift(file);
        return { response: { file } };
      }
      if (service === "remove") {
        const index = fixtures.findIndex((f) => f.id === p.file_id);
        if (index !== -1) fixtures.splice(index, 1);
      }
      if (service === "schedule" || service === "preview") {
        const now = Date.now() / 1000;
        const time = p.mode === "now" ? now : Date.parse(p.at + "Z") / 1000;
        const parts = new Intl.DateTimeFormat("sv-SE", {
          timeZone: attributes.zone,
          dateStyle: "short",
          timeStyle: "medium",
        }).format(new Date(time * 1000));
        const target =
          p.mode === "now"
            ? now
            : 2 * time - Date.parse(parts.replace(" ", "T") + "Z") / 1000;
        const timed = p.mode === "print";
        const first = target;
        const start = first - (timed ? 300 + p.heat_seconds : 0);
        if (start < now)
          throw Error(
            it ? "Scegli un orario futuro." : "Choose a future time.",
          );
        if (p.slot === 3)
          throw Error(it ? "Filamento non compatibile." : "Filament mismatch.");
        const item = fixtures.find((f) => f.id === p.file_id);
        const kwh =
          (p.average_watts * (p.minutes + p.heat_seconds / 60)) / 60000;
        const energy = p.price_kwh && kwh ? p.price_kwh * kwh : null;
        const filament = p.price_kg ? (item.grams * p.price_kg) / 1000 : null;
        const plan = {
          ...p,
          name: fixtures.find((f) => f.id === p.file_id).name,
          id: "demo" + id++,
          options: Object.fromEntries(
            [
              "auto_leveling",
              "ai_detect",
              "flow_calibration",
              "vibration_compensation",
              "camera_timelapse",
            ].map((key) => [key, p[key]]),
          ),
          rates: {
            price_kg: p.price_kg,
            price_kwh: p.price_kwh,
            average_watts: p.average_watts,
          },
          start,
          not_before: timed ? first : null,
          estimated_end:
            (timed ? first : start + 300 + p.heat_seconds) + p.minutes * 60,
          cost: {
            energy,
            kwh: kwh || null,
            filament,
            total: filament && energy ? filament + energy : null,
            currency: "EUR",
          },
          preset: p.heat_seconds ? attributes.caps.presets[0] : null,
          heat: p.heat_seconds,
          phase: "scheduled",
          changed: now,
        };
        if (service === "preview") return { response: { plan } };
        const rest = attributes.queue.filter((j) => j.id !== p.queued_id);
        if (p.enqueue) {
          if (rest.length >= 25) throw Error(t("Queue full.", "Coda piena."));
          if (
            rest.some(
              (j) =>
                j.file_id === p.file_id && j.mode === p.mode && j.at === p.at,
            )
          )
            throw Error(
              t("This plan is already queued.", "Questo piano è già in coda."),
            );
          rest.push({ ...plan, phase: "queued" });
        } else attributes.job = plan;
        attributes.queue = rest.sort((a, b) => a.start - b.start);
        updateStep();
      }
      if (service === "cancel") {
        const job =
          attributes.queue.find((j) => j.id === p.job_id) ||
          (attributes.job?.id === p.job_id &&
          attributes.job.phase === "scheduled"
            ? attributes.job
            : null);
        if (job) {
          job.phase = "cancelled";
          job.changed = Date.now() / 1000;
          attributes.history.unshift(job);
          attributes.history.length = Math.min(100, attributes.history.length);
        }
        attributes.queue = attributes.queue.filter((j) => j !== job);
        updateStep();
      }
      return { response: structuredClone({ ...attributes, files: fixtures }) };
    },
  };
  // Time advances only on a demo button click. No queue entry is auto-released.
  function updateStep() {
    if (!card.isConnected) return;
    const phase = attributes.job?.phase;
    const labels = {
      scheduled: [
        t("Simulation · Booked", "Simulazione · Prenotata"),
        t("Simulate preparation", "Simula preparazione"),
      ],
      preparing: [
        t("Simulation · Preparing", "Simulazione · Preparazione"),
        t("Simulate printing", "Simula stampa"),
      ],
      monitoring: [
        t("Simulation · Printing", "Simulazione · Stampa"),
        t("Finish simulation", "Concludi simulazione"),
      ],
    }[phase];
    $("stepper").hidden = !labels;
    if (labels) {
      $("simulation").textContent = labels[0];
      $("step").textContent = labels[1];
    }
  }
  $("step").onclick = async () => {
    const j = attributes.job;
    if (!j || card.busy) return;
    const next = {
      scheduled: "preparing",
      preparing: "monitoring",
      monitoring: "completed",
    }[j.phase];
    if (!next) return;
    j.phase = next;
    j.changed = Date.now() / 1000;
    const printing = next === "monitoring",
      done = next === "completed";
    Object.assign(attributes.live, {
      busy: printing,
      progress: printing ? 62 : null,
      watts: printing ? 145 : done ? 18 : 70,
      nozzle_temp: printing ? 215 : 24,
      bed_temp: printing ? 60 : 22,
      ace_temp: j.heat && !done ? 45 : 26,
    });
    if (done) attributes.history = [j, ...attributes.history].slice(0, 100);
    updateStep();
    card.page = "activity";
    await card.action("refresh");
  };
  // Never load the real camera player or a network resource in this fixture.
  card.action = new Proxy(card.action, {
    apply(fn, self, args) {
      if (args[0] === "camera") {
        self.error = it
          ? "Il video in diretta è disattivato nella demo."
          : "Live video is disabled in this demo.";
        return self.render();
      }
      return Reflect.apply(fn, self, args);
    },
  });
  card.layout = "grid";
  card.preview = false;
  card.editMode = false;
  $("mount").replaceChildren(card);
  card.hass = hass;
  card.setConfig({ entity });
  // Let the mock archive read settle before filling the sample booking.
  setTimeout(() => {
    if (!card.isConnected || !card.file || !full) return;
    const today = new Intl.DateTimeFormat("sv-SE", {
      timeZone: attributes.zone,
    }).format(new Date());
    const tomorrow = new Date(Date.parse(today + "T00:00:00Z") + 86400000)
      .toISOString()
      .slice(0, 10);
    Object.assign(card.draft, {
      slot: 4,
      mode: "print",
      at: tomorrow + "T08:00",
      heat: 120,
    });
    card.render();
  }, 0);
}
$("theme").onclick = () => {
  document.body.classList.toggle("dark");
  theme();
  const card = $("mount").firstElementChild;
  card.h.themes.darkMode = document.body.classList.contains("dark");
  card.shadowRoot
    .querySelector("ha-card")
    ?.classList.toggle("dark", card.h.themes.darkMode);
};
$("lang").onchange = $("device").onchange = $("reset").onclick = boot;
boot();
