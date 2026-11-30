# Le leggi non scritte dell'ingegneria in Stedi

Questo documento raccoglie i capisaldi della cultura ingegneristica di Stedi.
Seguendo questo schema, lo sviluppo del prodotto può talvolta arrestarsi
bruscamente. Il lavoro in sé può risultare noioso e frustrante. I progressi
possono richiedere un tempo molte volte superiore a quello necessario con altri
metodi.

Questo impatto è di breve termine, trascurabile e, in ultima analisi,
irrilevante. Lo schema è allineato alle nostre ambizioni di lungo periodo;
nulla è più importante che mantenere un livello elevato in tutti questi ambiti.

Questa è la differenza tra principi e preferenze: i principi sono ciò che si fa
a prescindere dal costo; tutto il resto è solo una preferenza.

### Princìpi cardine

* Ridurre al minimo la fatica operativa a lungo termine.

* Eliminare gli sprechi.

### Pratiche

Le pratiche seguenti rappresentano l'aspettativa minima nei confronti di tutti i
team:

* La sicurezza è il lavoro numero zero.

  * Nulla è più importante della sicurezza dei nostri sistemi.

* Dare priorità alla reperibilità (on-call).

  * Implementare un sistema di avvisi e allarmi accurato e pragmatico.

  * Il livello di partenza per avvisi e allarmi deve essere pari a zero.

  * Dare priorità al lavoro per mitigare le cause delle segnalazioni urgenti
    (pages) rispetto a qualsiasi altra cosa, tranne la sicurezza.

* Definire tutta l'infrastruttura come codice.

  * Definire come codice tutta l'infrastruttura di produzione, dalle pipeline di
    build e di distribuzione fino alle dashboard operative.

  * Automatizzare gli aggiornamenti delle dipendenze e i rilasci in produzione.

  * Mantenere aggiornate tutte le dipendenze in tutti i repository non
    archiviati.

  * Le dipendenze possono essere aggiornate singolarmente o in blocco, in tempo
    reale o con un certo ritardo (per sicurezza o per comodità), ma il processo
    deve essere automatizzato.

* Analizzare le metriche dei servizi, i tempi di build e i costi
  dell'infrastruttura.

  * Esaminare le metriche dei servizi, i tempi di build e i costi
    dell'infrastruttura (sia per singola richiesta sia come spesa totale).

  * L'obiettivo non è ridurre al minimo, in senso stretto, queste metriche
    tramite investimenti illimitati con rendimenti decrescenti, ma far emergere
    difetti di configurazione o di implementazione che causano sprechi
    inutili.

* Anticipare il dolore.

  * Quando il futuro di un servizio è assicurato (cioè quando raggiunge, o
    raggiungerà presto, la disponibilità generale, GA), anticipare i problemi
    tecnici che col tempo diventano più difficili (ad esempio modifiche non
    retrocompatibili o gravi carenze architetturali).

### Pratiche per le pratiche

Il "massimo impegno" (‘best effort’) è inefficace: se bastasse il "massimo
impegno", tutto sarebbe già a posto!

Si implementino invece meccanismi di miglioramento continuo; in generale,
controlli preventivi e/o investigativi ovunque possibile, con un processo di
analisi delle cause profonde per qualsiasi eccezione.

## Scelta dei componenti

Nella lotta contro l'entropia, usiamo il seguente schema di priorità per i tipi
di componenti:

* Primitive gestite, ‘serverless’.

  * Usare primitive gestite e serverless (definite come "prezzi basati
    sull'utilizzo con poca o nessuna pianificazione della capacità") ovunque
    possibile, anche a costo di una minore funzionalità.

  * All'interno di queste opzioni di servizi gestiti, usare la primitiva di
    livello più alto adatta al caso d'uso.

* Librerie open source e standard aperti.

  * Dove non si trova un servizio gestito adatto, usare librerie open source e
    adottare standard aperti ovunque possibile.

* Codice e formati propri.

  * Quando tutte le altre opzioni sono esaurite, lo costruiamo noi.

### Schema di selezione per le fonti dei componenti

* Puntare a un insieme coeso di componenti, anziché scegliere le soluzioni
  migliori della propria categoria, anche quando esistono alternative più
  convincenti o più diffuse.

* Nella scelta di un insieme di componenti, investire in ecosistemi che si
  rafforzano continuamente, costruiti da organizzazioni ad alta velocità e
  filosoficamente allineate con Stedi. Gli ecosistemi attuali comprendono AWS
  (infrastruttura) e GitHub (controllo del codice sorgente, build e rilascio).

* Introdurre nuovi ecosistemi in corrispondenza di un confine netto (ad esempio
  GitHub per il controllo del codice sorgente, la build e il rilascio del
  codice; AWS per l'esecuzione del codice), anziché nel mezzo di un sistema. Ad
  esempio, non useremmo un database ospitato su PlanetScale in un backend che
  per il resto è interamente su AWS.

## Refactoring

Spesso individuiamo modi più adatti di costruire qualcosa (cioè più adatti
secondo lo schema sopra descritto) dopo aver iniziato, o dopo aver finito. Ad
esempio, potremmo iniziare scrivendo codice nostro, per poi accorgerci che
quanto scritto è simile a una libreria open source.

Quando il refactoring:

* diventerà più facile col tempo, aspetteremo che diventi più facile.

* diventerà più difficile col tempo, lo faremo senza indugio.

In generale, lo schema da seguire quando si valuta un refactoring è chiedersi:
se ricominciassimo oggi sapendo tutto ciò che sappiamo ora, lo costruiremmo in
questo nuovo modo che stiamo valutando? Se sì, diventerà più facile o più
difficile col tempo? Se lo costruireste in questo nuovo modo e col tempo
diventerà più difficile, fatelo adesso.

Detto questo, le migrazioni laterali su larga scala (lift-and-shift che
producono un'esperienza per il cliente funzionalmente equivalente) sono
estremamente costose. Cerchiamo di evitarle quando possibile.


## Comunicazione


### Discutere dei compromessi

Come tutti gli approcci allo sviluppo del software, quello di Stedi comporta
molti compromessi, tra cui, ma certamente non solo:

* I servizi gestiti, le librerie open source e gli standard aperti spesso hanno
  curve di apprendimento ripide e documentazione scarsa; sono spesso poco
  flessibili e carenti di funzionalità.

* I servizi gestiti sono più difficili da testare, più lenti su cui iterare e
  più difficili da diagnosticare; sono costosi e hanno roadmap imprevedibili.

* Mantenere l'infrastruttura come codice è noioso e faticoso.

* Gli aggiornamenti automatici delle dipendenze distraggono e sono soggetti a
  errori.

Questi stessi compromessi si ripresenteranno più e più volte; elencarli a ogni
bivio distrae e demoralizza. Si concentri invece la discussione sulla loro
mitigazione. Ad esempio:

* "Dato che questo servizio gestito sarà difficile da sottoporre a test
  unitari, definiamo un piano per rilasciare con fiducia."

* "Poiché il ciclo di feedback del rilascio nel cloud è più lento dello sviluppo
  in locale, dovremmo investire in strumenti per velocizzarlo."

* "La documentazione di questa libreria AWS è scarsa e obsoleta, quindi
  assicuriamoci di contribuire presto e spesso prima di perdere il contesto."

* "Questo servizio AWS non supporta una funzionalità che ci servirà in futuro,
  quindi fissiamo una riunione con il PM di AWS per capire se è nella loro
  roadmap prima di costruirla noi."

### Discutere degli ostacoli

La tecnologia evolve rapidamente. Tutte le funzionalità che usiamo oggi a un
certo punto non esistevano; le funzionalità che oggi non esistono potrebbero
esistere domani. Soprattutto, le funzionalità che pensa non esistano oggi
potrebbero già esistere.

Di fronte a un ostacolo o a un apparente vicolo cieco (ad esempio quando sembra
che un certo servizio gestito o una certa libreria non sia in grado di fare
qualcosa), distingua tra il caso in cui ha stabilito in modo definitivo che
qualcosa non è supportato e il caso in cui ha esaurito le idee che le sono
venute senza però aver dimostrato in modo definitivo che non è possibile.

In altre parole: "l'assenza di prove" non è "la prova dell'assenza". Le false
dichiarazioni di impossibilità sono estremamente costose per noi, in particolare
perché la falsa dichiarazione in un angolo di Stedi si diffonde in tutta Stedi.

Qualcosa è definitivo quando si può fornire un link alla documentazione
originale che conferma che non è possibile.

* Accettabile: "Una Lambda non può essere eseguita per più di 15 minuti; vedere
  la documentazione: Function timeout – 900 seconds (15 minutes)."

* Inaccettabile: "X-ray non supporta le tracce tra account [nessuna citazione]."

Quando ha provato diverse soluzioni ma non è riuscita a farla funzionare, questo
non è definitivo.

* Accettabile: "Non sono riuscito a mettere in sicurezza questa risorsa AWS
  tramite un ruolo con ambito limitato al tenant. Ecco cosa ho provato…"

* Inaccettabile: "L'accesso IAM limitato al tenant non funzionerà per questo."

Se ha provato diverse soluzioni e non è riuscito a far funzionare qualcosa,
scriva da qualche parte: "Non sono riuscito a farlo funzionare e sto esaurendo
idee e tempo. Ecco cosa ho provato…" Il modo più rapido per perdere credibilità
è dichiarare falsamente e con autorevolezza che qualcosa non è possibile senza
aver fatto il lavoro necessario a dimostrarlo.

Per contro, se vede dichiarare qualcosa come impossibile senza la documentazione
a supporto, chieda la documentazione. Se assiste a questo e non chiede il lavoro
che lo sostiene, ha abbassato il nostro livello di rigore tecnico.

### Comunicazione scritta

Il nostro standard "Scrivere le cose importanti" non significa "registrare le
azioni già compiute".

La funzione più importante della scrittura è quella di strumento per pensare. Ne
consegue che la scrittura dovrebbe quasi sempre precedere l'azione, in
particolare nello sviluppo del software.

Paul Graham lo ha spiegato bene in un saggio da cui ho tratto i brani seguenti:

"Scrivere di qualcosa, anche di qualcosa che si conosce bene, di solito mostra
che non lo si conosceva così bene come si pensava. Mettere le idee in parole è
una prova severa.

Una volta pubblicata una cosa, la convenzione vuole che ciò che si è scritto sia
ciò che si pensava prima di scriverlo. Erano le sue idee, e ora le ha espresse.
Ma sa che non è vero.

Non è solo il dover vincolare le idee a parole precise a rendere la scrittura
così esigente. La vera prova è rileggere ciò che si è scritto. Bisogna fingere
di essere un lettore neutrale che non sa nulla di ciò che ha in testa, ma solo
di ciò che ha scritto.

Potrebbero esistere persone i cui pensieri sono così perfettamente formati da
tradursi direttamente in parole. Ma non ne ho mai conosciuta nessuna in grado di
farlo, e se ne incontrassi una che dicesse di esserlo, mi sembrerebbe la prova
dei suoi limiti più che della sua abilità. Anzi, è un luogo comune dei film: il
tizio che sostiene di avere un piano per fare qualcosa di difficile e che, se
gli si chiedono altri dettagli, si batte un dito sulla testa e dice "È tutto
qui". Chiunque guardi il film sa cosa significa. Nel migliore dei casi il piano
è vago e incompleto. Molto probabilmente c'è qualche difetto non scoperto che lo
invalida completamente.

In ambiti definiti con precisione è possibile formare idee complete nella
propria testa. Si può giocare a scacchi a mente, per esempio. E i matematici
possono fare un po' di matematica a mente, anche se non sembrano sentirsi
sicuri di una dimostrazione oltre una certa lunghezza finché non la scrivono.
Ma questo sembra possibile solo con idee che si possono esprimere in un
linguaggio formale.

Il motivo per cui ho impiegato tanto tempo a stabilire questo punto piuttosto
ovvio è che porta a un altro che molti troveranno sconvolgente. Se scrivere le
proprie idee le rende sempre più precise e più complete, allora nessuno che non
abbia scritto su un argomento ha idee pienamente formate al riguardo. E chi non
scrive mai non ha idee pienamente formate su nulla di non banale.

A loro sembra di averle, soprattutto se non hanno l'abitudine di esaminare
criticamente il proprio pensiero. Le idee possono sembrare complete. È solo
quando si prova a metterle in parole che si scopre che non lo sono. Quindi, se
non si sottopongono mai le proprie idee a quella prova, non solo non si avranno
mai idee pienamente formate, ma non ce ne si accorgerà mai.

Mettere le idee in parole non è certo una garanzia che siano giuste. Tutt'altro.
Ma, pur non essendo una condizione sufficiente, è una condizione necessaria."

Scrivere un documento non è un gesto di facciata, e chiedere a qualcuno un
documento su qualcosa non è una punizione né un meccanismo di controllo.
Scrivere un documento è un modo per:

* far emergere requisiti e presupposti, e

* dare chiarezza al ragionamento che ne deriva.

Senza questo passaggio, il nostro software ha poche speranze di ottenere nel
lungo periodo i risultati che desideriamo.

Si noti che un documento non deve necessariamente avere la forma di prosa: in
alcuni casi il formato giusto potrebbe essere una proposta di specifica API con
elenchi puntati di vincoli, principi o requisiti. L'obiettivo di un documento è
concretizzare il proprio pensiero e condividerlo con gli altri.

Un'ultima considerazione: qui non tutti devono scrivere documenti. Alcune
persone vogliono semplicemente eseguire, e c'è molto spazio anche per questo; ma
se si vuole solo eseguire, si eseguirà il piano, l'architettura o
l'implementazione descritti nel documento di qualcun altro. Il nostro ambito è
troppo complesso e le nostre ambizioni sono troppo grandi per costruire software
alla bell'e meglio.
