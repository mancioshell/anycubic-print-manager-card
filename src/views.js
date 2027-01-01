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
      ${c.camera ? this.button("camera", icon("camera") + `<span class="sr">Camera</span>`) : ""}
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
    ${this.button("remove", icon("remove") + `<span class="sr">${this.t("Delete", "Elimina")}</span>`, "danger", f.id, active(this.a.job) && this.a.job.file_id === f.id)}</div>`,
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
     </div></details>`;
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
             .join("")}</div>${connected(this.a.live) ? "" : `<p>${t("Last known slots. Verify filament before printing.", "Ultimi dati degli slot. Verifica le bobine prima di stampare.")}</p>`}`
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
     <div class="modes">${(c.plug ? ["now", "power", "print"] : ["now", "print"]).map((k) => this.button("mode", this.l(k), d.mode === k ? "selected" : "", k)).join("")}</div>
     ${d.mode !== "now" ? `<label>${t("Date and time", "Data e ora")} · ${escape(this.a.zone)}<input data-field="at" type="datetime-local" value="${escape(d.at)}"></label>` : ""}
     ${
       c.ace
         ? `<label>${t("ACE pre-drying (min)", "Preasciugatura ACE (min)")}<span class="right">${this.temp ? escape(this.temp) + " °C" : t("Not configured", "Da configurare")}</span>
     <input data-field="heat" type="number" min="0" max="1440" step="1" value="${d.heat}" ${this.temp ? "" : "disabled"}></label>
     <p>${d.heat ? t("Drying continues during printing.", "L’asciugatura prosegue durante la stampa.") : t("0 disables drying.", "Con 0 l’asciugatura è disattivata.")}</p>`
         : ""
     }
     ${this.options()}</div></div>
     ${!c.compatible ? `<p class="error">${t("Unsupported Anycubic Cloud version", "Versione Anycubic Cloud non supportata")} ${escape(c.cloud_version)}</p>` : ""}
     ${active(this.a.job) ? this.button("tab", t("View active job", "Vedi lavoro attivo") + icon("arrow"), "primary wide", "activity") : this.button("review", t("Review print", "Rivedi stampa") + icon("arrow"), "primary wide", "", !c.compatible)}`;
  }
  review() {
    const d = this.draft,
      t = this.t.bind(this),
      c = this.a.caps;
    return `<div class="line">${this.button("back", icon("back") + t("Edit", "Modifica"), "link")}<h3>${t("Check before sending", "Verifica prima dell’invio")}</h3></div>
    ${this.renderFilePreview(this.file)}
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
    <label class="consent"><input type="checkbox" data-field="confirmed">${t("I verified the G-code, clear and clean bed, nozzle, filament type and quantity, ventilation and supervision.", "Ho verificato G-code, piatto libero e pulito, ugello, tipo e quantità di filamento, ventilazione e sorveglianza.")}</label>
    ${this.button("confirm", d.mode === "now" ? t("Confirm and start", "Conferma e avvia") : t("Confirm booking", "Conferma prenotazione"), "primary wide", "", true)}`;
  }
  activity() {
    const t = this.t.bind(this),
      j = this.a.job,
      v = this.a.live;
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
    ${j.phase === "scheduled" ? this.button("cancel", t("Cancel booking", "Annulla prenotazione"), "outline danger wide", j.id) : ""}`;
  }
}
