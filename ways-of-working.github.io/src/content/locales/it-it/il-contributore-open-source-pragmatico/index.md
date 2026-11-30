# Il contributore open source pragmatico

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Estratto e modificato per focalizzarsi sull'essenziale.

Indice:

* Passo 0: Parlare con l'ufficio legale
* Passo 1: Farsi un'idea del terreno
* Passo 2: Ottenere il sostegno dei maintainer
* Passo 3: Fare il lavoro
* Passo 4: Fare l'altro lavoro
* Passo 5: Il traguardo
* Passo 6: Chiudere il cerchio

A volte ho la sensazione che i programmatori salariati evitino di correggere o estendere il codice open source per una combinazione dei seguenti motivi:

* Non ritengono che faccia parte del loro lavoro.

* Il loro datore di lavoro non ritiene che faccia parte del loro lavoro e/o non dispone dell'infrastruttura legale e della volontà necessarie.

* In passato sono rimasti frustrati da richieste di patch rifiutate o ignorate.

* Temono l'impegno di tempo richiesto dall'intero processo.

Sono ostacoli comprensibili, che vorrei contribuire ad abbattere. Più in generale, questa guida ha due obiettivi.

Il primo è incoraggiare la crescita della conoscenza condivisa che il software open source rappresenta. Soprattutto se lavora in ambienti su larga scala o se adotta per primo tecnologie nuove e promettenti, ha un'ottima occasione per individuare problemi e aree di miglioramento che possono andare a beneficio di tutti.

Il secondo è offrire un manuale operativo per svolgere con successo questo tipo di lavoro e per chiarire che cosa può aspettarsi e che cosa ci si aspetterà da Lei. Ho contribuito a molti progetti nel corso degli anni, in genere seguendo uno schema: individuare del codice che risolve il 95% del mio problema e restituire alla comunità il 5% di differenza. Ho anche lavorato più a lungo in un'unica comunità open source, OpenStack, dove i contributi pubblici e il coordinamento distribuito sono la norma.


## Passo 0: Parlare con l'ufficio legale

**Prima di qualsiasi altra cosa, ottenga l'approvazione del Suo ufficio legale.** Anche se contribuisce a un progetto che non richiede un Contributor License Agreement (CLA), ha il dovere di assicurarsi di non aggiungere rischi alla Sua azienda o a Lei stesso. Idealmente, questa conversazione si conclude con l'autorizzazione a firmare i CLA esaminati; i CLA aziendali (CCLA), se il progetto li prevede, permettono di concedere le licenze in autonomia ai nuovi membri del Suo team e sono molto più a prova di futuro dei CLA individuali legati a un solo dipendente.

Può essere una battaglia in salita, ma per mia esperienza è soprattutto una questione di tempo. Potrebbe servire un po' di pazienza per guidare tutte le parti interessate attraverso le ragioni di business del contribuire all'open source e gli eventuali rischi. In genere mi appoggio al seguente argomento:

* Attualmente usiamo il sistema open source X, che offre valore al business grazie alle sue funzionalità e alla sua economicità, cioè di solito è gratuito, "as in beer" (come una birra offerta).

* Tuttavia, non è in grado di gestire un nuovo caso d'uso aziendale senza modifiche.

* Lo sforzo di modifica è ridotto rispetto a quello di aggirare il limite.

* Non abbiamo bisogno di esporre codice proprietario e non lo faremo.

* Adattare il codice in privato (fork) introduce un onere di manutenzione a lungo termine e aggiunge rischio. È probabile che in futuro X venga modificato in modo da richiedere un notevole rifacimento dei nostri adattamenti, impedendoci così di eseguire gli aggiornamenti di sicurezza.

* Adattare il codice pubblicamente riduce questo rischio e (soprattutto se X è molto noto nel settore) può persino servire ad attrarre nuovi talenti, aumentando la visibilità dell'azienda.

* Contribuire a X è quindi nel miglior interesse dell'azienda.

**Non ho mai visto questo argomento fallire, se c'è abbastanza motivazione.** Ma sono certo che esistano eccezioni. Una cosa da ricordare è che Lei non sta sostenendo l'esecuzione effettiva del lavoro, né sta stimando l'impegno di tempo o il ritorno sull'investimento; sta argomentando a favore dell'opzione. Dovrebbe comunque essere pronto a fornire esempi concreti del tipo di contributi che potrebbe dare.

## Passo 1: Farsi un'idea del terreno

**Vedo spesso sviluppatori che saltano questo passo e passano direttamente all'invio di una patch.** Ciò può portare frustrazione sia a Lei sia ai maintainer. Verificare rapidamente l'eventuale processo di contribuzione definito e mettersi nei panni dei maintainer di solito previene questi problemi.

**Qual è il processo di contribuzione?** Deve prima firmare un CLA? Le pull request sono gradite nel repository? Riesce a trovare esempi di contributi dall'esterno? Come hanno risposto i maintainer alla richiesta di contribuzione? Può imparare qualcosa da questo?

**Quanto sono attivi i maintainer?** Esaminano le patch ogni giorno o sembrano farlo in modo più sporadico? Nota degli schemi nel modo e nei tempi in cui rispondono alle domande? Esiste un modello di maintainer condiviso o c'è un unico responsabile? Se è condiviso, chi sembra il più attivo di recente?

**Quanto tempo ci vorrà realisticamente?** Qual è la latenza tra l'apertura di una pull request e la sua integrazione? Quanta parte di questo tempo è attesa dell'autore della patch e quanta è attesa del feedback dei maintainer? Quante patch pensa di dover preparare, e devono essere fatte in sequenza? Da questi elementi di solito si ricava una stima approssimativa, ma io uso anche una regola empirica: preveda da due settimane a un mese perché una correzione di bug venga accettata, e da tre mesi a un anno per un lavoro importante su una nuova funzionalità. Molto dipende da quanta attenzione dedica al processo.

## Passo 2: Ottenere il sostegno dei maintainer

**Per le modifiche piccole, di solito può saltare questo passo.** Ma se sta pensando di apportare modifiche significative al codice, investire tempo qui renderà l'intero processo molto più fluido. Il Suo obiettivo è individuare almeno un maintainer che Le faccia da sostenitore per la Sua modifica.

**Incontri i maintainer dove si trovano.** Hanno un canale Slack che usano per coordinare le modifiche e condividere informazioni? Una riunione quindicinale di un gruppo di interesse speciale (SIG)? Una mailing list? Scopra qual è il loro metodo di comunicazione preferito e poi si presenti. Fornisca qualche informazione su chi è, sul perché è interessato a contribuire al progetto e sul problema che sta cercando di risolvere.

**Segua il processo formale di proposta.** Se il progetto usa un sistema di proposte (ad esempio il Kubernetes Enhancement Proposal [KEP]), si informi su come presentare una proposta. Può parlare con i maintainer prima di fare la proposta, oppure avvisarli dopo averla presentata. Ritengo comunque importante un "passaggio di consegne caloroso": contatti di persona i maintainer per far loro sapere che è aperto al confronto e che intende seriamente avviare il percorso di un contributo significativo.

**Concordi l'ambito e lasci una traccia scritta.** Se nelle conversazioni con i maintainer si raggiunge un accordo su quale sarà l'ambito del Suo contributo e, cosa importante, su ciò che può essere considerato fuori ambito, si assicuri di scriverlo da qualche parte in modo pubblico. Questo può essere utile per dare contesto ad altri maintainer che potrebbero rivedere il lavoro in seguito. In genere, queste informazioni dovrebbero trovarsi anche in un documento di proposta, se tale processo esiste, ma è comunque utile avere altre testimonianze.

## Passo 3: Fare il lavoro

**Non abbia paura di fare un fork.** Alcune persone si ritraggono davanti alla parola "fork". Personalmente, quando lavoro a contributi open source, faccio sempre un fork del progetto, preparo lì le patch e uso il fork internamente per un po' di tempo. Si tratta di un compromesso tra velocità di consegna (sfruttare subito la propria patch) e onere di manutenzione (portarsi dietro il fork a ogni aggiornamento); nei miei ambienti di lavoro la prima di solito prevale sul secondo, a seconda della frequenza con cui prevede di integrare le modifiche a monte. Fare il fork internamente permette anche di mettere alla prova le modifiche in un ambiente reale prima di inviare le patch a monte. In questo modo spesso trovo dei bug, o posso correggere ipotesi sbagliate su come qualcosa funzioni nella pratica.

**Lavori a ritroso partendo dal risultato specifico che desidera.** Si adoperi per trovare un meccanismo generico che aiuti a ottenere quel risultato (e magari altri). Per esempio, in questa vecchia patch di webpack, volevo un modo per inserire lo SHA di un commit Git nel nome dei file generati da webpack. Invece di programmare esplicitamente questo caso, ho proposto un modo per consentire ai plugin di fornire supporto a nuovi segnaposto nei modelli di nome file. Questo mi ha permesso di gestire le mie esigenze in un plugin separato e, a quanto pare, è stato utile ad altri nel corso degli anni.

**Aggiunga dei test.** Se ha trovato un bug in del codice, probabilmente significa che non c'era un test abbastanza valido per quel comportamento. Aggiunga un test che fallisca senza la Sua patch e abbia successo con la Sua patch. Se aggiunge nuove funzionalità, si assicuri di avere una buona copertura. In definitiva i maintainer saranno responsabili dei bug nel Suo codice, e il Suo compito è ridurre il più possibile questo onere. A volte capita che non esista un'infrastruttura di test adatta a esprimere i test necessari. In tal caso, si rivolga ai maintainer per chiedere la loro opinione su come procedere; spesso accetteranno una copertura di test inferiore, perché stanno lavorando a una soluzione generica per testare quell'aspetto del codice.

**Mantenga ogni patch come un'unica modifica atomica.** La definizione di "modifica" qui è aperta all'interpretazione. Se lavora a lungo su un progetto open source e sta implementando una grande funzionalità che tocca molte aree del codice, probabilmente dovrebbe suddividere ogni parte dell'implementazione in una singola patch che interessi un sottoinsieme del codice. Funziona meglio se il contesto più ampio del Suo lavoro è noto e tracciato formalmente; non tutti i progetti dispongono di questa infrastruttura. A me piace mantenere le patch circoscritte per ridurre al minimo il carico di contesto per chi le rivede. Per esempio, lavorando a una funzionalità più ampia, ho prima individuato un refactoring (piuttosto grande) che avrebbe reso più semplice implementare la funzionalità. Ho inviato una patch per quella modifica e poi una patch per l'implementazione minima della funzionalità.

**Se la Sua modifica atomica è comunque grande, la suddivida in commit iterativi.** Nella patch dell'ultimo esempio l'ho suddivisa in diversi commit per renderla più facile da rivedere e per mostrare il ragionamento. Avrei potuto suddividere quei commit in pull request separate, ma mi è sembrato che ridurre il carico cognitivo (per chi rivede) fosse più efficace avendo tutto in un'unica pull request a cui fare riferimento e da far evolvere. Se i commit sono strutturati in questo modo, si può sempre suddividere in richieste separate in un secondo momento.

**Riduca al minimo il refactoring.** Potrebbe essere tentato di "ripulire" altre aree del codice non specificamente collegate al Suo. Può essere difficile, ma dovrebbe cercare di non cedere a questi impulsi. Qualsiasi refactoring non necessario, soprattutto se riguarda la leggibilità o lo stile del codice, aumenta il lavoro che il revisore deve svolgere e disturba il messaggio di ciò che sta realmente cercando di ottenere con la Sua patch. Limiti il refactoring a ciò che è strettamente necessario per rendere possibile la Sua modifica. In seguito potrà tornare a fare il refactoring, se vorrà. Le richieste di patch sono anche una buona occasione per chiedere ai maintainer che cosa ne penserebbero di un simile refactoring in futuro, ottenendo così un primo consenso.

**Preservi la retrocompatibilità.** I progetti open source sono ampiamente utilizzati e Lei non può conoscere tutti i modi in cui vengono usati oggi. Probabilmente le è capitato in passato di rimanere scottato da una libreria che ha cambiato il comportamento predefinito o la superficie della propria API senza un aumento di versione maggiore. Le versioni maggiori sono passi importanti per una base di codice open source e, se lega la Sua modifica a una release con modifiche incompatibili, la latenza prima che la Sua modifica diventi disponibile aumenterà drasticamente. Pertanto si adoperi affinché ciò che fa non alteri il comportamento esistente.

## Passo 4: Fare l'altro lavoro

**Scriva una buona documentazione.** Dovrebbe scrivere la documentazione per ogni nuova funzionalità che aggiunge al progetto. A volte è necessario aggiungere un'intera nuova sezione di documentazione! Non credo di dover spiegare i vantaggi della documentazione, né quanto sia frustrante quando manca del tutto. Se per Lei questo compito è particolarmente difficile, immagino che oggi gli LLM siano piuttosto bravi a scrivere documentazione e possano essere un buon strumento per riassumere il funzionamento di una funzionalità in un formato più fruibile. Non l'ho ancora provato di persona e scrivo ancora tutta la documentazione a mano.

**Anche gli esempi sono documentazione.** Di solito la documentazione tecnica del codice open source è del tipo "riferimento tecnico". Tuttavia, è solo un tipo di documentazione. Gli esempi aggiungono un sapore più da "guida pratica", e a volte mostrare è davvero meglio che spiegare. Se aggiunge un'altra funzionalità al codice, dovrebbe fornire alcuni esempi di come usarla.

## Passo 5: Il traguardo

**Contatti in modo proattivo i maintainer.** Se si tratta di una modifica più grande, usi i canali e i contatti che ha stabilito al Passo 2. I maintainer potrebbero voler discutere formalmente la Sua modifica nell'ambito dei propri processi, e avvisarli che la Sua patch è pronta per la revisione può aiutarli a decidere come darle priorità. Per le modifiche più piccole di solito non lo faccio, perché trovo un po' fastidioso sollecitare i maintainer per qualcosa di cui sono già stati sostanzialmente informati dalla richiesta di patch stessa.

**Verifichi con gentilezza a intervalli regolari per aumentare la visibilità.** Se ho difficoltà a ottenere attenzione su una richiesta di patch, di solito aspetto una o due settimane e poi sollecito con cortesia alcuni maintainer chiedendo di dare un'occhiata alla patch, o di dirmi se c'è altro che dovrei fare. Se la prima volta non funziona, lo rifaccio dopo circa un'altra settimana. Se passa un mese o giù di lì, comincio a essere più creativo e cerco di raggiungerli su un altro canale sociale pubblico appropriato. Sia sempre cortese e non sia mai insistente; anche se pensa di aiutare il progetto, sta comunque sottraendo tempo e attenzione ai maintainer.

**Appena ottiene l'attenzione dei maintainer, si metta subito in azione.** Soprattutto per le richieste più grandi, se riceve una prima revisione del Suo codice, cerchi di rispondere al feedback entro un giorno circa. Questo mantiene fresca la conversazione sulla patch per tutti. Il maintainer ha appena dedicato tempo a costruirsi il contesto sul Suo lavoro rivedendo il Suo codice e, per mia esperienza, apprezza un rapido seguito ai commenti. Può essere difficile da conciliare, a seconda dei Suoi impegni lavorativi. Cerco di far presente fin dall'inizio che, quando una patch è nelle fasi finali, dovrei avere a disposizione un po' di tempo di lavoro come margine.

## Passo 6: Chiudere il cerchio

**Se è arrivato fin qui, la Sua patch è stata accettata!** C'è sempre una bella sensazione (di sollievo?) quando vede l'integrazione completarsi con successo. Non sempre succede: ho alcune pull request ferme da anni che raccolgono un rivolo di tristi commenti "+1". Per un contributore pragmatico non è un gran problema, perché di solito indica che il codice evolve poco e quindi mantenere un proprio fork non richiede troppo lavoro.

**Ringrazi i maintainer che hanno rivisto il Suo codice.** Fare il maintainer è spesso un compito ingrato, quindi ritengo che un ringraziamento sincero valga molto. Dalle revisioni del codice con i maintainer open source imparo spesso molto, e le considero un dono. Può semplicemente lasciare un ringraziamento nella conversazione sulla patch, oppure contattarli direttamente, a seconda di ciò che sembra più appropriato in base alle vostre comunicazioni precedenti.

**Riduca il Suo bus factor.** Ha iniziato a lavorare a un insieme più ampio di funzionalità correlate? In tal caso, si assicuri di documentare chiaramente da qualche parte quali sono i passi successivi del lavoro. Possono succedere molte cose. Potrebbe essere assorbito da altri impegni di lavoro che richiedono tutta la Sua attenzione, potrebbe essere licenziato, la Sua azienda potrebbe smettere del tutto di usare il software che ha modificato. Eppure qualcuno potrebbe voler venire più tardi a terminare ciò che Lei ha iniziato. Dovrebbe essere possibile farlo senza il Suo coinvolgimento.

**Riporti le Sue patch all'interno dell'azienda.** Se ha lavorato su un fork privato del codice, si adoperi per riportare le Sue modifiche nel fork. Magari è persino riuscito a rendere possibile smettere del tutto di usare il fork!
