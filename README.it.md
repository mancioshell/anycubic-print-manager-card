# Scheda Anycubic Print Manager

[![Release](https://img.shields.io/github/v/release/mancioshell/anycubic-print-manager-card?include_prereleases&label=beta)](https://github.com/mancioshell/anycubic-print-manager-card/releases) [![Checks](https://github.com/mancioshell/anycubic-print-manager-card/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/mancioshell/anycubic-print-manager-card/actions/workflows/checks.yml) [![GPL-3.0](https://img.shields.io/github/license/mancioshell/anycubic-print-manager-card)](https://github.com/mancioshell/anycubic-print-manager-card/blob/main/LICENSE) [![Card asset downloads](https://img.shields.io/github/downloads/mancioshell/anycubic-print-manager-card/total?label=card%20downloads)](https://github.com/mancioshell/anycubic-print-manager-card/releases)

Pianifica una stampa della Kobra S1 dalla dashboard di Home Assistant. Prima di confermare controlla file, slot ACE, asciugatura e costo stimato.

**[Prova la demo interattiva](https://mancioshell.github.io/anycubic-print-manager-card/?lang=it)** · [Integrazione](https://github.com/mancioshell/ha-anycubic-print-manager) · [Roadmap](ROADMAP.md) · [Discussioni](https://github.com/mancioshell/anycubic-print-manager-card/discussions) · [English](README.md)

<!-- ha-marketplace:exclude-start -->

[![Apri la scheda nel Marketplace di Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mancioshell&repository=anycubic-print-manager-card&category=plugin)

Repository personalizzato · Abilita le versioni beta. Installa prima Anycubic Cloud, poi Print Manager e infine la scheda facoltativa.

<!-- ha-marketplace:exclude-end -->

## Prova senza stampante

Apri il [simulatore](https://mancioshell.github.io/anycubic-print-manager-card/?lang=it), scegli **Rivedi stampa** e conferma la prenotazione di esempio. Usa i comandi della simulazione per passare dalla preparazione alla stampa e allo storico. Puoi anche tenere un secondo file in coda. La demo usa dati fittizi in memoria. I file selezionati restano nel browser e il video è disattivato.

[![Kobra S1 con ACE e presa dedicata. Apri la demo interattiva.](docs/preview-it.png)](https://mancioshell.github.io/anycubic-print-manager-card/?lang=it)

[Riepilogo e costi](docs/quote-it.png) · [Coda](docs/queue-it.png) · [Versione mobile](docs/mobile-it.png)

<details>
<summary>Guarda la simulazione dalla prenotazione allo storico (GIF)</summary>

![Anteprima, prenotazione, preparazione, stampa ed esito](docs/walkthrough.gif)

</details>

Per provarla offline apri `demo/index.html` nella cartella estratta mantenendo `dist` al suo posto. Il simulatore legge nome e dimensioni del file e genera i metadati di esempio. Cambiando lingua o configurazione hardware si ricomincia.

## Compatibilità e verifiche

| Componente | Supporto nella beta |
| --- | --- |
| Home Assistant | 2026.12+ con account amministratore. Installazione e anteprime in sola lettura verificate su Container 2026.12.3. |
| Print Manager | Integrazione **0.2.0-beta.1** con scheda **0.2.0-beta.2**. |
| [Anycubic Cloud di ljschmitt](https://github.com/ljschmitt/hass-anycubic_cloud_v3) | Necessario. Avvio della stampa abilitato solo con **0.5.7-beta.2** e **0.5.7-beta.5**. |
| Kobra S1 | Firmware 2.7.3.7 sulla macchina di riferimento. Resta da verificare un ciclo fisico completo e sorvegliato con questo gestore. |
| Filamento | Un materiale, bobina esterna o un solo ACE principale con slot 1–4. La configurazione di riferimento usa ACE 2 Pro. |
| Videocamera | Lettore Cloud verificato con sessioni simulate. Video reale da verificare. Videocamera esterna di Home Assistant facoltativa. |

## Ringraziamenti e videocamera

Grazie a [ljschmitt](https://github.com/ljschmitt) e ai [contributori di Anycubic Cloud](https://github.com/ljschmitt/hass-anycubic_cloud_v3/graphs/contributors) per [l’integrazione Home Assistant](https://github.com/ljschmitt/hass-anycubic_cloud_v3) e [Anycubic Cloud Card](https://github.com/ljschmitt/hass-anycubic_card). Il loro lavoro gestisce account, MQTT, dati e comandi di stampante e ACE, lettura del G-code, caricamento sul Cloud e riproduzione video. Print Manager aggiunge archivio locale, pianificazione, stime dei costi e coda supervisionata. I due repository di Print Manager sono progetti indipendenti.

Premi l’icona della videocamera e scegli **Anycubic Cloud**. La scheda usa il lettore incluso in Anycubic Cloud, senza richiedere la sua scheda separata. Accedi via HTTPS o localhost. Il lettore originale apre la sessione con il fornitore video. Chiudendo la finestra, nascondendo la pagina o scegliendo la videocamera esterna il lettore si disconnette. Print Manager non salva credenziali video. La disponibilità dipende da modello, firmware, rete e versione del lettore.

Puoi selezionare un’entità `camera.*` nelle opzioni dell’integrazione o nel campo `external_camera` della scheda, che ha la precedenza. **Videocamera esterna** apre il riquadro di Home Assistant. Con `hide_cloud_camera: true` puoi nascondere la sorgente Cloud. La scheda non seleziona altre videocamere in automatico.

## Pianificazione e attività nella 0.2.0-beta.2

Per tutte le funzioni della scheda usa l’integrazione Print Manager 0.2.0-beta.1. La demo simula i dati e tiene disattivato il video.

- Scegli **Subito**, **Accendi alle** (con presa dedicata) o **Stampa dalle**. Nel riepilogo puoi leggere la stima dell’ora di fine.
- **Tieni in coda** salva fino a 25 piani per stampante, ordinati per inizio della preparazione. Solo una prenotazione alla volta può partire. In **Attività**, dopo aver liberato il piatto, rivedi il piano, aggiorna gli orari scaduti e conferma. Lo storico conserva gli ultimi 100 esiti, compresi annullamenti e interruzioni. Anche il riuso delle impostazioni richiede una nuova conferma.
- Nelle opzioni dell’integrazione imposta i minuti di preasciugatura per materiale. Con zero il profilo resta disattivato. Per ogni stampa puoi applicare il profilo. Il gestore seleziona il preset ACE più breve alla temperatura indicata che copre preasciugatura, stampa e 60 minuti di margine. L’umidità è informativa.
- Imposta prezzo al kg, prezzo al kWh e potenza media in watt nell’integrazione o in **Opzioni di stampa**. Zero indica un dato mancante. Il calcolo usa i grammi dello slicer e la potenza media durante preasciugatura e stampa. Il totale richiede entrambe le voci. A fine stampa, se il misuratore in W ha fornito dati continui, lo storico stima l’energia dai campioni dell’intero ciclo gestito, compreso l’eventuale raffreddamento monitorato. Il filamento resta una stima.
- Preparazione, attività di stampa rilevata, completamento ed errori aggiornano la notifica persistente e l’eventuale entità di notifica. Per ulteriori automazioni puoi usare l’evento `anycubic_print_manager_job`.

<!-- ha-marketplace:exclude-start -->

## Installazione con Marketplace (HACS)

Da **Impostazioni → Marketplace**, collega GitHub e aggiungi `mancioshell/anycubic-print-manager-card` come repository personalizzato. Apri **Anycubic Print Manager Card**, abilita se necessario le versioni beta e scarica la versione con tag. Installa prima l’integrazione associata. Ricarica il browser e scegli il sensore del gestore nell’editor della scheda. In modalità storage la risorsa viene registrata automaticamente.

Scegli un solo metodo di installazione. Le istruzioni per la copia manuale servono a chi installa dai sorgenti.

<!-- ha-marketplace:exclude-end -->

## Uso in Home Assistant

1. Configura [Anycubic Print Manager](https://github.com/mancioshell/ha-anycubic-print-manager). Richiede Home Assistant 2026.12 o successivo e un account amministratore.
2. Copia `dist/anycubic-print-manager-card.js` in `<config>/www/`. Inserisci `/local/anycubic-print-manager-card.js?v=0.2.0-beta.2` tra le risorse della dashboard come modulo JavaScript. Ricarica la pagina.
3. Nell’editor aggiungi Anycubic Print Manager e seleziona il sensore del gestore. Puoi assegnare un titolo. Aggiungi una scheda per ciascuna stampante.
4. In **Archivio** carica un file G-code. Selezionalo, imposta filamento e orari, poi apri **Rivedi stampa**. Il disegno indica solo l’ingombro dichiarato nel file. Verifica il percorso nello slicer.
5. Le cinque opzioni di stampa sono attive e modificabili. Lo spegnimento dopo il raffreddamento è separato e disattivato di default. La sezione **Attività** consente di annullare una prenotazione prima della preparazione.

L’orario è quello di Home Assistant. Il caricamento Cloud avviene dal gestore prima della stampa. La prova in dashboard con dispositivi reali rimane da eseguire.

## Supporto e contributi

Usa [Discussioni](https://github.com/mancioshell/anycubic-print-manager-card/discussions) per chiedere aiuto e i [moduli](https://github.com/mancioshell/anycubic-print-manager-card/issues/new/choose) per segnalare problemi o proporre funzionalità. Prima di condividere esempi leggi [CONTRIBUTING.md](CONTRIBUTING.md) e [SECURITY.md](SECURITY.md). Tieni privati G-code, token, identificativi e diagnostica completa.
