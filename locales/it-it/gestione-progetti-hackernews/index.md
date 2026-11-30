# Pratiche di gestione dei progetti - dai partecipanti di Hacker News

https://news.ycombinator.com/item?id=16377523

Riassunti dei commenti:

* Ho provato waterfall, agile, scrum, "agile", "scrum", kanban, elenchi di cose da fare. Eppure non so indicare un singolo stile di gestione dei progetti come soluzione miracolosa. Tuttavia, ho capito che le seguenti condizioni aumentano la probabilità di successo: piccoli team composti da persone terribilmente in gamba e responsabili, a cui viene dato un obiettivo ben articolato (non una soluzione) e che vengono lasciate in pace, senza distrazioni. Al di fuori di questo, si cade quasi sempre nella trappola del micro-management.

* Agile è ancora la strada giusta e, sebbene molte organizzazioni abbiano iniziato a diventare più agili, sono ancora ben lontane dall'essere agili. A mio avviso, Scrum fa parte del problema ed è il peggiore di tutti i metodi agili. Il suo punto di forza è certamente che è ben definito cosa bisogna implementare per "fare" Scrum, ma, come afferma il manifesto agile, essere agili significa valorizzare "gli individui e le interazioni più dei processi e degli strumenti".

* Non fate affatto "progetti". Tutto è invece un "miglioramento" o un "difetto", suddiviso nel più piccolo blocco rilasciabile. Questi possono avere temi (epic), etichette e dipendenze. Si stabiliscono le priorità in accordo con il business, ma non si pianifica oltre pochi mesi.

* SAFe incorpora direttamente la valutazione e il miglioramento del processo *e* riconosce che il punto di partenza adatto a organizzazioni diverse e compiti diversi è diverso; anche all'interno del suo schema non impone il processo di basso livello del team, pur descrivendo quali combinazioni di processi sono comuni, quindi sembra essere, per quanto possa esserlo un processo di partenza preconfezionato, un'implementazione concreta abbastanza solida dei valori del Manifesto Agile.

* Mi piace l'approccio di WhatsApp. Assumere persone in gamba. Se si trova un bug, lo si analizza e lo si corregge subito, lì per lì. Avere un backlog di 0 bug. Impronta software minima: non mettere nel proprio stack software che non serve. Nessun team QA, nessun waterfall, nessun kanban, nessuno scrum. Tanti rilasci piccoli e semplici.

* Io adotto un approccio simile a Kanban, potenziato da uno strumento che sia più di Trello. Clubhouse è il mio preferito. Inoltre, una tendenza/mentalità che avrebbe dovuto affermarsi (ma non l'ha ancora fatto) è http://asyncmanifesto.org/ . In generale è indispensabile se una qualsiasi percentuale del team di sviluppo lavora da remoto.

* Per un cliente enterprise come una banca, o per un ambiente misto hardware/software, si possono vedere Kanban/Agile per piccoli sotto-team, ma il progetto vero e proprio verrà gestito con Prince2. Prince2 è piuttosto flessibile nel lasciare che le singole attività vengano svolte come si vuole, ma non aspettatevi di poter rimodellare i requisiti al volo senza dover giustificare come ciò influisca sul "business case".

* Ho iniziato a praticare Getting Things Done (GTD) e finora lo trovo ottimo. Consiglio di procurarsi i due libri di David Allen. Servono un fine settimana per leggerli come si deve e qualche altro giorno per cambiare approccio.

* Kanban. Se fatto correttamente, permette al product owner o al manager di riorganizzare dinamicamente le priorità finché non sono in corso, fa emergere dove problemi di risorse o di processo causano un collo di bottiglia e c'è meno cerimonia. ...  Kanban è decisamente molto meglio di Scrum. ... Uno dei passaggi del processo Kanban, prima che il software vada in produzione, è l'UAT. Se il limite WIP dell'UAT supera una soglia definita, è ora di fare una demo e sollecitare le persone che devono dare l'approvazione finale.

* Agile e Scrum (con la A/S maiuscola) sono sfumati in agile e scrum (con la a/s minuscola). Il "Processo Unico, Vero e Santo" si è sfumato in un insieme di processi su cui l'organizzazione itera. Il processo dovrebbe adattarsi al team/organizzazione. Il team/organizzazione non dovrebbe adattarsi al processo. Personalmente mi sono trovato bene con un mix di kanban, con stima in più parti e simulazioni Monte Carlo per prevedere le date di completamento. Finora ha funzionato bene, permettendo di gestire il cambiamento e al contempo di prevedere i tempi di completamento.

*  Date un'occhiata agli OKR per collegare la pianificazione a lungo termine con i risultati a più breve termine: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Per i grandi sforzi ho sempre sposato "definire in waterfall, costruire in agile". Se non si lavora a fondo fin dall'inizio su tutte le possibili strade che gli stakeholder vogliono esplorare in un prodotto finale, elencandole e verificandole completamente prima ancora che sia scritta la prima riga di codice, allora la parte "agile" dovrebbe consistere semplicemente nel cambiare direzione su quali di queste cose siano considerate più critiche per consegnare un prodotto minimo funzionante, in base al punto in cui ci si trova nello sforzo complessivo.

* Per i progetti come servizio (come la consulenza) usate kanban, ma incorporate epic e sprint, dove le epic vengono comunicate al cliente semplicemente come "fasi" e gli sprint sono interni al team di sviluppo. Il vostro Project Manager (PM) dovrebbe anche essere in grado di fare almeno un po' di progettazione delle soluzioni. I migliori progetti a cui ho lavorato erano quelli in cui il PM era anche il Solution Architect (SA). Ogni progetto ha un tech lead (TL). È il braccio destro, la persona di riferimento del PM/SA. Il TL si occupa della progettazione e dell'implementazione della visione dell'SA. Gestisce anche la delega delle attività al team di sviluppo e ne è il punto di escalation. Il TL deve essere in grado di presentarsi davanti al cliente e spiegare il gergo tecnico in modo che il cliente lo capisca. Ho visto quanto sopra funzionare molto bene nella consulenza per progetti con un budget nell'ordine di 2-3 milioni di dollari.

* Le domande importanti sono: avete team distribuiti o team nella stessa sede? La maturità dei membri del team, gli anni di esperienza in IT, il lavoro svolto insieme? Le attuali difficoltà di collaborazione e comunicazione tra i membri del team, tra i team e tra team e management? Se dedicate tempo ad analizzare queste domande, avete buone probabilità di successo.
