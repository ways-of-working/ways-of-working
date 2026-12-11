# Contributorul pragmatic open source

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Fragmente selectate și editate pentru a păstra accentul.

Cuprins:

* Pasul 0: Vorbiți cu departamentul juridic
* Pasul 1: Faceți-vă o idee despre situație
* Pasul 2: Obțineți sprijinul mentenanților
* Pasul 3: Faceți munca
* Pasul 4: Faceți cealaltă muncă
* Pasul 5: Linia de sosire
* Pasul 6: Încheiați lucrurile

Uneori am impresia că programatorii angajați evită să corecteze sau să extindă cod open source din cauza unei combinații a următoarelor motive:

* Nu cred că face parte din munca lor.

* Angajatorul lor nu consideră că face parte din munca lor și/sau nu are infrastructura juridică și voința necesare.

* Au fost frustrați în trecut de cereri de patch respinse sau ignorate.

* Se tem de angajamentul de timp pentru întregul proces.

Acestea sunt bariere de înțeles, pe care aș vrea să le dărâm. Mai general, ghidul acesta are două scopuri.

În primul rând, sper să încurajez cultivarea cunoașterii comune pe care o reprezintă software-ul open source. Mai ales dacă lucrați în medii la scară mare sau sunteți printre primii care adoptă tehnologii noi și promițătoare, aveți o ocazie excelentă de a observa probleme și zone de îmbunătățire de care să beneficieze toată lumea.

În al doilea rând, îmi propun să ofer un manual pentru a face cu succes acest tip de muncă și să stabilesc așteptări cu privire la ce vă puteți aștepta și ce se va aștepta de la dumneavoastră. Am contribuit la multe proiecte de-a lungul anilor, de obicei după un tipar: identificam un cod care rezolva 95% din problema mea și trimiteam înapoi cei 5% de diferență. Am lucrat mai amplu și într-o singură comunitate open source, OpenStack, unde contribuțiile publice și coordonarea distribuită sunt regula.


## Pasul 0: Vorbiți cu departamentul juridic

**Înainte de orice altceva, obțineți aprobarea departamentului juridic.** Chiar dacă contribuiți la un proiect care nu are un Contributor License Agreement (CLA), aveți datoria de a vă asigura că nu adăugați risc pentru compania dumneavoastră sau pentru dumneavoastră înșivă. În mod ideal, această conversație se încheie cu aprobarea de a semna orice CLA analizat; CLA-urile de companie (CCLA), dacă sunt acceptate de proiect, pot permite acordarea autonomă a licențelor către noii membri ai echipei și sunt mult mai rezistente în timp decât CLA-urile individuale legate de un singur angajat.

Poate fi o luptă dificilă, dar din experiența mea este mai ales o luptă cu timpul. S-ar putea să aveți nevoie de răbdare pentru a parcurge cu toate părțile interesate argumentele de business pentru a contribui înapoi la open source, precum și orice riscuri posibile. De obicei mă bazez pe următorul argument:

* Folosim în prezent sistemul open source X, iar acesta oferă valoare de business prin capabilități și eficiență a costurilor, adică de obicei este gratuit — „as in beer”.

* Totuși, nu poate gestiona un nou caz de utilizare de business fără modificări.

* Efortul de modificare este mic în comparație cu ocolirea limitării.

* Nu trebuie și nu vom expune cod proprietar.

* Adaptarea privată a codului (fork) aduce o povară de mentenanță pe termen lung și adaugă risc. Este probabil ca X să fie modificat în viitor într-un mod care va necesita refacerea semnificativă a adaptărilor noastre și, astfel, ne va bloca efectuarea actualizărilor de securitate.

* Adaptarea publică a codului reduce acest risc și (mai ales dacă X este bine cunoscut în industrie) poate chiar atrage talente noi, prin creșterea vizibilității companiei.

* Contribuția la X este, așadar, în interesul companiei.

**Nu am văzut niciodată acest argument eșuând, având suficientă motivație.** Dar sunt sigur că există excepții. Un lucru de reținut este că nu argumentați pentru a face efectiv munca sau pentru a estima angajamentul de timp ori rentabilitatea investiției; susțineți cazul pentru această opțiune. Totuși, ar trebui să fiți pregătit să oferiți exemple concrete de tipul de contribuții pe care le-ați putea face.

## Pasul 1: Faceți-vă o idee despre situație

**Văd adesea dezvoltatori care sar peste acest pas și trimit direct un patch.** Acest lucru poate duce la frustrare atât pentru dumneavoastră, cât și pentru mentenanți. O verificare rapidă a oricărui proces de contribuție definit și punerea în locul mentenanților previn adesea aceste probleme.

**Care este procesul de contribuție?** Trebuie să semnați mai întâi un CLA? Sunt binevenite pull request-urile în repo? Puteți găsi exemple de contribuții din exterior? Cum au răspuns mentenanții la cererea de contribuție? Puteți învăța ceva din asta?

**Cât de activi sunt mentenanții?** Revizuiesc patch-uri zilnic sau pare mai sporadic? Observați vreun tipar în felul și momentul în care răspund la întrebări? Există un model de mentenanță partajată sau un singur proprietar? Dacă este partajat, cine pare cel mai activ recent?

**Cât va dura realist?** Care este latența dintre momentul deschiderii unui pull request și cel al îmbinării (merge) lui? Cât din aceasta înseamnă așteptarea autorului patch-ului, față de feedbackul mentenanților? Câte patch-uri credeți că va trebui să faceți și trebuie făcute în serie? Din toate acestea puteți obține de obicei o estimare aproximativă, dar am și o regulă empirică: așteptați-vă la două săptămâni până la o lună pentru ca o corecție de bug să fie acceptată și la trei luni până la un an pentru o funcționalitate majoră. O mare parte depinde de cât din atenția dumneavoastră acordați procesului.

## Pasul 2: Obțineți sprijinul mentenanților

**Pentru modificări mici, de obicei puteți sări peste acest pas.** Dar dacă vă gândiți să faceți modificări semnificative în codul sursă, timpul investit aici va face întregul proces mult mai fluid. Obiectivul dumneavoastră este să identificați cel puțin un mentenant care să susțină modificarea.

**Întâlniți-i pe mentenanți acolo unde sunt.** Au un canal Slack pe care îl folosesc pentru a coordona modificările și a împărtăși informații? O ședință bilunară a grupului de interes special (SIG)? O listă de corespondență? Aflați metoda lor preferată de comunicare și apoi prezentați-vă. Spuneți câteva lucruri despre cine sunteți, de ce vă interesează să contribuiți la proiect și ce problemă încercați să rezolvați.

**Urmați procesul formal de propunere.** Dacă proiectul folosește un sistem de propuneri (de exemplu, Kubernetes Enhancement Proposal [KEP]), aflați cum se depune o propunere. Puteți fie să discutați cu mentenanții înainte de a face o propunere, fie să-i înștiințați după ce ați depus-o. Cred totuși că un „transfer cald” este important aici: să luați legătura personal cu mentenanții, ca să le arătați că sunteți deschis la discuții și că sunteți serios în privința începerii procesului unei contribuții semnificative.

**Convenți asupra domeniului și păstrați o urmă scrisă.** Dacă în discuțiile cu mentenanții ajungeți la un acord asupra domeniului contribuției dumneavoastră și, important, asupra a ceea ce poate fi considerat în afara domeniului, asigurați-vă că notați acest lucru undeva public. Poate fi util pentru a oferi context altor mentenanți care ar putea revizui munca mai târziu. În general, aceste informații ar trebui să fie și într-un document de propunere, dacă există un astfel de proces, dar este totuși util să existe și alte înregistrări.

## Pasul 3: Faceți munca

**Nu vă temeți să faceți fork.** Unii oameni se feresc de cuvântul „fork”. Personal, când lucrez la contribuții open source, fac întotdeauna fork proiectului, fac patch-urile acolo și folosesc intern fork-ul o vreme. Faceți un compromis între viteza de livrare (valorificarea imediată a patch-ului) și povara mentenanței (păstrarea fork-ului la zi prin actualizări); în locurile mele de muncă prima de obicei învinge, în funcție de cât de des vă așteptați să preluați modificări din upstream. Fork-ul intern vă permite și să testați modificările într-un mediu real înainte de a trimite patch-urile în upstream. Adesea găsesc bug-uri astfel sau pot corecta presupuneri greșite despre cum funcționează ceva în practică.

**Lucrați invers, pornind de la rezultatul specific dorit.** Încercați să găsiți un mecanism generic care ajută la obținerea acelui rezultat (și poate a altora). De exemplu, în acest vechi patch pentru webpack, ceea ce îmi doream era o modalitate de a pune un SHA de commit Git în numele fișierelor construite de webpack. În loc să codez explicit acest caz, am propus o modalitate prin care pluginurile să poată oferi suport pentru noi substituenți de tipare de nume de fișier. Astfel mi-am rezolvat nevoia într-un plugin separat, iar propunerea pare să fi fost utilă și altora de-a lungul anilor.

**Adăugați teste.** Dacă ați găsit un bug într-un cod, probabil că nu exista un test suficient de bun pentru acel comportament. Adăugați un test care eșuează fără patch-ul dumneavoastră și reușește cu el. Dacă adăugați funcționalitate nouă, asigurați-vă că aveți o acoperire bună. Mentenanții vor răspunde în cele din urmă pentru bug-urile din codul dumneavoastră, iar treaba dumneavoastră este să reduceți această povară cât mai mult posibil. Uneori nu există infrastructura de testare potrivită pentru a exprima testele de care aveți nevoie. În acest caz, contactați mentenanții pentru a le cere părerea despre cum să procedați; adesea vor accepta o acoperire mai mică cu teste, fiindcă lucrează la o soluție generică pentru testarea acelui aspect al codului.

**Păstrați fiecare patch la o singură modificare atomică.** Definiția „modificării” este aici deschisă interpretării. Dacă lucrați extensiv într-un proiect open source și implementați o funcționalitate mare care atinge multe zone ale codului, probabil ar trebui să împărțiți fiecare parte a implementării într-un patch separat, care vizează un subset al codului. Funcționează cel mai bine dacă contextul mai larg al muncii dumneavoastră este cunoscut și urmărit formal; nu toate proiectele au această infrastructură. Îmi place să țin patch-urile restrânse, pentru a reduce efortul de context al recenzentului. De exemplu, când lucram la o funcționalitate mai mare, am identificat mai întâi un refactor (destul de mare) care ar fi ușurat implementarea funcționalității. Am trimis un patch pentru acea modificare, apoi un patch pentru implementarea minimă a funcționalității.

**Dacă modificarea atomică este totuși mare, împărțiți-o în commit-uri iterative.** În patch-ul exemplu de mai sus, l-am împărțit în mai multe commit-uri pentru a fi mai ușor de revizuit și pentru a se vedea raționamentul. Aș fi putut împărți acele commit-uri în pull request-uri separate, dar mi s-a părut că reduce efortul cognitiv (al recenzenților) când totul era într-un singur pull request, la care se putea face referire și care putea fi iterat. Le puteți împărți oricând ulterior în cereri separate, dacă commit-urile sunt structurate astfel.

**Păstrați refactorizarea la minimum.** Puteți fi tentat să „curățați” alte zone ale codului care nu au legătură specifică cu codul dumneavoastră. Poate fi dificil, dar ar trebui să încercați să nu cedați acestor impulsuri. Orice refactorizare inutilă, mai ales cea privind lizibilitatea sau stilul codului, mărește munca recenzentului și strică mesajul a ceea ce încercați de fapt să obțineți cu patch-ul. Reduceți refactorizarea doar la ceea ce este necesar pentru a face posibilă modificarea. Ulterior, puteți reveni și face refactorizarea dacă doriți. Cererile de patch sunt, de asemenea, o bună ocazie de a-i întreba pe mentenanți ce părere ar avea despre o astfel de refactorizare în viitor, obținând astfel un sprijin timpuriu.

**Păstrați compatibilitatea retroactivă.** Proiectele open source sunt folosite pe scară largă și nu puteți cunoaște toate modurile în care sunt folosite astăzi. Probabil v-ați „ars” cândva din cauza unei biblioteci care a schimbat comportamentul implicit sau suprafața API-ului fără o creștere de versiune majoră. Versiunile majore sunt pași mari pentru un cod open source, iar dacă legați modificarea de o lansare cu modificări incompatibile, veți crește drastic latența până la disponibilitatea modificării. Prin urmare, asigurați-vă că ceea ce faceți nu strică comportamentul existent.

## Pasul 4: Faceți cealaltă muncă

**Scrieți documentație bună.** Ar trebui să scrieți documentație pentru orice capabilități noi pe care le adăugați proiectului. Uneori trebuie să adăugați o secțiune de documentație complet nouă! Cred că nu este nevoie să argumentez beneficiile documentației și cât de frustrant poate fi când documentația lipsește cu desăvârșire. Dacă această sarcină vi se pare deosebit de dificilă, bănuiesc că LLM-urile sunt destul de bune în ziua de azi la scrierea documentației și ar putea fi un instrument util pentru a rezuma cum funcționează o funcționalitate într-un format mai ușor de consumat. Nu am încercat încă personal și încă scriu toată documentația de mână.

**Exemplele sunt și ele documentație.** De obicei, documentația tehnică pentru codul open source este de tipul „referință tehnică”. Însă acesta este doar un tip de documentație. Exemplele adaugă un caracter mai mult de tip „cum se face”, iar uneori a arăta chiar este mai bine decât a spune. Dacă adăugați o funcționalitate nouă în cod, ar trebui să oferiți câteva exemple despre cum se folosește.

## Pasul 5: Linia de sosire

**Contactați proactiv mentenanții.** Folosiți acele canale și conexiuni pe care le-ați stabilit la Pasul 2, dacă este o modificare mai mare. Mentenanții ar putea dori să discute formal modificarea dumneavoastră ca parte din propriile procese, iar o înștiințare că patch-ul este gata de revizuire îi poate ajuta să decidă cum îl prioritizează. Pentru modificări mai mici, de obicei nu fac asta, pentru că mi se pare puțin supărător să-i pisez pe mentenanți pentru ceva despre care au fost deja anunțați, în esență, prin cererea de patch în sine.

**Verificați periodic, politicos, pentru a crește vizibilitatea.** Dacă am probleme să atrag privirile asupra unei cereri de patch, de obicei aștept o săptămână sau două și apoi îi contactez frumos pe câțiva mentenanți, rugându-i să arunce o privire asupra patch-ului sau să-mi spună dacă mai trebuie să fac ceva. Dacă nu merge din prima, o fac din nou peste încă o săptămână sau cam așa. Dacă trece cam o lună, încep să fiu mai creativ și văd dacă îi pot contacta pe un alt canal social public potrivit. Fiți întotdeauna politicos și, cu siguranță, niciodată insistent; chiar dacă credeți că ajutați proiectul, luați și timpul și atenția mentenanților.

**De îndată ce obțineți atenția mentenanților, treceți imediat la acțiune.** Mai ales pentru cereri mai mari, dacă primiți o primă revizuire a codului, încercați să răspundeți la feedback în aproximativ o zi. Astfel conversația despre patch rămâne proaspătă pentru toată lumea. Mentenantul tocmai a petrecut timp construindu-și contextul despre munca dumneavoastră prin revizuirea codului, iar din experiența mea apreciază continuarea rapidă pe baza comentariilor. Poate fi greu de echilibrat, în funcție de propriile angajamente de serviciu. Încerc să stabilesc așteptarea că, atunci când un patch este în etapele finale, ar trebui să am ceva timp de lucru rezervat ca tampon.

## Pasul 6: Încheiați lucrurile

**Dacă ați ajuns aici, patch-ul dumneavoastră a fost acceptat!** Există întotdeauna un sentiment minunat (de ușurare?) când vedeți că îmbinarea (merge) s-a încheiat cu succes. Nu se întâmplă mereu — am câteva pull request-uri care stau de ani de zile, adunând un firicel de triste comentarii „+1”. Ca contributor pragmatic, nu este o problemă atât de mare, deoarece de obicei indică faptul că codul evoluează rar și, prin urmare, nu este prea multă muncă să vă mențineți propriul fork.

**Mulțumiți mentenanților care v-au revizuit codul.** A fi mentenant este adesea o sarcină neapreciată, așa că mi se pare că un mulțumesc sincer contează mult. Adesea învăț multe din revizuirile de cod cu mentenanții open source și o consider un dar. Puteți lăsa pur și simplu un mulțumesc în conversația despre patch sau puteți lua legătura direct, oricare pare mai potrivit având în vedere comunicarea anterioară cu ei.

**Reduceți factorul de autobuz (bus factor).** Ați început lucrul la un set mai lung de funcționalități corelate? Dacă da, asigurați-vă că documentați clar undeva care sunt următorii pași pentru acea muncă. Se pot întâmpla multe. Puteți fi implicat în alte angajamente de serviciu care vă ocupă toată atenția, puteți fi concediat, compania dumneavoastră ar putea înceta cu totul să mai folosească software-ul la care ați făcut patch-uri. Cu toate acestea, cineva ar putea dori să vină mai târziu și să termine ce ați început. Ar trebui să fie posibil să o facă fără implicarea dumneavoastră.

**Aduceți patch-urile înapoi intern.** Dacă ați lucrat pe un fork privat al codului, depuneți efort să aduceți modificările înapoi în fork-ul dumneavoastră. Poate chiar ați reușit să renunțați complet la fork!
