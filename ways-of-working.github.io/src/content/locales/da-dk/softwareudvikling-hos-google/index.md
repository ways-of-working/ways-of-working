# Softwareudvikling hos Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Vi katalogiserer og beskriver Googles vigtigste praksisser inden for softwareudvikling.

Kodelageret:

* Det meste af Googles kode er gemt i ét samlet kodelager, som alle ingeniører har adgang til.

* Næsten al udvikling foregår i lagerets "head" og ikke på grene.

* Automatiserede systemer kører tests hyppigt.

* Kodetræer har ejere, og alle ændringer i et kodetræ skal godkendes af en ejer.

Byggesystemet:

* Hvert enkelt byggetrin skal være "hermetisk": det afhænger kun af sine erklærede input.

* Hvert enkelt byggetrin er deterministisk, så resultaterne kan caches "i skyen", og gen-bygninger går hurtigt.

* Hvert undertræ kan have presubmit-kontroller.

Kodegennemgang:

* Google har bygget fremragende webbaserede værktøjer til kodegennemgang.​

* Alle ændringer i det primære kodelager SKAL gennemgås af mindst én anden ingeniør.

* Diskussioner om kodegennemgang for hvert projekt kopieres automatisk til en mailingliste for projektet.

* Der findes en "eksperimentel" del af kodelageret, hvor de normale krav til kodegennemgang ikke håndhæves.

* Ingeniører opfordres til at holde hver enkelt ændring lille.

* Større udfordringer opdeles helst i mindre ændringer, som let kan gennemgås i ét hug.

Test:

* Enhedstest anbefales kraftigt og er udbredt.

* Integrationstest og regressionstest er også udbredt.

* Presubmit-kontroller kan håndhæves automatisk som en del af processen for kodegennemgang og commit.

* Belastningstest før udrulning er også et must hos Google.

* Google har automatiserede værktøjer til at måle testdækning.

Fejlsporing:

* Vi sporer fejl, ønsker om funktioner, kundeproblemer og processer (såsom udgivelser eller oprydningsindsatser).
