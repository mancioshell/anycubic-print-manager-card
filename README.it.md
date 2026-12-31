# Scheda Anycubic Print Manager

[Anteprima in italiano](docs/preview-it.png) · [Versione mobile](docs/mobile-it.png)

Apri `demo/index.html` dalla cartella estratta mantenendo la directory `dist` al suo posto. Puoi provare il caricamento, le opzioni, il riepilogo, la prenotazione e l’annullamento. I dati della demo sono simulati in memoria. Cambiando lingua, tema o accessori si riparte dall’esempio iniziale.

## Installazione con Marketplace (HACS)

Da **Impostazioni → Marketplace**, collega GitHub e aggiungi `mancioshell/anycubic-print-manager-card` come repository personalizzato. Apri **Anycubic Print Manager Card**, abilita se necessario le versioni beta e scarica la versione con tag. Installa prima l’integrazione associata. Ricarica il browser e scegli il sensore del gestore nell’editor della scheda. In modalità storage la risorsa viene registrata automaticamente.

Scegli un solo metodo di installazione. Le istruzioni per la copia manuale servono a chi installa dai sorgenti.

## Uso in Home Assistant

1. Configura [Anycubic Print Manager](https://github.com/mancioshell/ha-anycubic-print-manager). Richiede Home Assistant 2026.12 o successivo e un account amministratore.
2. Copia `dist/anycubic-print-manager-card.js` in `<config>/www/`. Inserisci `/local/anycubic-print-manager-card.js?v=0.1.0-beta.4` tra le risorse della dashboard come modulo JavaScript. Ricarica la pagina.
3. Nell’editor aggiungi Anycubic Print Manager e seleziona il sensore del gestore. Puoi assegnare un titolo. Aggiungi una scheda per ciascuna stampante.
4. In **Archivio** carica un file G-code. Selezionalo, imposta filamento e orari, poi apri **Rivedi stampa**. Il disegno indica solo l’ingombro dichiarato nel file. Verifica il percorso nello slicer.
5. Le cinque opzioni di stampa sono attive e modificabili. Lo spegnimento dopo il raffreddamento è separato e disattivato di default. La sezione **Attività** consente di annullare una prenotazione prima della preparazione.

L’orario è quello di Home Assistant. La scheda comunica solo con il gestore e il servizio di caricamento di Home Assistant. Il caricamento Cloud avviene dal gestore prima della stampa. La prova in dashboard con dispositivi reali rimane da eseguire.

![Scheda in italiano](docs/preview-it.png)
