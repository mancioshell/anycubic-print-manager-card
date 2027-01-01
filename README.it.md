# Scheda Anycubic Print Manager

[Anteprima in italiano](docs/preview-it.png) · [Riepilogo e costi](docs/quote-it.png) · [Coda](docs/queue-it.png) · [Versione mobile](docs/mobile-it.png)

Apri `demo/index.html` dalla cartella estratta mantenendo la directory `dist` al suo posto. Puoi provare il caricamento, le opzioni, il riepilogo, la prenotazione e l’annullamento. I dati della demo sono simulati in memoria. Cambiando lingua, tema o accessori si riparte dall’esempio iniziale.

## Ringraziamenti e videocamera

Grazie a [ljschmitt](https://github.com/ljschmitt) e ai [contributori di Anycubic Cloud](https://github.com/ljschmitt/hass-anycubic_cloud_v3/graphs/contributors) per [l’integrazione Home Assistant](https://github.com/ljschmitt/hass-anycubic_cloud_v3) e [Anycubic Cloud Card](https://github.com/ljschmitt/hass-anycubic_card). Il loro lavoro gestisce account, MQTT, dati e comandi di stampante e ACE, lettura del G-code, caricamento sul Cloud e riproduzione video. Print Manager aggiunge archivio locale, pianificazione, stime dei costi e coda supervisionata. I due repository di Print Manager sono progetti indipendenti.

Premi l’icona della videocamera e scegli **Anycubic Cloud**. La scheda usa il lettore incluso in Anycubic Cloud, senza richiedere la sua scheda separata. Accedi via HTTPS o localhost. Il lettore originale apre la sessione con il fornitore video. Chiudendo la finestra, nascondendo la pagina o scegliendo la videocamera esterna il lettore si disconnette. Print Manager non salva credenziali video. La disponibilità dipende da modello, firmware, rete e versione del lettore.

Puoi selezionare un’entità `camera.*` nelle opzioni dell’integrazione o nel campo `external_camera` della scheda, che ha la precedenza. **Videocamera esterna** apre il riquadro di Home Assistant. Con `hide_cloud_camera: true` puoi nascondere la sorgente Cloud. La scheda non seleziona altre videocamere in automatico.

## Pianificazione e attività nella 0.2.0-beta.1

Aggiorna entrambi i componenti Print Manager per usare tutte le funzioni. La demo simula i dati e tiene disattivato il video.

- **Fine prevista** calcola a ritroso la preparazione usando durata della stampa, asciugatura e cinque minuti per la connessione. L’anteprima mostra orari indicativi.
- **Tieni in coda** salva fino a 25 piani per stampante, ordinati per inizio della preparazione. Solo una prenotazione alla volta può partire. In **Attività**, dopo aver liberato il piatto, rivedi il piano, aggiorna gli orari scaduti e conferma. Lo storico conserva gli ultimi 100 esiti, compresi annullamenti e interruzioni. Anche il riuso delle impostazioni richiede una nuova conferma.
- Nelle opzioni dell’integrazione imposta i minuti di preasciugatura per materiale. Con zero il profilo resta disattivato. Per ogni stampa puoi applicare il profilo. Il gestore seleziona il preset ACE più breve alla temperatura indicata che copre preasciugatura, stampa e 60 minuti di margine. L’umidità è informativa.
- Imposta prezzo al kg, prezzo al kWh e potenza media in watt nell’integrazione o in **Opzioni di stampa**. Zero indica un dato mancante. Il calcolo usa i grammi dello slicer e la potenza media durante preasciugatura e stampa. Il totale richiede entrambe le voci. A fine stampa, se il misuratore in W ha fornito dati continui, lo storico stima l’energia dai campioni dell’intero ciclo gestito, compreso l’eventuale raffreddamento monitorato. Il filamento resta una stima.
- Preparazione, attività di stampa rilevata, completamento ed errori aggiornano la notifica persistente e l’eventuale entità di notifica. Per ulteriori automazioni puoi usare l’evento `anycubic_print_manager_job`.

## Installazione con Marketplace (HACS)

Da **Impostazioni → Marketplace**, collega GitHub e aggiungi `mancioshell/anycubic-print-manager-card` come repository personalizzato. Apri **Anycubic Print Manager Card**, abilita se necessario le versioni beta e scarica la versione con tag. Installa prima l’integrazione associata. Ricarica il browser e scegli il sensore del gestore nell’editor della scheda. In modalità storage la risorsa viene registrata automaticamente.

Scegli un solo metodo di installazione. Le istruzioni per la copia manuale servono a chi installa dai sorgenti.

## Uso in Home Assistant

1. Configura [Anycubic Print Manager](https://github.com/mancioshell/ha-anycubic-print-manager). Richiede Home Assistant 2026.12 o successivo e un account amministratore.
2. Copia `dist/anycubic-print-manager-card.js` in `<config>/www/`. Inserisci `/local/anycubic-print-manager-card.js?v=0.2.0-beta.1` tra le risorse della dashboard come modulo JavaScript. Ricarica la pagina.
3. Nell’editor aggiungi Anycubic Print Manager e seleziona il sensore del gestore. Puoi assegnare un titolo. Aggiungi una scheda per ciascuna stampante.
4. In **Archivio** carica un file G-code. Selezionalo, imposta filamento e orari, poi apri **Rivedi stampa**. Il disegno indica solo l’ingombro dichiarato nel file. Verifica il percorso nello slicer.
5. Le cinque opzioni di stampa sono attive e modificabili. Lo spegnimento dopo il raffreddamento è separato e disattivato di default. La sezione **Attività** consente di annullare una prenotazione prima della preparazione.

L’orario è quello di Home Assistant. Il caricamento Cloud avviene dal gestore prima della stampa. La prova in dashboard con dispositivi reali rimane da eseguire.

![Scheda in italiano](docs/preview-it.png)
