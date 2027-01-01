const DOMAIN = "anycubic_print_manager",
  TAG = "anycubic-print-manager-card";
const escape = (s) =>
  String(s ?? "").replace(/[<>"'&]/g, (c) => `&#${c.charCodeAt(0)};`);
const number = (v) => (Number.isFinite(v) ? Math.round(v) : "–");
// Entity attributes can retain the previous session's values after power-off.
const connected = (v) => v.plug_state !== "off" && v.online === true;
function spoolColor(value) {
  if (
    Array.isArray(value) &&
    value.length === 3 &&
    value.every((n) => Number.isInteger(n) && n >= 0 && n <= 255)
  ) {
    return "#" + value.map((n) => n.toString(16).padStart(2, "0")).join("");
  }
  if (typeof value === "string" && /^#?[\da-f]{6}$/i.test(value))
    return "#" + value.replace("#", "");
  return "#a6b0bd";
}
const duration = (m) =>
  m > 0
    ? [
        Math.floor(m / 60) ? `${Math.floor(m / 60)} h` : "",
        m % 60 ? `${m % 60} min` : "",
      ]
        .filter(Boolean)
        .join(" ")
    : "–";
const compatibleEntity = (s) =>
  s?.attributes?.apm_api === 1 && s.state !== "unavailable";
const flags = [
  "auto_leveling",
  "ai_detect",
  "flow_calibration",
  "vibration_compensation",
  "camera_timelapse",
];
const labels = {
  auto_leveling: ["Auto leveling", "Livellamento automatico"],
  ai_detect: ["AI detection", "Rilevamento IA"],
  flow_calibration: ["Flow calibration", "Calibrazione flusso"],
  vibration_compensation: [
    "Vibration compensation",
    "Compensazione vibrazioni",
  ],
  camera_timelapse: ["Timelapse", "Timelapse"],
  power_off: ["Switch off after cooling¹", "Spegni a freddo¹"],
  scheduled: ["Scheduled", "Prenotata"],
  powering: ["Powering on", "Accensione"],
  preparing: ["Preparing", "Preparazione"],
  uploading: ["Uploading to Cloud", "Caricamento su Cloud"],
  sending: ["Submitting", "Invio"],
  monitoring: ["Monitoring", "Monitoraggio"],
  cooling: ["Cooling", "Raffreddamento"],
  completed: ["Cycle finished", "Ciclo concluso"],
  failed: ["Start failed", "Avvio fallito"],
  uncertain: ["Verify printer", "Controlla la stampante"],
  interrupted: ["Interrupted", "Interrotta"],
  expired: ["Missed", "Scaduta"],
  cancelled: ["Cancelled", "Annullata"],
  now: ["Now", "Subito"],
  power: ["Power on at", "Accendi alle"],
  print: ["Print from", "Stampa dalle"],
  finish: ["Finish by", "Fine prevista"],
  queued: ["Awaiting confirmation", "Da confermare"],
  plan: ["New print", "Nuova stampa"],
  library: ["Library", "Archivio"],
  activity: ["Activity", "Attività"],
};
const active = (job) =>
  [
    "scheduled",
    "powering",
    "preparing",
    "uploading",
    "sending",
    "monitoring",
    "cooling",
  ].includes(job?.phase);
const icons = {
  printer: "M5 8V3h14v5M5 17H3V8h18v9h-2M6 14h12v7H6zM17 11h1M9 17h6",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
  archive: "M3 4h18v5H3zM5 9v11h14V9M10 13h4",
  activity: "M2 12h5l3-8 4 16 3-8h5",
  plus: "M12 5v14M5 12h14",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  down: "M6 9l6 6 6-6",
  back: "M20 12H4m6-6-6 6 6 6",
  nozzle: "M6 3h12v4H6zM8 7v4l3 3h2l3-3V7M12 17v1M6 21h12",
  bed: "M3 18h18M3 21h18M7 14c4-5-4-5 0-10m5 10c4-5-4-5 0-10m5 10c4-5-4-5 0-10",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7z",
  check: "M5 12l4 4L19 6",
  upload: "M4 15v5h16v-5M12 15V3m-5 5 5-5 5 5",
  remove: "M4 6h16M9 6V3h6v3m-9 0 1 15h10l1-15M10 10v7m4-7v7",
  file: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4",
  camera: "M3 6h12v12H3zM15 10l6-3v10l-6-3",
  layers: "M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5",
  spool:
    "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M12 21h10",
  sliders:
    "M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
};
const icon = (k) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`;
const logo = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="#08786B"/><path d="M11 36 32 48 53 36v7L32 55 11 43Z" fill="#91E8CE"/><path d="M11 26 32 38 53 26v7L32 45 11 33Z" fill="#fff"/><path d="M11 22 32 10 53 22 32 34Z" fill="#fff"/><path d="m23 22 9-5 9 5-9 5Z" fill="#08786B"/></svg>`;
// Only bounded numeric bed coordinates can enter the inline drawing.
function bed(item) {
  const shape = (item.footprints || [])
    .slice(0, 8)
    .filter(
      (p) =>
        Array.isArray(p) &&
        p.length >= 3 &&
        p.length <= 512 &&
        p.every(
          (q) =>
            Array.isArray(q) &&
            q.length === 2 &&
            q.every((n) => Number.isFinite(n) && n >= 0 && n <= 250),
        ),
    );
  const lines = Array.from(
    { length: 11 },
    (_, i) => `M0 ${i * 25}h250 M${i * 25} 0v250`,
  ).join("");
  const paths = shape
    .map((p) => `<polygon points="${p.map((q) => q.join(",")).join(" ")}"/>`)
    .join("");
  return `<svg class="bed" viewBox="0 0 254 166" aria-hidden="true">
   <path d="M7 87v7l120 66 120-66v-7" fill="#7fa7a3"/>
   <g transform="matrix(.48 .264 .48 -.264 7 87)">
   <rect width="250" height="250" fill="#f3fbfa" stroke="#90b5af" stroke-width="2"/>
   <path d="${lines}" fill="none" stroke="#bcd9d6" stroke-width="1.6"/>
   <g fill="#14877b" stroke="#087467" stroke-width="3">${paths}</g>
   <g transform="translate(-13 13)" fill="#5ed5b5" stroke="#087467" stroke-width="3">${paths}</g>
   </g>${!paths ? '<text x="127" y="95" text-anchor="middle" fill="#225f58" font-size="26">?</text>' : ""}</svg>`;
}
function blank(caps) {
  return {
    enqueue: false,
    queued_id: "",
    dry_by_material: false,
    price_kg: 0,
    price_kwh: 0,
    average_watts: 0,
    ...caps?.rates,
    mode: "now",
    at: "",
    minutes: 0,
    heat: 0,
    slot: 0,
    power_off: false,
    ...Object.fromEntries(flags.map((k) => [k, true])),
  };
}
function payload(d, item, caps) {
  const out = {
    file_id: item.id,
    mode: d.mode,
    heat_seconds: caps.ace ? d.heat * 60 : 0,
    minutes: d.minutes || item.minutes,
    power_off: !!(caps.plug && d.power_off),
  };
  if (caps.ace) out.slot = d.slot;
  if (caps.planning >= 2) {
    if (d.enqueue) out.enqueue = true;
    if (d.queued_id) out.queued_id = d.queued_id;
    if (d.dry_by_material && caps.ace) out.dry_by_material = true;
    for (const k of ["price_kg", "price_kwh", "average_watts"])
      out[k] = d[k] || 0;
  }
  if (d.mode !== "now") out.at = d.at;
  for (const key of flags) out[key] = d[key];
  return out;
}
