# Ingegneria del software in Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Catalogiamo e descriviamo le principali pratiche di ingegneria del software di Google.

Il repository del codice sorgente:

* La maggior parte del codice di Google è conservata in un unico repository di codice sorgente unificato, accessibile a tutti gli ingegneri.

* Quasi tutto lo sviluppo avviene sulla "testa" (head) del repository, non su branch.

* Sistemi automatici eseguono i test di frequente.

* Gli alberi di codice hanno dei responsabili e qualsiasi modifica al codice di un albero deve essere approvata da un responsabile.

Il sistema di build:

* I singoli passaggi di build devono essere "ermetici": dipendono solo dai propri input dichiarati.

* I singoli passaggi di build sono deterministici, quindi i risultati possono essere messi in cache "nel cloud" e le ricompilazioni sono rapide.

* Ogni sottoalbero può avere controlli di presubmit.

Revisione del codice:

* Google ha sviluppato eccellenti strumenti di revisione del codice basati sul web.​

* Tutte le modifiche al repository principale del codice sorgente DEVONO essere riviste da almeno un altro ingegnere.

* Le discussioni di revisione del codice di ogni progetto vengono copiate automaticamente nella mailing list del progetto.

* Esiste una sezione "sperimentale" del repository in cui non vengono applicati i normali requisiti di revisione del codice.

* Gli ingegneri sono incoraggiati a mantenere piccola ogni singola modifica.

* Le sfide più grandi vengono preferibilmente suddivise in modifiche più piccole, che si possano rivedere facilmente in un'unica volta.

Test:

* I test unitari sono fortemente incoraggiati e ampiamente praticati.

* Anche i test di integrazione e i test di regressione sono ampiamente praticati.

* I controlli di presubmit possono essere applicati automaticamente come parte del processo di revisione e di commit del codice.

* In Google anche i test di carico prima del rilascio sono de rigueur.

* Google dispone di strumenti automatici per misurare la copertura dei test.

Tracciamento dei bug:

* Tracciamo bug, richieste di funzionalità, problemi dei clienti e processi (come i rilasci o le attività di pulizia).
