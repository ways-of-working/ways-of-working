# D'ongeschriwwe Gesetzer vun der Ingenieursaarbecht bei Stedi

Dësen Dokument hält d'Eckpfeiler vun der Ingenieurskultur vu Stedi fest. Als Resultat vum Respekt vum Kader kann d'Produktentwécklung heiansdo mat engem Kreesch zum Stillstand kommen. D'Aarbecht selwer ka mühsam a frustréierend sinn. De Fortschrëtt kann e puer Mol sou vill Zäit bräichen, wéi et mat anere Methoden géif daueren.

Dësen Impakt ass kuerzfristeg, onwesentlech an um Enn irrelevant. De Kader ass op eis laangfristeg Ambitiounen ausgeriicht; näischt ass méi wichteg, wéi d'Barr an dësen Dimensiounen héich ze halen.

Dat ass den Ënnerscheed tëscht Prinzipien a Preferenzen: Prinzipie si dat, wat Dir maacht, onofhängeg vun de Käschten – alles anescht ass just eng Preferenz.

### Schlësselgrondsätz

* Laangfristeg operationell Plo miniméieren.

* Verschwendung eliminéieren.

### Praktiken

Folgend Praktike stellen d'absolut Mindesterwaardung un all Teams duer:

* Sécherheet ass Job null.

  * Et gëtt näischt Wichtegeres, wéi eis Systemer ze sécheren.

* On-Call prioritéieren.

  * Gréndlech, pragmatesch Alerting an Alarméierung implementéieren.

  * D'Basislinn fir Alerten an Alarmer soll null sinn.

  * Aarbecht prioritéieren, fir d'Ursaache vu Pages ze mildern, iwwer alles anescht ausser Sécherheet.

* Déi ganz Infrastruktur als Code definéieren.

  * Déi ganz Produktiounsinfrastruktur als Code definéieren, vu Build- an Deployment-Pipelines bis zu operationellen Dashboards.

  * Ofhängegkeetsupdates an Deployementer an d'Produktioun automatiséieren.

  * All Ofhängegkeeten a mat all net archivéierte Repositories um neisten Stand halen.

  * Ofhängegkeete kënnen eenzel oder a Gruppen, a Echtzäit oder mat enger gewëssener Verzögerung (aus Sécherheets- oder Beaquemlechkeetsgrënn) aktualiséiert ginn, awer de Prozess muss automatiséiert sinn.

* Service-Metriken, Build-Zäiten an Infrastrukturkäschten ënnersichen.

  * Service-Metriken, Build-Zäiten an Infrastrukturkäschte kontrolléieren (souwuel pro Ufro wéi och d'Gesamtausgaben).

  * D'Zil ass net, dës Metriken duerch onbegrenzten Investissement mat ofhuelendem Ertrag strikt ze miniméieren, mee Mängel an der Konfiguratioun oder Ëmsetzung z'entdecken, déi onnéideg Verschwendung verursaachen.

* Schmerz no vir zéien.

  * Wann d'Zukunft vun engem Service gesécheren ass (dat heescht, wann en GA erreecht oder bal erreecht), technesch Problemer no vir zéien, déi mat der Zäit méi schwéier ginn (z.B. net réckwärtskompatibel Ännerungen; grouss architektonesch Mängel).

### Praktike fir Praktiken

'Best Effort' ass net effikass – wann 'Best Effort' alles wier, wat et brauch, wier schonn alles op der Plaz!

Amplaz Mechanismen fir kontinuéierlech Verbesserung implementéieren – allgemeng: präventiv Kontrollen an/oder detektiv Kontrollen, wou et méiglech ass, mat engem Root-Cause-Analyse-Prozess fir all Ausnam.

## Komponentenauswiel

Am Kampf géint d'Entropie benotze mir folgenden Prioritéitskader fir Komponententypen:

* Gemanagte, 'serverless' Primitiven.

  * Gemanagte, serverless (definéiert als 'nutzungsbaséiert Präisser mat wéineg bis kenger Kapazitéitsplanung') Primitiven benotzen, wou et méiglech ass, och op Käschte vun der Funktionalitéit.

  * Bannent deene gemanagten Service-Optioune de Primitiv mat der héchster Ordnung benotzen, deen zu engem gegebenen Usaz-Fall passt.

* Open-Source-Bibliothéiken an oppen Standarden.

  * Wou kee passende gemanagten Service fonnt ka ginn, Open-Source-Bibliothéiken benotzen an oppen Standarden iwwerhuelen, wou et méiglech ass.

* Eise selwechte Code a Formater.

  * Wann all aner Optiounen ausgeschöpft sinn, selwer bauen.

### Auswielkader fir Komponentequellen

* Fir e kohäsiven Ensembel vu Komponenten optiméieren, amplaz déi beschten Optioune vun der Rass ze wielen, och wann et méi iwwerzeegend oder populär Alternative gëtt.

* Wann een en Ensembel vu Komponente wielt, a kontinuéierlech wuessend Ökosystemer investéieren, déi vun héichdynamesche Organisatioune gebaut ginn, déi philosophesch mat Stedi ausgeriicht sinn. Aktuell Ökosystemer sinn AWS (Infrastruktur) a GitHub (Source Control, Build an Deployment).

* Nei Ökosystemer un enger kloerer Grenz aféieren (z.B. GitHub fir Source Control, Build an Deployment vu Code; AWS fir d'Ausféierung vum Code), amplaz an der Mëtt vun engem System. Zum Beispill géife mir keng Datebank, déi bei PlanetScale gehost ass, an engem soss rein AWS-baséierte Backend benotzen.

## Refactoring

Mir identifizéieren dacks gëeegent Weeër, eppes ze bauen (dat heescht, gëeegent no dem uewe opgelëschte Kader), nodeems mir ugefaange hunn, oder nodeems mir fäerdeg sinn. Zum Beispill fänke mir vläicht domat un, eise selwechte Code ze schreiwen, an erkennen dann méi spéit, dass dat, wat mir geschriwwen hunn, enger Open-Source-Bibliothéik ähnlech ass.

Wann de Refactoring:

* mat der Zäit méi einfach gëtt, waarde mir, bis et méi einfach gëtt.

* mat der Zäit méi schwéier gëtt, maache mir en ouni Verzögerung.

Allgemeng ass de Kader bei engem Refactoring, ze froen: wa mir haut nei ufänken an alles wéssten, wat mir elo wëssen, géife mir et op dës nei Aart a Weis bauen, déi mir iwwerleeën? Wa jo, gëtt et mat der Zäit méi einfach oder méi schwéier? Wann Dir et op déi nei Aart a Weis géift bauen an et mat der Zäit méi schwéier gëtt, maacht et elo.

Dat gesot, grouss laterale Migratiounen (Lift-and-Shift, déi zu engem funktionell gläichwäertege Client-Erlieft féieren) si extrem deier. Mir probéieren, dës ze vermeiden, wann et méiglech ass.


## Kommunikatioun


### Kompromësser diskutéieren

Wéi all Approche fir Software ze bauen bréngt dem Stedi seng Approche vill Kompromësser mat sech – dorënner, awer sécher net limitéiert op:

* Gemanagte Servicer, Open-Source-Bibliothéiken an oppen Standarden hunn dacks steil Léierkurven a schlecht Dokumentatioun; si sinn dacks onflexibel a feelen u Funktionalitéit.

* Gemanagte Servicer si méi schwéier ze testen, méi lues dergéint ze iteréieren a méi schwéier ze diagnostizéieren; si si deier an hunn onberechenbar Roadmaps.

* Infrastruktur als Code ze ënnerhalen ass mühsam a schmerzhaft.

* Automatiséiert Ofhängegkeetsupdates si stéierend a feelerufälleg.

Dës selwecht Kompromësser kommen ëmmer erëm vir; se bei all Wendepunkt opzezielen ass stéierend an demoraliséierend. Amplaz d'Diskussiounen op d'Milderung fokusséieren. Zum Beispill:

* "Well dëse gemanagte Service schwéier ze Unit-testen ass, loosst eis e Plang ausschaffen, wéi mir mat Vertrauen kënne liwweren."

* "Well de Feedback-Loop beim Cloud-Deployment méi lues ass wéi bei der lokaler Entwécklung, sollte mir an Tooling investéieren, fir dat ze beschleunegen."

* "D'Dokumentatioun an dëser AWS-Bibliothéik ass spärlech an aus der Mode, also loosst eis suergen, dass mir fréi a reegelméisseg zréckbäidroen, ier mir de Kontext verléieren."

* "Dësen AWS-Service ënnerstëtzt dës Funktioun net, déi mir spéider wäerte brauchen, also loosst eis e Meeting mam AWS-PM plangen, fir ze gesinn, ob se op hirer Roadmap ass, ier mir se selwer bauen."

### Hindernisser diskutéieren

D'Technologie entwéckelt sech séier. All Features a Funktionalitéit, déi mir haut benotzen, hunn eemol net existéiert; Features a Funktionalitéit, déi haut net existéieren, kéinten haut de Mueren existéieren. Am wichtegsten: Features a Funktionalitéit, vun deenen Dir mengt, dass si haut net existéieren, kéinten schonn existéieren.

Wann Dir op en Hindernis oder eng scheinbar Sakgaass stéisst – zum Beispill, wann et schéngt, dass e gewëssene gemanagte Service oder eng Bibliothéik eppes net kann – ënnerscheet tëscht dem Fall, wou Dir definitiv festgestallt hutt, dass eppes net ënnerstëtzt gëtt, an dem Fall, wou Dir d'Iddien ausgeschöpft hutt, op déi Dir koum sidd, awer net definitiv bewisen hutt, dass et net méiglech ass.

An anere Wierder: 'Feele vu Beweis' ass net 'Beweis vum Feelen.' Falsch Feststellunge vu Onméiglechkeeten si extrem deier fir eis, besonnesch well sech déi falsch Feststellung an enger Ecke vu Stedi op ganz Stedi verbreet.

Eppes ass definitiv, wann Dir e Link op d'Quelldokumentatioun kënnt ginn, déi bestätegt, dass et net méiglech ass.

* Akzeptabel: "Eng Lambda kann net méi wéi 15 Minutte lafen – kuckt Dokumentatioun: Function timeout – 900 seconds (15 minutes)."

* Inakzeptabel: "X-ray ënnerstëtzt keng Cross-Account-Traces [keng Zitatioun]."

Wann Dir eng Rei Saache probéiert hutt, awer et net fäerdeg bruecht hutt, dass et funktionéiert, ass dat net definitiv.

* Akzeptabel: "Ech hunn et net fäerdeg bruecht, dës AWS-Ressource iwwer eng tenant-spezifesch Roll ofzesécheren. Hei ass, wat ech probéiert hunn…"

* Inakzeptabel: "Tenant-spezifeschen IAM-Zougang funktionéiert dofir net."

Wann Dir eng Rei Saache probéiert hutt an et net fäerdeg bruecht hutt, eppes zum Fonctionnéiere ze kréien, poste et iergendwou: "Ech hunn et net fäerdeg bruecht, dat zum Fonctionnéiere ze kréien, an et ginn mer d'Iddien/d'Zäit aus. Hei ass, wat ech probéiert hunn…" De séchersten Wee, d'Glaubwürdegkeet ze verléieren, ass et, falsch an autoritär ze erklären, dass eppes net méiglech ass, ouni d'Aarbecht gemaach ze hunn, fir et ze ënnermaueren.

Op der anerer Säit: wann Dir gesitt, dass eppes als onméiglech erkläert gëtt, ouni déi ënnerstëtzend Dokumentatioun, freet no der Dokumentatioun. Wann Dir gesitt, dass dat geschitt, an net frot, fir d'Aarbecht dofir ze gesinn, hutt Dir eis Barr fir technesch Rigueur erofgesat.

### Schrëftlech Kommunikatioun

Eise Standard "Wichteg Saache opschreiwen" bedeit net "scho gemaach Aktiounen opzeechnen."

Déi wichtegst Funktioun vum Schreiwe ass als Wierkzeug fir ze denken. Doraus follegt, dass Schreiwe bal ëmmer virun der Aktioun misst kommen, besonnesch an der Softwareentwécklung.

De Paul Graham huet dat schéin an engem Essay erkläert, aus deem ech Passagen hei ënnendrënner iwwerholl hunn:

"Iwwer eppes ze schreiwen, och iwwer eppes, wat Dir gutt kennt, weist Iech normalerweis, dass Dir et net sou gutt kannt hutt, wéi Dir geduecht hutt. Iddien a Wierder ze fassen ass e schwéiere Test.

Wann Dir eppes publizéiert, ass d'Konventioun, dass dat, wat Dir geschriwwen hutt, dat war, wat Dir geduecht hutt, ier Dir et geschriwwen hutt. Dat waren Är Iddien, an elo hutt Dir se ausgedréckt. Awer Dir wësst, dass dat net stëmmt.

Et ass net nëmmen, dass Dir Är Iddien a spezifesch Wierder muss fassen, wat d'Schreiwe sou ufuerdernd mécht. Den eigentlechen Test ass, ze liesen, wat Dir geschriwwen hutt. Dir musst esou dinn, wéi wann Dir en neutrale Lieser wär, dee näischt weess vun dem, wat an Ärem Kapp ass, nëmmen dat, wat Dir geschriwwen hutt.

Et gëtt vläicht Leit, deenen hir Gedanken sou perfekt geformt sinn, dass se einfach direkt a Wierder fléissen. Awer ech hunn nach nie een kannt, deen dat konnt, a wann ech een géif begéinen, deen seet, dass hien dat kann, géif et mir wéi e Beweis vu senge Grenzen anstatt vu senge Fäegkeeten virkommen. Tatsächlech ass dat en Trope an de Filmer: de Kärel, dee behaapt, e Plang ze hunn, fir eppes Schwieregt ze maachen, an dee wann een nofrot, sech un de Kapp tippt a seet "Et ass alles hei uewen." Jiddereen, deen de Film kuckt, weess, wat dat heescht. Am beschte Fall ass de Plang vague an onvollstänneg. Ganz wahrscheinlech gëtt et e ondeckte Feeler, deen en komplett ongëlteg mécht.

A präzis definéierte Beräicher ass et méiglech, komplett Iddien am Kapp ze formen. D'Leit kënne Schach am Kapp spillen, zum Beispill. A Mathematiker kënnen e gewëssen Deel Mathematik am Kapp maachen, och wann si sech bei engem Beweis iwwer eng gewëssen Längt net sécher fillen, bis si en opschreiwen. Awer dat schéngt nëmmen bei Iddien méiglech ze sinn, déi een an enger formaler Sprooch ausdrécke kann.

De Grond, firwat ech sou laang domat verbruecht hunn, dëse raschtvoll offensichtleche Punkt ze etabléieren, ass, dass en zu engem aneren féiert, deen vill Leit schockéierend fannen. Wann d'Opschreiwe vun Äre Iddien se ëmmer méi präzis a méi komplett mécht, dann huet keen, dee net iwwer en Thema geschriwwen huet, voll geformt Iddien doriwwer. An een, dee ni schreift, huet keng voll geformt Iddien iwwer näischt Netrivialt.

Et fillt sech fir si esou un, wéi wann si se hätten, besonnesch wa si net d'Gewunnecht hunn, hiert eegent Denken kritesch ze ënnersichen. Iddien kënne sech komplett unfillen. Et ass nëmmen, wann Dir probéiert, se a Wierder ze fassen, dass Dir entdeckt, dass si et net sinn. Wann Dir Är Iddien also ni deem Test ënnerzitt, hutt Dir net nëmmen ni voll geformt Iddien, mee realiséiert et och ni.

Iddien a Wierder ze fassen ass sécherlech keng Garantie, dass si richteg sinn. Wäit dervun ewech. Awer och wann et keng hinreichend Bedingung ass, ass et eng néideg."

En Dokument ze schreiwen ass keng oberflächlech Geste, an een ze froen, en Dokument iwwer eppes ze schreiwen, ass keng Strof oder e Kontrollmechanismus. En Dokument ze schreiwen ass e Wee:

* Ufuerderungen a Viraussetzungen z'entdecken, an

* Kloerheet vun der Begrënnung ze schafen, déi aus dësen Ufuerderungen a Viraussetzungen kënnt.

Ouni dëse Schrëtt huet eis Software wéineg Hoffnung, déi Resultater ze liwweren, déi mir laangfristeg wëllen.

Notéiert, dass en Dokument net onbedingt d'Form vu Prosa muss hunn – a verschiddene Fäll kéint dat richtegt Format fir en Dokument eng proposéiert API-Spezifikatioun mat Opzielungslëschte vu Contrainten, Prinzipien oder Ufuerderungen sinn. D'Zil vun engem Dokument ass et, Äert Denken ze konkretiséieren an et mat anere ze deelen.

Als lescht Iwwerleeung: net jiddereen muss hei Dokumenter schreiwen. E puer Leit wëllen einfach ausféieren, an et gëtt och dofir vill Plaz – awer wann Dir just wëllt ausféieren, féiert Dir de Plang, d'Architektur oder d'Ëmsetzung aus, déi am Dokument vun engem aneren beschriwwe gëtt. Eis Domän ass ze komplex, an eis Ambitioune sinn ze grouss, fir Software wëll a bluebeg ze bauen.
