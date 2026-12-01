# Softwareentwécklung bei Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Mir katalogiséieren a beschreiwen déi wichtegst Praktike vun der Softwareentwécklung bei Google.

D'Quellrepository:

* Déi meescht Code vu Google ass an engem eenzegen eenheetleche Quellcode-Repository gespäichert a fir all Ingenieuren zougänglech.

* Bal d'ganz Entwécklung fënnt um "Head" vum Repository statt, net op Branchen.

* Automatiséiert Systemer féieren dacks Tester aus.

* Code-Beem hunn Eegentümer, an all Ännerung um Code am Bam muss vun engem Eegentümer guttgeheescht ginn.

D'Build-System:

* Eenzel Build-Schrëtt mussen "hermetesch" sinn: si hänken nëmmen vun hiren deklaréierten Inputen of.

* Eenzel Build-Schrëtt sinn deterministesch, dofir sinn d'Resultater "an der Cloud" cachebar, a Rebuilds sinn séier.

* All Ënnerbam ka Presubmit-Kontrolle hunn.

Code-Review:

* Google huet exzellent webbaséiert Code-Review-Tools entwéckelt.

* All Ännerunge um Haapt-Quellcode-Repository MUSSEN vun op d'mannst engem anere Ingenieur nogekuckt ginn.

* D'Code-Review-Diskussioune fir all Projet ginn automatesch an eng Projet-Mailingslëscht kopéiert.

* Et gëtt e "experimentellen" Deel vum Repository, wou déi normal Code-Review-Ufuerderunge net duerchgesat ginn.

* Ingenieure ginn encouragéiert, all eenzel Ännerung kleng ze halen.

* Méi grouss Erausfuerderunge gi bevirzugt a méi kleng Ännerunge opgedeelt, déi sech einfach an engem Duerchgang nokucke loossen.

Testen:

* Unit-Tester ginn staark encouragéiert a wäit praktizéiert.

* Integratiounstester a Regressiounstester ginn och wäit praktizéiert.

* Presubmit-Kontrolle kënnen automatesch als Deel vum Code-Review- a Commit-Prozess duerchgesat ginn.

* Lasttester virum Deployment sinn bei Google och de rigueur.

* Google huet automatiséiert Tools, fir d'Testofdeckung ze moossen.

Bug-Tracking:

* Mir verfolge Bugs, Feature-Ufroen, Clientsproblemer a Prozesser (wéi Releases oder Opraumaktiounen).
