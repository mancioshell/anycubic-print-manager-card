/* Anycubic Print Manager Card | GPL-3.0-only */
(()=>{
"use strict";
const styles = ":host {\n  display: block;\n  min-width: 0;\n}\nha-card,\n.viewer {\n  --fg: #1a3035;\n  --mute: #536a71;\n  --line: #dce6e6;\n  --surface: #fff;\n  --soft: #f3f7f7;\n  --green: #006f62;\n  --wash: #e1f6ef;\n  --warn: #a6342b;\n  --red: #fff2eb;\n  display: block;\n  container-type: inline-size;\n  font: 14px/1.45 var(--primary-font-family, system-ui, sans-serif);\n  color: var(--fg);\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--ha-card-border-radius, 21px);\n  box-shadow: 0 6px 24px #0e42390a;\n  overflow: hidden;\n  font-variant-numeric: tabular-nums;\n}\nha-card.dark,\n.viewer.dark {\n  --fg: #edf6f6;\n  --surface: #172428;\n  --mute: #acc2c4;\n  --soft: #203337;\n  --line: #30474b;\n  --green: #73e0c3;\n  --wash: #143e38;\n  --warn: #ffada2;\n  --red: #4a2929;\n  color-scheme: dark;\n}\n* {\n  box-sizing: border-box;\n}\nbutton,\ninput {\n  font: inherit;\n  color: inherit;\n  min-width: 0;\n  max-width: 100%;\n}\nbutton,\nsummary,\n.line,\nheader,\n.metrics,\nnav,\n.modes,\n.slots,\n.preview,\n.chip,\n.consent {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n}\nbutton,\nsummary {\n  border: 0;\n  background: transparent;\n  cursor: pointer;\n  font-weight: 600;\n  justify-content: center;\n  line-height: 1.3;\n}\nbutton {\n  border-radius: 10px;\n  padding: 9px;\n  min-height: 38px;\n  transition: background 0.16s;\n}\nbutton:hover:not(:disabled),\nsummary:hover {\n  background: var(--soft);\n}\nbutton:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\nbutton:focus-visible,\nsummary:focus-visible,\ninput:focus-visible {\n  outline: 2px solid var(--green);\n  outline-offset: -2px;\n}\n.grow {\n  flex: 1;\n  min-width: 0;\n}\nh2,\nh3,\nh4,\np {\n  margin: 0;\n  overflow-wrap: anywhere;\n}\nh2 {\n  font-size: 21px;\n  letter-spacing: -0.7px;\n  line-height: 1.25;\n}\nh3 {\n  font-size: 16px;\n  letter-spacing: -0.3px;\n}\nh4 {\n  font-size: 14px;\n  font-weight: 650;\n}\np,\nem,\n.muted,\nlabel,\nsmall,\n.metrics span {\n  color: var(--mute);\n}\np {\n  font-size: 13px;\n  margin: 6px 0 12px;\n}\nsmall {\n  font-size: 10px;\n  font-weight: 750;\n  letter-spacing: 1.4px;\n}\nem {\n  display: block;\n  font-size: 12px;\n  font-style: normal;\n  font-weight: 450;\n}\nstrong,\n.link {\n  color: var(--green);\n}\n.icon {\n  width: 18px;\n  height: 18px;\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1.8;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  flex: none;\n}\nheader {\n  padding: 21px 23px 16px;\n  gap: 12px;\n}\n.logo {\n  width: 44px;\n  display: grid;\n  flex: none;\n}\n.chip {\n  padding: 6px 11px;\n  background: var(--soft);\n  border-radius: 30px;\n  font-weight: 600;\n  font-size: 12px;\n  gap: 7px;\n}\n.chip i {\n  height: 7px;\n  width: 7px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.green {\n  color: var(--green);\n  background: var(--wash);\n}\n.metrics {\n  margin: 0 22px 10px;\n  padding: 14px 0;\n  border-radius: 13px;\n  background: var(--soft);\n  gap: 0;\n}\n.metrics div {\n  display: grid;\n  flex: 1;\n  grid-template-columns: auto auto;\n  align-items: center;\n  column-gap: 8px;\n  justify-content: center;\n}\n.metrics div + div {\n  border-left: 1px solid var(--line);\n}\n.metrics .icon {\n  grid-row: span 2;\n  color: var(--green);\n  height: 22px;\n  width: 22px;\n}\n.metrics span {\n  font-size: 12px;\n}\n.metrics b {\n  font-size: 17px;\n}\n.metrics em {\n  display: inline;\n}\nnav {\n  gap: 0;\n  padding: 0 16px;\n  border-bottom: 1px solid var(--line);\n}\nnav button {\n  flex: 1;\n  min-height: 48px;\n  color: var(--mute);\n  border-bottom: 3px solid transparent;\n  border-radius: 0;\n  font-size: 14px;\n}\nnav button.current {\n  color: var(--green);\n  border-color: var(--green);\n}\nsup {\n  background: var(--soft);\n  padding: 2px 6px;\n  border-radius: 6px;\n  font-size: 11px;\n}\nmain {\n  padding: 18px 22px 22px;\n}\n.columns {\n  display: grid;\n  gap: 20px;\n  grid-template-columns: minmax(0, 1fr);\n}\n.columns > div > h4,\n.columns > div > .line {\n  min-height: 34px;\n  display: flex;\n  align-items: center;\n}\n.link {\n  padding: 4px 6px;\n  min-height: 30px;\n  font-size: 13px;\n}\n.preview {\n  margin: 7px 0 13px;\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  overflow: hidden;\n  gap: 0;\n}\n.plate {\n  width: 34%;\n  align-self: stretch;\n  background:\n    radial-gradient(#91bdb744 0.85px, transparent 1px) 0 0/10px 10px,\n    #e6f4f1;\n  display: grid;\n  align-content: center;\n  justify-items: center;\n  padding: 7px;\n}\n.plate small {\n  font-size: 9px;\n  color: #42736b;\n}\n.bed {\n  width: 100%;\n  max-width: 158px;\n}\n.info {\n  padding: 14px;\n}\n.info h3 {\n  margin: 4px 0;\n}\n.info small {\n  letter-spacing: 1px;\n}\n.muted {\n  font-size: 12px;\n}\n.filemeta {\n  font-weight: 620;\n  gap: 5px;\n  font-size: 13px;\n  margin-top: 12px;\n  flex-wrap: wrap;\n}\n.filemeta .icon {\n  color: var(--green);\n  width: 16px;\n}\n.filemeta .icon + .icon {\n  margin-left: 7px;\n}\n.slots,\n.modes {\n  gap: 6px;\n  margin-top: 7px;\n}\n.slots button,\n.modes button {\n  flex: 1;\n  font-size: 13px;\n  gap: 7px;\n}\n.slots button {\n  border: 1px solid var(--line);\n  padding: 11px 3px;\n  text-align: left;\n  overflow-wrap: anywhere;\n}\n.slots button.selected {\n  border-color: var(--green);\n  box-shadow: inset 0 0 0 0.5px var(--green);\n  color: var(--green);\n  background: var(--wash);\n}\n.spool {\n  display: block;\n  background: var(--filament);\n  width: 17px;\n  height: 17px;\n  border-radius: 50%;\n  flex: none;\n  box-shadow: 0 0 0 1px #73838c55;\n  position: relative;\n}\n.spool:after {\n  content: \"\";\n  position: absolute;\n  inset: 5px;\n  border-radius: 50%;\n  background: var(--surface);\n}\n.slots em {\n  margin-top: 3px;\n  font-size: 11px;\n}\n.modes {\n  background: var(--soft);\n  padding: 4px;\n  border-radius: 12px;\n}\n.modes button {\n  color: var(--mute);\n  padding: 7px 3px;\n}\n.modes button.selected {\n  background: var(--surface);\n  color: var(--green);\n  box-shadow: 0 1px 5px #163c391c;\n}\nlabel {\n  display: block;\n  margin-top: 14px;\n  font-size: 13px;\n  font-weight: 550;\n}\n.right {\n  float: right;\n  color: var(--green);\n}\n/* Keep the native file chooser hidden behind the upload button. */\ninput[type=\"number\"],\ninput[type=\"datetime-local\"] {\n  background: var(--surface);\n  border-radius: 10px;\n  border: 1px solid var(--line);\n  height: 42px;\n  width: 100%;\n  padding: 0 12px;\n  margin: 6px 0 0;\n  color: var(--fg);\n  font-size: 15px;\n  display: block;\n}\ninput[type=\"checkbox\"] {\n  width: 18px;\n  height: 18px;\n  margin: 0;\n  flex: none;\n  accent-color: #077868;\n}\ndetails {\n  margin-top: 14px;\n  border: 1px solid var(--line);\n  border-radius: 12px;\n}\nsummary {\n  padding: 12px;\n  list-style: none;\n  border-radius: 12px;\n}\nsummary::-webkit-details-marker {\n  display: none;\n}\ndetails[open] summary .icon:last-child {\n  transform: rotate(180deg);\n}\n.inputs {\n  padding: 0 14px 16px;\n}\n.inputs label {\n  color: var(--fg);\n}\n.wide {\n  width: 100%;\n  min-height: 46px;\n  border-radius: 12px;\n}\n.primary {\n  margin-top: 20px;\n  background: #08786b;\n  color: #fff;\n}\n.primary:hover:not(:disabled) {\n  background: #056056;\n}\n.outline {\n  color: var(--green);\n  border: 1px dashed var(--green);\n}\n.row {\n  border-top: 1px solid var(--line);\n  margin-top: 6px;\n  padding: 6px 0;\n}\n.filebtn {\n  text-align: left;\n  overflow-wrap: anywhere;\n}\n.filebtn em {\n  margin-top: 5px;\n}\n.danger {\n  color: var(--warn);\n  border-color: var(--warn);\n}\n.error {\n  color: var(--warn);\n  background: var(--red);\n  padding: 12px;\n  border-radius: 10px;\n}\n.summary {\n  padding: 12px;\n  background: var(--soft);\n  border-radius: 12px;\n  overflow-wrap: anywhere;\n}\n.summary p:last-child {\n  margin-bottom: 0;\n}\n.consent {\n  align-items: flex-start;\n  color: var(--fg);\n}\nprogress {\n  width: 80%;\n  accent-color: var(--green);\n}\n.sr {\n  position: absolute;\n  height: 1px;\n  width: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n}\n@container (min-width:755px) {\n  .columns {\n    grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);\n    gap: 38px;\n  }\n  .columns > div:nth-child(2) {\n    position: relative;\n  }\n  .columns > div:nth-child(2):before {\n    content: \"\";\n    position: absolute;\n    left: -19px;\n    top: 6px;\n    height: calc(100% - 6px);\n    border-left: 1px solid var(--line);\n  }\n  .primary {\n    max-width: 340px;\n    margin-left: auto;\n  }\n  .plate {\n    min-height: 150px;\n  }\n  main > .preview {\n    max-width: 550px;\n  }\n}\n@container (max-width:470px) {\n  header {\n    gap: 8px;\n    padding: 15px 13px;\n  }\n  h2 {\n    font-size: 18px;\n  }\n  .logo {\n    width: 37px;\n  }\n  nav {\n    padding: 0 6px;\n  }\n  nav button {\n    font-size: 12px;\n    gap: 4px;\n    padding: 3px;\n  }\n  nav button .icon,\n  .metrics .icon {\n    display: none;\n  }\n  .metrics {\n    margin: 0 12px 8px;\n    padding: 9px 0;\n  }\n  .metrics div {\n    grid-template-columns: auto;\n    text-align: center;\n  }\n  .metrics b {\n    font-size: 15px;\n  }\n  .metrics span,\n  .metrics em {\n    font-size: 11px;\n  }\n  main {\n    padding: 12px 13px 15px;\n  }\n  .info {\n    padding: 11px;\n  }\n  .info h3 {\n    font-size: 14px;\n  }\n  .slots button {\n    flex-direction: column;\n    text-align: center;\n    padding: 9px 2px;\n    font-size: 12px;\n  }\n  .modes button,\n  .filemeta {\n    font-size: 12px;\n  }\n  .chip {\n    padding: 5px 8px;\n    font-size: 11px;\n  }\n  .columns {\n    gap: 13px;\n  }\n}\n@container (max-width:350px) {\n  .chip i,\n  nav sup,\n  .plate small {\n    display: none;\n  }\n  .plate {\n    width: 27%;\n  }\n  .filemeta .icon {\n    display: none;\n  }\n  .slots {\n    gap: 3px;\n  }\n  h2 {\n    font-size: 16px;\n  }\n}\n.viewer {\n  width: min(720px, 92vw);\n  max-height: 90dvh;\n  overflow: auto;\n  padding: 16px;\n}\n.viewer::backdrop {\n  background: #051f2999;\n}\n.viewer:not([open]) {\n  display: none;\n}\n.viewer .choices {\n  margin: 12px 0;\n  flex-wrap: wrap;\n}\n.viewer .screen:not(:empty) {\n  position: relative;\n  display: grid;\n  place-items: center;\n  aspect-ratio: 16/9;\n  background: #071e28;\n  color: white;\n  border-radius: 12px;\n  overflow: hidden;\n  text-align: center;\n  padding: 12px;\n}\n.timeline,\n.rates {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px;\n}\n.timeline {\n  background: var(--wash);\n  padding: 12px;\n  border-radius: 12px;\n  color: var(--green);\n  margin-top: 12px;\n}\n.timeline em {\n  display: block;\n  color: var(--mute);\n}\n.timeline b {\n  font-size: 13px;\n}\n.rates label {\n  font-size: 12px;\n  min-width: 0;\n}\n.rates input {\n  min-width: 0;\n}\n.hold {\n  margin-top: 14px;\n}\n.reservation {\n  padding: 14px 0;\n  border-top: 1px solid var(--line);\n  overflow-wrap: anywhere;\n}\n.reservation p {\n  margin: 5px 0 9px;\n}\n.reservation .line {\n  flex-wrap: wrap;\n}\n.expenses b {\n  color: var(--green);\n}\n@container (max-width:535px) {\n  .timeline {\n    grid-template-columns: 1fr;\n  }\n  .timeline > div {\n    display: flex;\n    justify-content: space-between;\n    gap: 4px;\n    flex-wrap: wrap;\n  }\n}\n@container (max-width:420px) {\n  header {\n    gap: 6px;\n    flex-wrap: wrap;\n  }\n  header .logo {\n    display: none;\n  }\n  .rates {\n    grid-template-columns: 1fr;\n  }\n}\n";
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

// Reuse the viewer served by ljschmitt's Anycubic Cloud. No SDK or credentials here.
const CLOUD_VIEWER = "anycubic-printercard-camera_view";
class CameraDialog {
  constructor(card) {
    this.card = card;
    this.node = document.createElement("dialog");
    this.node.className = card.h.themes?.darkMode ? "viewer dark" : "viewer";
    this.node.setAttribute(
      "aria-label",
      card.t("Printer camera", "Videocamera stampante"),
    );
    this.node.addEventListener("close", () => this.stop());
    this.node.addEventListener("cancel", () => this.stop());
    this.visibility = () => {
      if (document.hidden) this.stop();
    };
  }
  open() {
    const c = this.card,
      t = c.t.bind(c);
    this.node.innerHTML = `<div class="line"><h3 class="grow">${escape(c.a.printer_name)}</h3><button data-close>${t("Close", "Chiudi")}</button></div>
   <div class="line choices">${c.hasCloud ? `<button data-play class="primary">${icon("camera")} Anycubic Cloud</button>` : ""}
   ${c.external ? `<button data-ext class="outline">${t("External camera", "Videocamera esterna")}</button>` : ""}</div>
   <div class="screen" role="status"></div><p>${t("Choose a source to start live video. Close to disconnect.", "Scegli una sorgente per avviare il video. Chiudi per disconnetterti.")}</p>`;
    this.node.querySelector("[data-close]").onclick = () => this.stop();
    const play = this.node.querySelector("[data-play]");
    if (play) play.onclick = () => this.play(play);
    const ext = this.node.querySelector("[data-ext]");
    if (ext)
      ext.onclick = () => {
        this.stop();
        c.openExternal();
      };
    c.shadowRoot.append(this.node);
    document.addEventListener("visibilitychange", this.visibility);
    this.node.showModal();
  }
  stop() {
    this.cancelled = true;
    clearTimeout(this.timeout);
    document.removeEventListener("visibilitychange", this.visibility);
    if (this.node.open) this.node.close();
    this.node.replaceChildren();
    this.node.remove();
    if (this.card.viewer === this) this.card.viewer = null;
  }
  async play(button) {
    const c = this.card,
      screen = this.node.querySelector(".screen"),
      t = c.t.bind(c);
    if (button.disabled || this.cancelled) return;
    screen.replaceChildren();
    if (!window.isSecureContext) {
      screen.textContent = t(
        "Open Home Assistant over HTTPS or localhost to play cloud video.",
        "Apri Home Assistant tramite HTTPS o localhost per il video Cloud.",
      );
      return;
    }
    if (!connected(c.a.live)) {
      screen.textContent = t(
        "Printer offline. Check its connection and try again.",
        "Stampante non in linea. Verifica la connessione e riprova.",
      );
      return;
    }
    button.disabled = true;
    screen.textContent = t(
      "Loading the Anycubic player…",
      "Caricamento lettore Anycubic…",
    );
    try {
      const [route] = await Promise.race([
        Promise.all([
          c.service("camera_info"),
          customElements.get(CLOUD_VIEWER)
            ? null
            : import("/anycubic-cloud-card.js"),
        ]),
        new Promise((_, reject) => {
          this.timeout = setTimeout(() => reject(Error()), 15000);
        }),
      ]);
      if (
        this.cancelled ||
        !this.node.open ||
        !c.isConnected ||
        !c.h.user?.is_admin
      )
        return;
      if (
        !customElements.get(CLOUD_VIEWER) ||
        !route.config_entry ||
        !Number.isSafeInteger(route.printer_id) ||
        route.printer_id <= 0
      )
        throw Error();
      const player = document.createElement(CLOUD_VIEWER);
      Object.assign(player, {
        hass: c.h,
        language: c.it ? "it" : "en",
        configEntryId: route.config_entry,
        printerId: String(route.printer_id),
        showControls: true,
        showVideo: true,
        toggleVideo: () => this.stop(),
      });
      screen.replaceChildren(player);
      button.textContent = t("Reconnect", "Riconnetti");
    } catch {
      if (!this.cancelled)
        screen.textContent = t(
          "Player unavailable. Check Anycubic Cloud and retry.",
          "Lettore non disponibile. Controlla Anycubic Cloud e riprova.",
        );
    } finally {
      clearTimeout(this.timeout);
      button.disabled = false;
    }
  }
}

class PrintViews extends HTMLElement {
  t(en, it) {
    return this.it ? it : en;
  }
  l(k) {
    return labels[k]?.[this.it ? 1 : 0] || escape(k);
  }
  button(action, title, css = "", value = "", disabled = false) {
    return `<button type="button" class="${css}" data-action="${action}" data-value="${escape(value)}" ${disabled || this.busy ? "disabled" : ""}>${title}</button>`;
  }

  get hasCloud() {
    return this.a.caps.cloud_camera && !this.config?.hide_cloud_camera;
  }
  get external() {
    const id = this.config?.external_camera || this.a.caps.camera;
    return /^camera\.[a-z0-9_]+$/.test(id) ? id : null;
  }
  get autoMinutes() {
    const material = this.file?.material;
    return (
      this.a.caps.drying_minutes?.[
        /^PLA(\+| PLUS)?$/.test(material) ? "PLA" : material
      ] || 0
    );
  }
  timing(stamp) {
    if (!stamp) return "–";
    return escape(
      new Date(stamp * 1000).toLocaleString(this.it ? "it-IT" : "en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: this.a.zone,
      }),
    );
  }
  costInputs() {
    const t = this.t.bind(this),
      unit = escape(this.a.caps.currency);
    return `<h4>${t("Cost estimate", "Stima costi")} · ${unit}</h4>
 <div class="rates">${[
   ["price_kg", t("Filament / kg", "Filamento / kg")],
   ["price_kwh", t("Energy / kWh", "Energia / kWh")],
   ["average_watts", t("Avg. W", "W medi")],
 ]
   .map(
     ([k, label]) =>
       `<label>${label}<input data-field="${k}" type="number" step="any" min="0" placeholder="–" value="${escape(this.draft[k] || "")}"></label>`,
   )
   .join("")}</div>
 <p>${t("Optional. Enter average watts across drying and printing.", "Facoltativo. Indica i watt medi durante asciugatura e stampa.")}</p>`;
  }
  expenses(j) {
    const c = j?.meter_cost || j?.cost,
      t = this.t.bind(this);
    if (!c || [c.kwh, c.energy, c.filament].every((v) => v == null)) return "";
    const money = (v) =>
      `${Number(v).toLocaleString(this.it ? "it-IT" : "en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${escape(c.currency)}`;
    return `<p class="expenses">${j.meter_cost ? t("Meter samples", "Campioni del misuratore") : t("Estimate", "Stima")} · ${[
      c.filament != null
        ? `${t("Filament", "Filamento")} ${money(c.filament)}`
        : "",
      c.kwh != null ? `${Number(c.kwh).toFixed(3)} kWh` : "",
      c.energy != null ? `${t("Energy", "Energia")} ${money(c.energy)}` : "",
      c.total != null ? `<b>${t("Total", "Totale")} ${money(c.total)}</b>` : "",
    ]
      .filter(Boolean)
      .join(" · ")}</p>`;
  }
  timeline(j) {
    if (!j) return "";
    const t = this.t.bind(this);
    return `<div class="timeline">${[
      [t("Preparation", "Preparazione"), j.start],
      [
        t("Planned print", "Stampa prevista"),
        j.not_before || j.estimated_end - j.minutes * 60,
      ],
      [t("Estimated finish", "Fine stimata"), j.estimated_end],
    ]
      .map(
        ([name, value]) =>
          `<div><em>${name}</em><b>${this.timing(value)}</b></div>`,
      )
      .join("")}</div>
 <p>${t("Times are approximate and include five minutes for connection.", "Orari indicativi con cinque minuti per la connessione.")}</p>
 ${j.preset ? `<p>ACE · ${number(j.preset.temperature)} °C · ${t("preset", "preset")} ${duration(j.preset.minutes)} · ${t("reserve", "margine")} ${duration(j.preset.minutes - j.minutes - j.heat / 60)}</p>` : ""}
 ${this.expenses(j)}`;
  }
  jobs() {
    const t = this.t.bind(this),
      queued = this.queue || [],
      history = this.history || [];
    return `<div class="line"><h4 class="grow">${t("Queue", "Coda")} · ${queued.length}/25</h4>${this.button("refresh", t("Refresh", "Aggiorna"), "link")}</div>
 <p>${t("Queued jobs wait until you clear the bed, review and confirm.", "I lavori in coda attendono che tu liberi il piatto, riveda i dati e confermi.")}</p>
 ${queued.map((j) => this.jobRow(j, true)).join("")}
 <h4>${t("History", "Storico")} · ${history.length}</h4>${history.length ? history.map((j) => this.jobRow(j, false)).join("") : `<p>${t("No past reservations.", "Nessuna prenotazione passata.")}</p>`}`;
  }
  jobRow(j, queued) {
    const t = this.t.bind(this),
      canLoad = this.files.some((f) => f.id === j.file_id);
    return `<section class="reservation">
 <strong>${escape(j.name)}</strong>
 <p>${queued ? (j.mode === "now" ? t("When released", "Alla conferma") : t("Preparation", "Preparazione") + " · " + this.timing(j.start)) : this.l(j.phase) + " · " + this.timing(j.changed)}
 · ${duration(j.minutes)}${j.slot ? ` · ACE ${number(j.slot)}` : ""}</p>
 ${j.reason ? `<p class="error">${escape(j.reason)}</p>` : ""}
 ${this.expenses(j)}
 <div class="line">
 ${canLoad ? this.button("load-job", queued ? t("Review", "Rivedi") : t("Use settings", "Riusa impostazioni"), "outline", j.id) : `<em>${t("File removed", "File eliminato")}</em>`}
 ${queued ? this.button("cancel", t("Remove from queue", "Togli dalla coda"), "link danger", j.id) : ""}</div></section>`;
  }
  header() {
    const a = this.a,
      c = a.caps,
      v = a.live,
      online = connected(v),
      t = this.t.bind(this);
    const metrics = [
      ["nozzle", t("Nozzle", "Ugello"), v.nozzle_temp, "°C"],
      ["bed", t("Bed", "Piatto"), v.bed_temp, "°C"],
      ...(c.ace ? [["spool", "ACE", v.ace_temp, "°C"]] : []),
      ...(c.power_meter ? [["bolt", t("Power", "Potenza"), v.watts, "W"]] : []),
    ];
    return `<header><span class="logo">${logo}</span><div class="grow"><small>ANYCUBIC</small><h2>${escape(this.config.title || a.printer_name)}</h2></div>
      ${this.hasCloud || this.external ? this.button("camera", icon("camera") + `<span class="sr">Camera</span>`) : ""}
      <span class="chip ${online ? "green" : ""}"><i></i>${online ? (v.busy ? t("Busy", "Occupata") : t("Online", "In linea")) : v.plug_state === "off" ? t("Off", "Spenta") : "Offline"}</span></header>
      <section class="metrics">${metrics.map(([k, label, n, u]) => `<div>${icon(k)}<span>${label}</span><b>${number(online || k === "bolt" ? n : null)} <em>${u}</em></b></div>`).join("")}</section>`;
  }
  get file() {
    return this.files.find((f) => f.id === this.fileId);
  }
  get temp() {
    return this.a.caps.profiles[
      /^PLA(\+| PLUS)?$/.test(this.file.material) ? "PLA" : this.file.material
    ];
  }
  // Lovelace owns the boolean "preview" property on card elements.
  renderFilePreview(f) {
    const t = this.t.bind(this);
    return `<article class="preview"><div class="plate">${bed(f)}<small>${f.footprints?.length ? t("FOOTPRINT", "INGOMBRO") : t("NO OUTLINE", "SENZA PROFILO")}</small></div>
    <div class="info grow"><small>G-CODE <span>·</span> ${(f.size / 1e6).toFixed(1)} MB</small>
    <h3>${escape(f.name)}</h3><div class="muted">${escape(f.material)} &nbsp;·&nbsp; Ø ${escape(f.nozzle)} mm${f.layers ? ` &nbsp;·&nbsp; ${escape(f.layers)} ${t("layers", "strati")}` : ""}</div>
    <div class="line filemeta">${icon("clock")}${duration(f.minutes)} ${icon("spool")}${f.grams > 0 ? Number(f.grams).toFixed(1) : "–"} g</div></div></article>`;
  }
  upload() {
    return `${this.button("upload", icon("upload") + this.t("Upload G-code", "Carica G-code"), "outline wide")}
     <input type="file" id="file" accept=".gcode" hidden><p>${this.t("Stored in Home Assistant. The temporary Cloud upload happens just before printing.", "Salvato su Home Assistant. Il caricamento temporaneo sul Cloud avviene prima della stampa.")}</p>`;
  }
  library() {
    return `${this.upload()}<div class="line"><h3 class="grow">${this.t("Local library", "Archivio locale")} · ${this.files.length}</h3>${this.button("refresh", this.t("Refresh", "Aggiorna"), "link")}</div>
    ${this.files
      .map(
        (
          f,
        ) => `<div class="line row">${this.button("select", `${icon("file")}<span class="grow">${escape(f.name)}<em>${escape(f.material)} · ${duration(f.minutes)} · ${(f.size / 1e6).toFixed(1)} MB</em></span>${this.file === f ? icon("check") : ""}`, "filebtn grow", f.id)}
    ${this.button("remove", icon("remove") + `<span class="sr">${this.t("Delete", "Elimina")}</span>`, "danger", f.id, (active(this.a.job) && this.a.job.file_id === f.id) || this.queue?.some((j) => j.file_id === f.id))}</div>`,
      )
      .join("")}`;
  }
  options() {
    const t = this.t.bind(this),
      d = this.draft;
    return `<details ${this.details ? "open" : ""}><summary>${icon("sliders")} ${t("Print options", "Opzioni di stampa")}<span class="grow"></span><strong>${flags.filter((k) => d[k]).length}/5</strong>${icon("down")}</summary><div class="inputs">
     ${[...flags, ...(this.a.caps.plug ? ["power_off"] : [])].map((k) => `<label class="line"><input type="checkbox" data-field="${k}" ${d[k] ? "checked" : ""}>${this.l(k)}</label>`).join("")}
     ${this.a.caps.plug ? `<p>¹ ${t("Only if powered on by this job.", "Solo se accesa da questa prenotazione.")}</p>` : ""}
     <label>${t("Print estimate (minutes)", "Stima stampa (minuti)")}<input type="number" min="1" max="10080" data-field="minutes" value="${d.minutes || this.file.minutes || ""}"></label>
     ${this.a.caps.planning >= 2 ? this.costInputs() : ""}</div></details>`;
  }
  slots() {
    const t = this.t.bind(this),
      d = this.draft,
      spools = this.a.live.slots || [];
    return `<div class="line"><h4>${t("Filament", "Filamento")}</h4><span class="grow"></span><span class="muted">${this.a.caps.ace ? t("Primary ACE", "ACE principale") : t("External spool", "Bobina esterna")}</span></div>
     ${
       this.a.caps.ace
         ? `<div class="slots">${[1, 2, 3, 4]
             .map((i) => {
               const s = spools.find((x) => x.slot === i);
               const col = spoolColor(s?.color);
               return this.button(
                 "slot",
                 `<span class="spool" style="--filament:${col}"></span><span>${i} · ${escape(s?.material_type || "—")}<em>${s?.spool_loaded === false ? t("Empty", "Vuoto") : s?.consumables_percent != null ? number(s.consumables_percent) + "%" : t("Verify", "Verifica")}</em></span>`,
                 i === d.slot ? "selected" : "",
                 i,
               );
             })
             .join(
               "",
             )}</div>${connected(this.a.live) ? "" : `<p>${t("Last known slots. Verify filament before printing.", "Ultimi dati degli slot. Verifica le bobine prima di stampare.")}</p>`}`
         : ""
     }`;
  }
  plan() {
    const t = this.t.bind(this),
      f = this.file,
      d = this.draft,
      c = this.a.caps;
    if (!f) return this.upload();
    return `<div class="columns"><div>
     <div class="line"><h4 class="grow">${t("Selected file", "File selezionato")}</h4>${this.button("tab", t("Change", "Cambia"), "link", "library")}</div>
     ${this.renderFilePreview(f)}<div class="feed">${this.slots()}</div></div>
     <div><h4>${t("Start", "Avvio")}</h4>
     <div class="modes">${["now", ...(c.plug ? ["power"] : []), "print"].map((k) => this.button("mode", this.l(k), d.mode === k ? "selected" : "", k)).join("")}</div>
     ${d.mode !== "now" ? `<label>${t("Date and time", "Data e ora")} · ${escape(this.a.zone)}<input data-field="at" type="datetime-local" value="${escape(d.at)}"></label>` : ""}
     ${
       c.ace
         ? `<label>${t("ACE pre-drying (min)", "Preasciugatura ACE (min)")}<span class="right">${this.temp ? escape(this.temp) + " °C" : t("Not configured", "Da configurare")}</span>
     <input data-field="heat" type="number" min="0" max="1440" step="1" value="${d.heat}" ${this.temp && !d.dry_by_material ? "" : "disabled"}></label>
     <p>${d.heat ? t("Drying continues during printing.", "L’asciugatura prosegue durante la stampa.") : t("0 disables drying.", "Con 0 l’asciugatura è disattivata.")}</p>
     ${this.autoMinutes && this.temp ? `<label class="line"><input type="checkbox" data-field="dry_by_material" ${d.dry_by_material ? "checked" : ""}>${t("Use material profile", "Usa profilo materiale")} · ${duration(this.autoMinutes)}</label>` : ""}
     ${connected(this.a.live) && this.a.live.humidity != null ? `<p>${t("ACE humidity", "Umidità ACE")} · ${number(this.a.live.humidity)}%</p>` : ""}`
         : ""
     }
     ${this.options()}</div></div>
     ${!c.compatible ? `<p class="error">${t("Unsupported Anycubic Cloud version", "Versione Anycubic Cloud non supportata")} ${escape(c.cloud_version)}</p>` : ""}
     ${c.planning >= 2 ? `<label class="line hold"><input type="checkbox" data-field="enqueue" ${active(this.a.job) ? "checked disabled" : d.enqueue ? "checked" : ""}>${t("Hold in queue for later confirmation", "Tieni in coda fino a nuova conferma")}</label>` : ""}
     ${active(this.a.job) && !(c.planning >= 2) ? this.button("tab", t("View active job", "Vedi lavoro attivo") + icon("arrow"), "primary wide", "activity") : this.button("review", t("Review print", "Rivedi stampa") + icon("arrow"), "primary wide", "", !c.compatible)}`;
  }
  review() {
    const d = this.draft,
      t = this.t.bind(this),
      c = this.a.caps;
    return `<div class="line">${this.button("back", icon("back") + t("Edit", "Modifica"), "link")}<h3>${t("Check before sending", "Verifica prima dell’invio")}</h3></div>
    ${this.renderFilePreview(this.file)} ${this.timeline(this.quote)}
    <div class="summary"><b>${escape(this.a.printer_name)} · ${this.l(d.mode)} ${d.mode === "now" ? "" : escape(d.at.replace("T", " ")) + " (" + escape(this.a.zone) + ")"}</b>
    <p>${duration(d.minutes || this.file.minutes)} · ${c.ace ? "ACE " + d.slot : t("External spool", "Bobina esterna")}${d.heat ? ` · ${this.temp} °C · ${duration(d.heat)} + ${t("printing", "stampa")}` : ""}</p>
    <p>${
      flags
        .filter((k) => d[k])
        .map((k) => this.l(k))
        .join(" · ") || t("Print options off", "Opzioni disattivate")
    }</p>
    ${d.power_off ? t("Cool shutdown if switched on by this job.", "Spegnimento a freddo se accesa dalla prenotazione.") : ""}
    ${d.mode === "print" ? `<p>${t("Preparation starts 5 min plus pre-drying before this time. The print may start later.", "La preparazione anticipa di 5 minuti più la preasciugatura. La stampa può iniziare più tardi.")}</p>` : ""}</div>
    <label class="consent"><input type="checkbox" data-field="confirmed">${d.enqueue ? t("Save this plan in the queue. It cannot start until reviewed and released.", "Salva il piano in coda. La stampa resterà in attesa di una nuova conferma.") : t("I verified the G-code, clear and clean bed, nozzle, filament type and quantity, ventilation and supervision.", "Ho verificato G-code, piatto libero e pulito, ugello, tipo e quantità di filamento, ventilazione e sorveglianza.")}</label>
    ${this.button("confirm", d.enqueue ? t("Save to queue", "Salva in coda") : d.mode === "now" ? t("Confirm and start", "Conferma e avvia") : t("Confirm booking", "Conferma prenotazione"), "primary wide", "", true)}`;
  }
  activity() {
    const t = this.t.bind(this),
      j = this.a.job,
      v = this.a.live;
    if (this.a.caps.planning >= 2 && !active(j)) return this.jobs();
    if (!j) return `<p>${t("No jobs yet.", "Nessun lavoro registrato.")}</p>`;
    const fmt = (n) =>
      new Date(n * 1000).toLocaleString(this.it ? "it-IT" : "en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: this.a.zone,
      });
    return `<h3>${this.l(j.phase)} · ${escape(j.name)}</h3>
    <p>${t("Preparation", "Preparazione")} · ${escape(fmt(j.start))} (${escape(this.a.zone)})</p>
    ${j.not_before ? `<p>${this.l("print")} ${escape(fmt(j.not_before))}</p>` : ""}
    <p>${duration(j.minutes)} · ${j.slot ? "ACE " + number(j.slot) : t("External spool", "Bobina esterna")}${j.heat ? " · " + duration(Math.round(j.heat / 60)) + " + " + t("printing", "stampa") : ""}</p>
    ${j.phase === "monitoring" && v.progress != null ? `<progress max="100" value="${number(v.progress)}"></progress> ${number(v.progress)}%` : ""}
    ${j.reason ? `<p class="error">${escape(j.reason)}</p>` : ""}
    ${this.expenses(j)}${j.phase === "scheduled" ? this.button("cancel", t("Cancel booking", "Annulla prenotazione"), "outline danger wide", j.id) : ""}${this.a.caps.planning >= 2 ? this.jobs() : ""}`;
  }
}

class PrintCard extends PrintViews {
  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          required: true,
          selector: {
            entity: { filter: { domain: "sensor", integration: DOMAIN } },
          },
        },
        { name: "title", selector: { text: {} } },
        {
          name: "external_camera",
          selector: { entity: { filter: { domain: "camera" } } },
        },
        { name: "hide_cloud_camera", selector: { boolean: {} } },
      ],
    };
  }
  static getStubConfig(hass) {
    return {
      entity:
        Object.keys(hass.states).find((id) =>
          compatibleEntity(hass.states[id]),
        ) || "",
    };
  }
  getCardSize() {
    return 11;
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }
  constructor() {
    super();
    this.files = [];
    this.attachShadow({ mode: "open" });
    this.bodyNode = document.createElement("div");
    this.shadowRoot.append(this.bodyNode);
    this.shadowRoot.addEventListener("click", (ev) => {
      const button = ev.target.closest("button");
      if (button?.dataset.action === "stop-wait") {
        const reason = new Error(
          this.t(
            "Stopped waiting. Refresh the library to check what was saved.",
            "Attesa interrotta. Aggiorna l’archivio per controllare i file salvati.",
          ),
        );
        reason.name = "StopWaiting";
        this.pending?.abort(reason);
        return;
      }
      if (button?.dataset.action && !button.disabled && !this.busy)
        this.action(button.dataset.action, button.dataset.value);
    });
    this.shadowRoot.addEventListener("input", (ev) => {
      const el = ev.target,
        k = el.dataset.field;
      if (!k) return;
      if (k === "confirmed") {
        this.shadowRoot.querySelector('[data-action="confirm"]').disabled =
          !el.checked;
        return;
      }
      if (Object.hasOwn(this.draft, k)) {
        this.draft[k] =
          el.type === "checkbox"
            ? el.checked
            : el.type === "number"
              ? el.valueAsNumber
              : el.value;
        if (k === "dry_by_material") {
          this.draft.heat = el.checked ? this.autoMinutes : 0;
          this.render();
        }
        if (flags.includes(k))
          this.shadowRoot.querySelector("summary strong").textContent =
            flags.filter((f) => this.draft[f]).length + "/5";
      }
    });
    this.shadowRoot.addEventListener("change", (ev) => {
      if (ev.target.id === "file" && ev.target.files[0])
        this.action("import", ev.target.files[0]);
      if (ev.target.dataset.field === "heat")
        this.shadowRoot.querySelector(
          "label:has([data-field=heat]) + p",
        ).textContent = this.draft.heat
          ? this.t(
              "Drying continues during printing.",
              "L’asciugatura prosegue durante la stampa.",
            )
          : this.t("0 disables drying.", "Con 0 l’asciugatura è disattivata.");
    });
    this.shadowRoot.addEventListener(
      "toggle",
      (e) => {
        if (e.target.localName === "details" && e.target.isConnected)
          this.details = e.target.open;
      },
      true,
    );
  }
  setConfig(config) {
    this.viewer?.stop();
    this.config = { ...config };
    this.previous = null;
    this.sync();
  }
  set hass(hass) {
    this.h = hass;
    this.sync();
  }
  connectedCallback() {
    this.sync();
  }
  disconnectedCallback() {
    this.viewer?.stop();
    this.previous = null;
    this.generation = (this.generation || 0) + 1;
    this.pending?.abort();
  }
  sync() {
    if (!this.config || !this.h || !this.isConnected) return;
    const state = this.h.states[this.config.entity];
    const it = (this.h.locale?.language || this.h.language || "en").startsWith(
      "it",
    );
    if (
      this.previous === state &&
      this.it === it &&
      this.uid === this.h.user?.id &&
      this.admin === this.h.user?.is_admin
    )
      return;
    const reset =
      !this.previous ||
      !compatibleEntity(this.previous) ||
      this.uid !== this.h.user?.id ||
      this.admin !== this.h.user?.is_admin;
    this.admin = this.h.user?.is_admin;
    if (
      reset ||
      !compatibleEntity(state) ||
      !this.admin ||
      !connected(state.attributes.live)
    )
      this.viewer?.stop();
    this.previous = state;
    this.it = it;
    this.uid = this.h.user?.id;
    if (!compatibleEntity(state) || !this.h.user?.is_admin) {
      this.generation = (this.generation || 0) + 1;
      this.pending?.abort();
      this.a = null;
      this.busy = false;
      this.error = this.t(
        "Select a loaded Print Manager sensor and sign in as an administrator.",
        "Seleziona un sensore Print Manager disponibile e accedi come amministratore.",
      );
      return this.render();
    }
    if (reset) {
      this.queue = [];
      this.history = [];
      this.quote = null;
      this.generation = (this.generation || 0) + 1;
      this.pending?.abort();
      this.a = state.attributes;
      this.files = [];
      this.draft = blank(this.a?.caps);
      this.fileId = null;
      this.details = false;
      this.page = active(this.a.job) ? "activity" : "plan";
      this.busy = false;
      return this.action("refresh");
    }
    if (this.busy) return;
    const changed =
      JSON.stringify(state.attributes.caps) !== JSON.stringify(this.a.caps);
    const jobChanged = state.attributes.job?.changed !== this.a.job?.changed;
    const updated = state.attributes.revision !== this.a.revision;
    this.a = state.attributes;
    if (updated && this.page === "activity") return this.action("refresh");
    if (changed || jobChanged) {
      if (this.page === "review") this.page = "plan";
      if (changed) {
        this.draft = blank(this.a?.caps);
        this.details = false;
      }
      return this.render();
    }
    const head = this.shadowRoot.querySelector(".top");
    if (head) head.innerHTML = this.header();
    if (this.page === "activity") this.render();
    if (this.page === "plan" && this.file) {
      const slots = this.shadowRoot.querySelector(".feed");
      if (slots) slots.innerHTML = this.slots();
    }
  }
  async service(action, params = {}, printer = this.config.entity) {
    const result = await this.h.callWS({
      type: "call_service",
      domain: DOMAIN,
      service: action,
      service_data: { ...params, printer },
      return_response: true,
    });
    if (!result?.response)
      throw Error(
        this.t(
          "No response. Check activity before retrying.",
          "Nessuna risposta. Controlla l’attività prima di riprovare.",
        ),
      );
    return result.response;
  }
  async request(stage, run, ms = 15000) {
    const t = this.t.bind(this);
    const controller = new AbortController();
    const { signal } = controller;
    this.pending = controller;
    this.busy = stage;
    this.progress = {
      upload: t(
        "Uploading to Home Assistant…",
        "Caricamento su Home Assistant…",
      ),
      archive: t(
        "Saving G-code to the library…",
        "Salvataggio del G-code in archivio…",
      ),
      check: t("Checking the saved file…", "Verifica del file salvato…"),
      status: t("Reading the library…", "Lettura dell’archivio…"),
      preview: t("Calculating the schedule…", "Calcolo della pianificazione…"),
      schedule: t("Sending the booking…", "Invio della prenotazione…"),
      cancel: t("Cancelling the booking…", "Annullamento della prenotazione…"),
      remove: t("Removing the file…", "Rimozione del file…"),
    }[stage];
    this.render();
    const timer = setTimeout(() => {
      const error = new Error(
        this.progress +
          " " +
          t(
            "No reply from Home Assistant.",
            "Nessuna risposta da Home Assistant.",
          ),
      );
      error.name = "TimeoutError";
      controller.abort(error);
    }, ms);
    try {
      // WebSocket calls cannot be aborted. Ignore any reply after the deadline.
      return await Promise.race([
        new Promise((_, reject) =>
          signal.addEventListener("abort", () => reject(signal.reason), {
            once: true,
          }),
        ),
        run(signal),
      ]);
    } finally {
      clearTimeout(timer);
      if (this.pending === controller) this.pending = null;
    }
  }
  async importFile(file, printer, generation) {
    if (
      !/\.gcode$/i.test(file.name) ||
      !file.size ||
      file.size > 100 * 1024 * 1024
    )
      throw Error(
        this.t(
          "Choose a .gcode file up to 100 MiB.",
          "Scegli un file .gcode fino a 100 MiB.",
        ),
      );
    const { file_id } = await this.request(
      "upload",
      async (signal) => {
        const body = new FormData();
        body.append("file", file);
        const res = await this.h.fetchWithAuth("/api/file_upload", {
          method: "POST",
          body,
          signal,
        });
        if (!res.ok) throw Error(`Upload HTTP ${res.status}`);
        return res.json();
      },
      180000,
    );
    if (generation !== this.generation) return;
    if (!file_id)
      throw Error(
        this.t("Upload not confirmed.", "Caricamento non confermato."),
      );
    let item;
    try {
      const reply = await this.request(
        "archive",
        () => this.service("archive", { upload_id: file_id }, printer),
        45000,
      );
      if (generation !== this.generation) return;
      item = reply.file;
      if (!item?.id)
        throw Error(this.t("Missing file details.", "Dati del file mancanti."));
    } catch (error) {
      if (generation !== this.generation || error?.name === "StopWaiting")
        throw error;
      // A lost acknowledgement can follow a successful save. Only read back.
      this.page = "library";
      const { result, id } = await this.request("check", async () => {
        const result = await this.service("status", {}, printer);
        let id;
        if (
          result.files?.some((f) => f.size === file.size) &&
          globalThis.crypto?.subtle
        ) {
          const bytes = await file.arrayBuffer();
          const digest = await crypto.subtle.digest("SHA-256", bytes);
          id = Array.from(new Uint8Array(digest), (b) =>
            b.toString(16).padStart(2, "0"),
          ).join("");
        }
        return { result, id };
      });
      if (generation !== this.generation) return;
      const { files, ...a } = result;
      this.files = files;
      this.a = a;
      item = id && files.find((f) => f.id === id);
      if (!item)
        throw Error(
          (error?.message || String(error)) +
            " " +
            this.t(
              "Check the library before uploading again.",
              "Controlla l’archivio prima di caricare di nuovo.",
            ),
        );
    }
    // Archive already returns complete metadata. Never wait for another status
    // response to open the preview, including for a deduplicated file.
    this.files = [item, ...this.files.filter((f) => f.id !== item.id)];
    this.select(item.id);
  }
  select(id) {
    this.fileId = id;
    this.draft = blank(this.a?.caps);
    this.page = "plan";
    this.details = false;
  }
  openExternal() {
    if (!this.external) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId: this.external },
      }),
    );
  }
  loadJob(id) {
    const queued = this.queue?.find((j) => j.id === id);
    const j = queued || this.history?.find((j) => j.id === id);
    if (!j || !this.files.some((f) => f.id === j.file_id))
      throw Error(this.t("Refresh the library.", "Aggiorna l’archivio."));
    this.select(j.file_id);
    // Older queued finish targets already store their earliest print time.
    // Never use the original finish date as a start or silently start now.
    const legacy = queued && j.mode === "finish";
    let at = queued ? j.at || "" : "";
    if (legacy) {
      at = "";
      if (Number.isFinite(j.not_before) && this.a.zone) {
        const parts = new Intl.DateTimeFormat("sv-SE", {
          timeZone: this.a.zone,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
        }).formatToParts(new Date(j.not_before * 1000));
        const { year, month, day, hour, minute } = Object.fromEntries(
          parts.map(({ type, value }) => [type, value]),
        );
        at = `${year}-${month}-${day}T${hour}:${minute}`;
      }
    }
    Object.assign(this.draft, j.options, j.rates, {
      mode: legacy ? "print" : queued ? j.mode : "now",
      at,
      heat: this.a.caps.ace ? j.heat / 60 : 0,
      slot: j.slot || 0,
      minutes: j.minutes,
      power_off: !!(j.power_off && this.a.caps.plug),
      queued_id: queued ? j.id : "",
      enqueue: active(this.a.job),
    });
  }
  validate() {
    const d = this.draft,
      f = this.file,
      c = this.a.caps,
      t = this.t.bind(this);
    if (!c.compatible || f.model !== c.model || Number(c.nozzle) !== f.nozzle)
      throw Error(
        t(
          "Check Cloud version, model and nozzle.",
          "Controlla versione Cloud, modello e ugello.",
        ),
      );
    if (d.mode !== "now" && !d.at)
      throw Error(t("Choose a date and time.", "Scegli data e ora."));
    if (c.ace && !d.slot)
      throw Error(t("Select the ACE slot.", "Seleziona lo slot ACE."));
    if (
      !Number.isInteger(d.minutes) ||
      d.minutes < 0 ||
      !(d.minutes || f.minutes) ||
      !Number.isInteger(d.heat) ||
      d.heat < 0 ||
      d.heat > 1440
    )
      throw Error(
        t("Check the durations in minutes.", "Controlla le durate in minuti."),
      );
    if (
      d.heat &&
      !c.presets.some(
        (p) =>
          p.temperature === this.temp &&
          p.minutes >= d.heat + (d.minutes || f.minutes) + 60,
      )
    )
      throw Error(
        t(
          "Set an ACE preset covering drying, print and 60 min reserve.",
          "Imposta un preset ACE che copra asciugatura, stampa e 60 min di margine.",
        ),
      );
  }
  async action(k, v) {
    const gen = this.generation,
      printer = this.config.entity;
    const call = (name, params) =>
      this.request(name, () => this.service(name, params, printer));
    this.error = "";
    try {
      if (k === "upload") return this.shadowRoot.getElementById("file").click();
      if (k === "camera") {
        if (!this.hasCloud) return this.openExternal();
        this.viewer?.stop();
        this.viewer = new CameraDialog(this);
        this.viewer.open();
        return;
      }
      if (k === "load-job") this.loadJob(v);
      if (k === "tab") {
        this.page = v;
        if (v === "activity" && this.a.caps.planning >= 2) k = "refresh";
      }
      if (k === "back") this.page = "plan";
      if (k === "mode") this.draft.mode = v;
      if (k === "slot") this.draft.slot = Number(v);
      if (k === "select") this.select(v);
      if (k === "review") {
        this.validate();
        this.quote = null;
        if (this.a.caps.planning >= 2) {
          if (active(this.a.job)) this.draft.enqueue = true;
          const { plan } = await call(
            "preview",
            payload(this.draft, this.file, this.a.caps),
          );
          if (gen !== this.generation) return;
          if (!plan)
            throw Error(
              this.t("Preview unavailable.", "Anteprima non disponibile."),
            );
          this.quote = plan;
        }
        this.page = "review";
      }
      if (k === "import") {
        await this.importFile(v, printer, gen);
      } else if (["remove", "refresh", "confirm", "cancel"].includes(k)) {
        if (
          k === "remove" &&
          !window.confirm(
            this.t(
              "Permanently remove this local file?",
              "Eliminare definitivamente questo file locale?",
            ),
          )
        )
          return;
        if (
          k === "cancel" &&
          !window.confirm(
            this.t(
              "Cancel this reservation?",
              "Annullare questa prenotazione?",
            ),
          )
        )
          return;
        if (
          k === "confirm" &&
          !this.shadowRoot.querySelector('[data-field="confirmed"]')?.checked
        )
          return;
        const selected = this.fileId;
        if (k === "remove") await call("remove", { file_id: v });
        if (gen !== this.generation) return;
        if (k === "confirm" || k === "cancel") {
          const reply =
            k === "cancel"
              ? await call("cancel", { job_id: v })
              : await call("schedule", {
                  ...payload(this.draft, this.file, this.a.caps),
                  confirmed: true,
                });
          if (gen !== this.generation) return;
          this.page = "activity";
          this.a = { ...this.a, job: reply.job };
        }
        const { files, queue = [], history = [], ...a } = await call("status");
        if (gen !== this.generation) return;
        this.files = files;
        this.queue = queue;
        this.history = history;
        this.a = a;
        if (k === "confirm" || k === "cancel") this.draft = blank(a.caps);
        if (!files.some((f) => f.id === selected)) {
          const page = this.page;
          this.select(files[0]?.id);
          this.page = page;
        }
      }
    } catch (e) {
      if (gen !== this.generation) return;
      this.error = e?.message || String(e);
      if (k === "import") this.page = "library";
      if (k === "confirm") {
        this.page = "activity";
        this.error +=
          " " +
          this.t("Refresh before retrying.", "Aggiorna prima di riprovare.");
      }
    }
    if (gen === this.generation) {
      this.busy = false;
      try {
        this.render();
      } catch (error) {
        // A bad preview must not leave the last progress message on screen.
        console.error("[Anycubic Print Manager] Card rendering failed", error);
        this.page = "library";
        this.error = this.t(
          "Unable to display the preview. Check the browser console for details.",
          "Anteprima non disponibile. Trovi i dettagli nella console del browser.",
        );
        this.render();
      }
    }
  }
  render() {
    const t = this.t.bind(this);
    const nav = ["plan", "library", "activity"]
      .map((k, i) =>
        this.button(
          "tab",
          icon(["plus", "archive", "activity"][i]) +
            this.l(k) +
            (k === "library" && this.files.length
              ? `<sup>${this.files.length}</sup>`
              : ""),
          this.page === k || (i === 0 && this.page === "review")
            ? "current"
            : "",
          k,
        ),
      )
      .join("");
    const error = this.error
      ? `<p role="alert" class="error">${escape(this.error)}</p>${this.a ? this.button("refresh", t("Refresh", "Aggiorna"), "link") : ""}`
      : "";
    const stop = ["upload", "archive", "check", "status"].includes(this.busy)
      ? `<button class="link" type="button" data-action="stop-wait">${t("Stop waiting", "Interrompi attesa")}</button>`
      : "";
    this.bodyNode.innerHTML = `<style>${styles}</style><ha-card class="${this.h.themes?.darkMode ? "dark" : ""}">
    ${this.a ? `<div class="top">${this.header()}</div><nav>${nav}</nav>` : ""}
    <main aria-live="polite">${error}${this.busy ? `<p>${escape(this.progress)}</p>${stop}` : this.a ? this[this.page]() : ""}</main></ha-card>`;
  }
}
if (!customElements.get(TAG)) {
  customElements.define(TAG, PrintCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG,
    name: "Anycubic Print Manager",
    description: "Schedule prints and manage the local G-code library.",
    preview: true,
  });
}

})();
