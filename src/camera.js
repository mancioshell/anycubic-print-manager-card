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
