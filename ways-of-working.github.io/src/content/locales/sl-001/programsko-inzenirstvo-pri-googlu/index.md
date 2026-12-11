# Programsko inženirstvo pri Googlu

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Popisujemo in opisujemo ključne prakse programskega inženirstva pri Googlu.

Izvorno skladišče:

* Večina Googlove kode je shranjena v enem samem enotnem skladišču izvorne kode, dostopnem vsem inženirjem.

* Skoraj ves razvoj poteka na »glavi« skladišča, ne na vejah.

* Avtomatizirani sistemi pogosto izvajajo teste.

* Drevesa kode imajo lastnike, vsako spremembo kode v drevesu pa mora odobriti lastnik.

Sistem za gradnjo:

* Posamezni koraki gradnje morajo biti »hermetični«: odvisni so le od svojih deklariranih vhodov.

* Posamezni koraki gradnje so deterministični, zato je rezultate mogoče predpomniti »v oblaku«, ponovne gradnje pa so hitre.

* Vsako poddrevo lahko ima preverjanja pred oddajo.

Pregled kode:

* Google je zgradil odlična spletna orodja za pregled kode.

* Vsako spremembo glavnega skladišča izvorne kode MORA pregledati vsaj en drug inženir.

* Razprave o pregledu kode za vsak projekt se samodejno kopirajo na poštni seznam projekta.

* V skladišču obstaja »eksperimentalni« del, kjer običajne zahteve glede pregleda kode niso uveljavljene.

* Inženirje spodbujamo, naj vsako posamezno spremembo ohranijo majhno.

* Večje izzive je zaželeno razdeliti na manjše spremembe, ki jih je mogoče zlahka pregledati naenkrat.

Testiranje:

* Enotno testiranje je močno spodbujano in široko uveljavljeno.

* Široko uveljavljena sta tudi integracijsko in regresijsko testiranje.

* Preverjanja pred oddajo je mogoče samodejno uveljaviti kot del postopka pregleda in oddaje kode.

* Tudi obremenitveno testiranje pred uvedbo je pri Googlu nujnost.

* Google ima avtomatizirana orodja za merjenje pokritosti s testi.

Sledenje hroščem:

* Sledimo hroščem, željam po funkcionalnostih, težavam strank in procesom (na primer izdajam ali prizadevanjem za čiščenje).
