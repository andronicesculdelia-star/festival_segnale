## Sessione 1

- Ho chiesto all’AI di aiutarmi ad aggiornare il sito Segnale e di spiegare i passaggi in modo semplice.
- Ho usato le indicazioni per cambiare colori e font da `style.css`, disporre il menu in modo responsive e rendere sticky l’intestazione.
- Ho chiesto aiuto per capire perché GitHub Pages mostrava una versione vecchia; ho controllato l’indirizzo pubblicato e la repository.
- Ho completato `dati/eventi.json` e `dati/sedi.json` con sei eventi e tre sedi, collegando gli eventi alle sedi tramite `sede_id`.
- Ho chiesto una scheda dati per `dati/SCHEMA.md` e una versione di `programma.html` senza schede scritte a mano, da popolare leggendo i JSON con `fetch`.
- Ho preparato le istruzioni per aggiungere in `info.html` un riquadro meteo con dati Open-Meteo, ora del dato, fonte, licenza e messaggio di errore.
- Ho verificato i contenuti confrontandoli con il codice e i dati condivisi in chat. Devo ancora provare nel sito che il caricamento dei JSON e del meteo funzioni e che le modifiche siano pubblicate correttamente.
- Problema incontrato: non era chiaro quali modifiche fare nei file e perché GitHub Pages mostrasse una versione precedente. L’ho affrontato procedendo per passaggi e chiedendo di riscrivere `programma.html` completo. La pubblicazione del sito resta da verificare.

## Sessione 2

Ho aggiornato il sito Segnale per caricare eventi e sedi da due schede di un foglio Google pubblicato in formato CSV, invece che dai file JSON. Ho usato Papa Parse per leggere i CSV e ho mantenuto la relazione tra `sede_id` degli eventi e `id` delle sedi. Ho verificato il caricamento del programma e il messaggio «Sede da definire» usando un ID di sede inesistente.
