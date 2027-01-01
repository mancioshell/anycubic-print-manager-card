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
