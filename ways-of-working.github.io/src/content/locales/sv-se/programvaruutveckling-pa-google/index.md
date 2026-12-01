# Programvaruutveckling på Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Vi katalogiserar och beskriver Googles viktigaste metoder inom programvaruutveckling.

Källkodsförvaret:

* Merparten av Googles kod lagras i ett enda enhetligt källkodsförvar som är tillgängligt för alla ingenjörer.

* Nästan all utveckling sker i förvarets "huvud" (head), inte i grenar.

* Automatiserade system kör tester ofta.

* Kodträd har ägare, och alla ändringar av kod i trädet måste godkännas av en ägare.

Byggsystemet:

* Enskilda byggsteg måste vara "hermetiska": de beror bara på sina deklarerade indata.

* Enskilda byggsteg är deterministiska, så resultaten kan cachas "i molnet" och ombyggen går snabbt.

* Varje underträd kan ha kontroller före incheckning (presubmit).

Kodgranskning:

* Google har byggt utmärkta webbaserade verktyg för kodgranskning.

* Alla ändringar i det huvudsakliga källkodsförvaret MÅSTE granskas av minst en annan ingenjör.

* Diskussioner om kodgranskning för varje projekt kopieras automatiskt till projektets e-postlista.

* Det finns en "experimentell" del av förvaret där de vanliga kraven på kodgranskning inte tillämpas.

* Ingenjörer uppmuntras att hålla varje enskild ändring liten.

* Större utmaningar delas helst upp i mindre ändringar som lätt kan granskas i ett svep.

Testning:

* Enhetstester uppmuntras starkt och används flitigt.

* Integrationstester och regressionstester används också flitigt.

* Kontroller före incheckning kan tillämpas automatiskt som en del av kodgranskningen och incheckningsprocessen.

* Belastningstester före driftsättning är också obligatoriskt på Google.

* Google har automatiserade verktyg för att mäta testtäckning.

Felspårning:

* Vi spårar buggar, funktionsönskemål, kundärenden och processer (till exempel releaser eller uppstädningsinsatser).
