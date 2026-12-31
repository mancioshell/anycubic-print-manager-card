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
    this.shadowRoot.addEventListener("click", (ev) => {
      const button = ev.target.closest("button");
      if (button && !button.disabled && !this.busy)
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
    this.previous = null;
    this.generation = (this.generation || 0) + 1;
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
      this.uid === this.h.user?.id
    )
      return;
    const reset =
      !this.previous ||
      !compatibleEntity(this.previous) ||
      this.uid !== this.h.user?.id;
    this.previous = state;
    this.it = it;
    this.uid = this.h.user?.id;
    if (!compatibleEntity(state) || !this.h.user?.is_admin) {
      this.generation = (this.generation || 0) + 1;
      this.a = null;
      this.busy = false;
      this.error = this.t(
        "Select a loaded Print Manager sensor and sign in as an administrator.",
        "Seleziona un sensore Print Manager disponibile e accedi come amministratore.",
      );
      return this.render();
    }
    if (reset) {
      this.generation = (this.generation || 0) + 1;
      this.a = state.attributes;
      this.files = [];
      this.draft = blank();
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
    this.a = state.attributes;
    if (changed || jobChanged) {
      if (this.page === "review") this.page = "plan";
      if (changed) {
        this.draft = blank();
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
  select(id) {
    this.fileId = id;
    this.draft = blank();
    this.page = "plan";
    this.details = false;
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
    const call = (name, params) => this.service(name, params, printer);
    this.error = "";
    try {
      if (k === "upload") return this.shadowRoot.getElementById("file").click();
      if (k === "camera")
        return this.dispatchEvent(
          new CustomEvent("hass-more-info", {
            bubbles: true,
            composed: true,
            detail: { entityId: this.a.caps.camera },
          }),
        );
      if (k === "tab") this.page = v;
      if (k === "back") this.page = "plan";
      if (k === "mode") this.draft.mode = v;
      if (k === "slot") this.draft.slot = Number(v);
      if (k === "select") this.select(v);
      if (k === "review") {
        this.validate();
        this.page = "review";
      }
      if (["import", "remove", "refresh", "confirm", "cancel"].includes(k)) {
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
        this.busy = true;
        this.render();
        let selected = this.fileId;
        if (k === "import") {
          if (
            !/\.gcode$/i.test(v.name) ||
            v.size === 0 ||
            v.size > 100 * 1024 * 1024
          )
            throw Error(
              this.t(
                "Choose a .gcode file up to 100 MiB.",
                "Scegli un file .gcode fino a 100 MiB.",
              ),
            );
          const data = new FormData();
          data.append("file", v);
          const res = await this.h.fetchWithAuth("/api/file_upload", {
            method: "POST",
            body: data,
          });
          if (!res.ok) throw Error(`Upload HTTP ${res.status}`);
          const { file_id } = await res.json();
          if (gen !== this.generation) return;
          selected = (await call("archive", { upload_id: file_id })).file.id;
        }
        if (k === "remove") await call("remove", { file_id: v });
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
        const { files, ...a } = await call("status");
        if (gen !== this.generation) return;
        this.files = files;
        this.a = a;
        if (k === "import" || !files.some((f) => f.id === selected)) {
          const page = this.page;
          this.select(k === "import" ? selected : files[0]?.id);
          if (k !== "import") this.page = page;
        }
      }
    } catch (e) {
      if (gen !== this.generation) return;
      this.error = e.message || String(e);
      if (k === "confirm") {
        this.page = "activity";
        this.error +=
          " " +
          this.t("Refresh before retrying.", "Aggiorna prima di riprovare.");
      }
    }
    if (gen === this.generation) {
      this.busy = false;
      this.render();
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
    this.shadowRoot.innerHTML = `<style>${styles}</style><ha-card class="${this.h.themes?.darkMode ? "dark" : ""}">
    ${this.a ? `<div class="top">${this.header()}</div><nav>${nav}</nav>` : ""}
    <main aria-live="polite">${error}${this.busy ? `<p>${t("Working…", "Operazione in corso…")}</p>` : this.a ? this[this.page]() : ""}</main></ha-card>`;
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
