# Legile nescrise ale ingineriei la Stedi

Acest document prezintă pietrele de temelie ale culturii de inginerie de la
Stedi. Ca urmare a respectării cadrului, dezvoltarea produsului se poate opri
uneori brusc. Munca în sine poate fi plictisitoare și frustrantă. Progresul
poate dura de multe ori mai mult decât ar dura cu alte metode.

Acest impact este pe termen scurt, neglijabil și, în cele din urmă, irelevant.
Cadrul se aliniază cu ambițiile noastre pe termen lung; nimic nu este mai
important decât menținerea unui standard ridicat în aceste dimensiuni.

Aceasta este diferența dintre principii și preferințe: principiile sunt ceea ce
faci indiferent de cost – orice altceva este doar o preferință.

### Principii-cheie

* Reducem la minimum munca operațională repetitivă pe termen lung.

* Eliminăm risipa.

### Practici

Următoarele practici reprezintă așteptarea minimă de la toate echipele:

* Securitatea este prioritatea zero.

  * Nimic nu este mai important decât securizarea sistemelor noastre.

* Acordăm prioritate serviciului de permanență (on-call).

  * Implementăm alerte și alarme complete și pragmatice.

  * Nivelul de referință pentru alerte și alarme este de așteptat să fie zero.

  * Prioritizăm munca de reducere a cauzelor care declanșează notificări,
    înaintea oricărei alte activități, cu excepția securității.

* Definim toată infrastructura ca și cod.

  * Definim toată infrastructura de producție ca și cod, de la fluxurile de
    build și de implementare până la tablourile de bord operaționale.

  * Automatizăm actualizarea dependențelor și implementările în producție.

  * Menținem toate dependențele actualizate în toate depozitele nearhivate.

  * Dependențele pot fi actualizate individual sau în loturi, în timp real sau
    cu o anumită întârziere (din motive de securitate sau de comoditate), dar
    procesul trebuie să fie automatizat.

* Analizăm metricile serviciilor, timpii de build și costurile de infrastructură.

  * Revizuim metricile serviciilor, timpii de build și costurile de
    infrastructură (atât per cerere, cât și cheltuielile totale).

  * Scopul nu este să reducem strict aceste metrici printr-o investiție nelimitată
    cu randament descrescător, ci să scoatem la iveală defectele de configurare
    sau de implementare care provoacă risipă inutilă.

* Aducem durerea mai aproape.

  * Când viitorul unui serviciu este asigurat (adică atunci când atinge sau va
    atinge în curând GA), aducem în prezent problemele tehnice care devin mai
    dificile în timp (de exemplu, modificări incompatibile cu versiunile
    anterioare; deficiențe majore de arhitectură).

### Practici pentru practici

„Cel mai bun efort” nu este eficient – dacă „cel mai bun efort” ar fi de
ajuns, totul ar fi deja la locul lui!

În schimb, implementăm mecanisme de îmbunătățire continuă – în general:
controale preventive și/sau controale de detectare oriunde este posibil, cu un
proces de analiză a cauzei principale pentru orice excepție.

## Alegerea componentelor

În lupta împotriva entropiei, folosim următorul cadru de prioritizare pentru
tipurile de componente:

* Primitive gestionate, „serverless”.

  * Folosim primitive gestionate, serverless (definite ca „prețuri bazate pe
    utilizare, cu puțină sau deloc planificare a capacității”) oricând este
    posibil, chiar și în detrimentul funcționalității.

  * Dintre opțiunile de servicii gestionate, folosim primitiva de cel mai înalt
    nivel care se potrivește unui caz de utilizare dat.

* Biblioteci open source și standarde deschise.

  * Acolo unde nu se găsește un serviciu gestionat potrivit, folosim biblioteci
    open source și adoptăm standarde deschise oricând este posibil.

* Propriul nostru cod și propriile noastre formate.

  * Când toate celelalte opțiuni au fost epuizate, construim noi înșine.

### Cadrul de selecție pentru sursele componentelor

* Optimizăm pentru un set coerent de componente, în loc să alegem cele mai bune
  opțiuni din fiecare categorie, chiar și atunci când există alternative mai
  convingătoare sau mai populare.

* Când alegem un set de componente, investim în ecosisteme cu efect cumulativ
  continuu, construite de organizații cu viteză mare, aliniate filosofic cu
  Stedi. Ecosistemele actuale includ AWS (infrastructură) și GitHub (controlul
  versiunilor, build și implementare).

* Introducem ecosisteme noi la o limită clară (de exemplu, GitHub pentru
  controlul versiunilor, build și implementarea codului; AWS pentru rularea
  codului), nu în mijlocul unui sistem. De exemplu, nu am folosi o bază de date
  găzduită la PlanetScale într-un backend altfel exclusiv AWS.

## Refactorizări

Deseori identificăm modalități mai potrivite de a construi ceva (adică mai
potrivite conform cadrului descris mai sus) după ce am început sau după ce am
terminat. De exemplu, am putea începe prin a ne scrie propriul cod, pentru ca
mai târziu să realizăm că ceea ce am scris seamănă cu o bibliotecă open source.

Când refactorizarea:

* va deveni mai ușoară în timp, o amânăm până devine mai ușoară.

* va deveni mai dificilă în timp, o facem fără întârziere.

În general, cadrul pentru a lua în considerare o refactorizare este să ne
întrebăm: dacă am începe din nou astăzi, știind tot ce știm acum, am construi în
noul mod pe care îl avem în vedere? Dacă da, va deveni mai ușoară sau mai
dificilă în timp? Dacă ai construi în noul mod și va deveni mai dificilă în
timp, fă-o acum.

Acestea fiind spuse, migrările laterale pe scară largă (mutări de tip
lift-and-shift care duc la o experiență echivalentă din punct de vedere
funcțional pentru client) sunt extrem de costisitoare. Încercăm să le evităm
când este posibil.


## Comunicare


### Discutarea compromisurilor

Ca toate abordările de construire a software-ului, abordarea Stedi vine cu multe
compromisuri – inclusiv, dar fără a se limita la:

* Serviciile gestionate, bibliotecile open source și standardele deschise au
  adesea curbe de învățare abrupte și documentație slabă; sunt adesea rigide și
  le lipsesc funcționalități.

* Serviciile gestionate sunt mai greu de testat, mai lente la iterare și mai
  greu de diagnosticat; sunt costisitoare și au foi de parcurs imprevizibile.

* Întreținerea infrastructurii ca și cod este plictisitoare și dureroasă.

* Actualizările automate ale dependențelor distrag atenția și sunt predispuse la
  erori.

Aceleași compromisuri vor reapărea mereu; enumerarea lor la fiecare răscruce
distrage atenția și descurajează. În schimb, concentrați discuțiile pe
atenuare. De exemplu:

* „Având în vedere că acest serviciu gestionat va fi greu de testat unitar,
  hai să elaborăm un plan prin care să livrăm cu încredere.”

* „Deoarece bucla de feedback a implementării în cloud este mai lentă decât
  dezvoltarea locală, ar trebui să investim în unelte care o accelerează.”

* „Documentația acestei biblioteci AWS este rară și depășită, așa că hai să ne
  asigurăm că contribuim înapoi devreme și des, înainte să pierdem contextul.”

* „Acest serviciu AWS nu suportă o funcționalitate de care vom avea nevoie mai
  târziu, așa că hai să programăm o întâlnire cu PM-ul AWS pentru a vedea dacă
  se află pe foaia lor de parcurs, înainte să o construim noi înșine.”

### Discutarea obstacolelor

Tehnologia evoluează rapid. Toate funcționalitățile pe care le folosim astăzi nu
au existat la un moment dat; funcționalitățile care nu există astăzi pot exista
mâine. Cel mai important, funcționalitățile despre care crezi că nu există
astăzi ar putea exista deja.

Când întâmpini un obstacol sau un drum aparent închis – de exemplu, când pare că
un anumit serviciu gestionat sau o anumită bibliotecă nu poate face ceva – fă
distincția între situația în care ai stabilit definitiv că ceva nu este
suportat și situația în care ai epuizat ideile pe care le-ai avut, dar nu ai
dovedit definitiv că nu este posibil.

Cu alte cuvinte: „absența dovezilor” nu este „dovada absenței”. Concluziile
false de imposibilitate ne costă extrem de mult, mai ales pentru că o concluzie
falsă dintr-un colț al Stedi se răspândește în toată Stedi.

Ceva este definitiv atunci când poți oferi un link către documentația sursă care
confirmă că nu este posibil.

* Acceptabil: „O funcție Lambda nu poate rula mai mult de 15 minute – vezi
  documentația: Function timeout – 900 seconds (15 minutes).”

* Inacceptabil: „X-ray nu suportă trasări între conturi [fără citare].”

Când ai încercat mai multe lucruri, dar nu ai reușit să faci ceva să
funcționeze, acest lucru nu este definitiv.

* Acceptabil: „Nu am reușit să blochez accesul la această resursă AWS printr-un
  rol limitat la tenant. Iată ce am încercat…”

* Inacceptabil: „Accesul IAM limitat la tenant nu va funcționa pentru asta.”

Dacă ai încercat mai multe lucruri și nu ai reușit să faci ceva să funcționeze,
postează undeva: „Nu am reușit să fac asta să funcționeze și îmi rămân fără
idei/timp. Iată ce am încercat…” Cel mai rapid mod de a-ți pierde credibilitatea
este să declari fals și categoric că ceva nu este posibil, fără să fi făcut
munca necesară pentru a susține afirmația.

Pe de altă parte, dacă vezi că ceva este declarat imposibil fără documentația
care să o susțină, cere documentația. Dacă observi acest lucru și nu ceri
dovezile, ai coborât standardul nostru de rigoare tehnică.

### Comunicarea în scris

Standardul nostru „Scrie lucrurile importante” nu înseamnă „consemnează acțiunile
deja întreprinse”.

Cea mai importantă funcție a scrisului este aceea de instrument de gândire. De
aici rezultă că scrisul ar trebui aproape întotdeauna să preceadă acțiunea, mai
ales în dezvoltarea de software.

Paul Graham a explicat acest lucru excelent într-un eseu din care am preluat
pasajele de mai jos:

„Când scrii despre ceva, chiar și despre ceva ce cunoști bine, de obicei îți dai
seama că nu îl cunoșteai atât de bine pe cât credeai. Punerea ideilor în
cuvinte este un test sever.

După ce publici ceva, convenția este că ceea ce ai scris este ceea ce gândeai
înainte să scrii. Acestea erau ideile tale, iar acum le-ai exprimat. Dar știi că
nu este adevărat.

Nu doar faptul că trebuie să-ți exprimi ideile în cuvinte precise face scrisul
atât de exigent. Adevăratul test este citirea a ceea ce ai scris. Trebuie să te
prefaci că ești un cititor neutru, care nu știe nimic din ceea ce ai în minte,
ci doar ceea ce ai scris.

Poate că există oameni ale căror gânduri sunt atât de bine formate încât se
transformă direct în cuvinte. Dar nu am cunoscut pe nimeni capabil de așa ceva
și, dacă aș întâlni pe cineva care spune că poate, mi s-ar părea o dovadă a
limitelor sale, nu a abilității. Într-adevăr, acesta este un clișeu în filme:
tipul care pretinde că are un plan pentru a face ceva dificil și care, când este
întrebat mai departe, se bate cu degetul în frunte și spune „Totul e aici”.
Toți cei care se uită la film știu ce înseamnă asta. În cel mai bun caz, planul
este vag și incomplet. Foarte probabil există vreun defect nedescoperit care îl
invalidează complet.

În domenii definite cu precizie este posibil să formezi idei complete în minte.
Oamenii pot juca șah în minte, de exemplu. Iar matematicienii pot face ceva
matematică în minte, deși nu par siguri de o demonstrație de o anumită
lungime până nu o scriu. Dar acest lucru pare posibil doar cu idei care pot fi
exprimate într-un limbaj formal.

Motivul pentru care am petrecut atât de mult timp stabilind acest punct destul
de evident este că el duce la altul pe care mulți oameni îl vor găsi șocant.
Dacă notarea ideilor le face întotdeauna mai precise și mai complete, atunci
nimeni care nu a scris despre un subiect nu are idei pe deplin formate despre
el. Iar cineva care nu scrie niciodată nu are idei pe deplin formate despre
nimic netrivial.

Lor li se pare că au, mai ales dacă nu au obiceiul de a-și examina critic
propriul gând. Ideile pot părea complete. Abia când încerci să le pui în
cuvinte descoperi că nu sunt. Așadar, dacă nu-ți supui niciodată ideile acestui
test, nu doar că nu vei avea niciodată idei pe deplin formate, dar nici nu vei
realiza asta.

Punerea ideilor în cuvinte nu este cu siguranță o garanție că vor fi corecte.
Departe de asta. Dar, deși nu este o condiție suficientă, este una
necesară.”

Scrierea unui document nu este un gest formal, iar cererea unui document despre
ceva nu este o pedeapsă sau un mecanism de control. Scrierea unui document este
o modalitate de a:

* scoate la iveală cerințele și presupunerile și

* aduce claritate în raționamentul care decurge din acele cerințe și presupuneri.

Fără acest pas, software-ul nostru are puține șanse să livreze rezultatele pe
care le dorim pe termen lung.

Rețineți că un document nu trebuie neapărat să ia forma unui text în proză – în
unele cazuri, formatul potrivit pentru un document ar putea fi o specificație
API propusă, cu liste de constrângeri, principii sau cerințe. Scopul unui
document este să dea formă concretă gândirii tale și să o împărtășească cu
ceilalți.

Ca ultimă observație, nu toată lumea trebuie să scrie documente aici. Unii oameni
vor doar să execute și există loc și pentru asta – dar dacă vrei doar să
execuți, vei executa planul, arhitectura sau implementarea descrisă în
documentul altcuiva. Domeniul nostru este prea complex, iar ambițiile noastre
sunt prea mari pentru a construi software la întâmplare.
