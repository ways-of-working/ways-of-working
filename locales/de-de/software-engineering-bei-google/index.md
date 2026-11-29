# Software Engineering bei Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Wir katalogisieren und beschreiben die wichtigsten Software-Engineering-Praktiken von Google.

Das Quellcode-Repository:

* Der Großteil von Googles Code liegt in einem einzigen, einheitlichen Quellcode-Repository und ist für alle Engineers zugänglich.

* Fast die gesamte Entwicklung findet am "Head" des Repositorys statt, nicht auf Branches.

* Automatisierte Systeme führen häufig Tests aus.

* Code-Bäume haben Verantwortliche, und jede Änderung am Code im Baum muss von einer verantwortlichen Person genehmigt werden.

Das Build-System:

* Einzelne Build-Schritte müssen "hermetisch" sein: Sie hängen nur von ihren deklarierten Eingaben ab.

* Einzelne Build-Schritte sind deterministisch, deshalb lassen sich Ergebnisse "in der Cloud" cachen, und Neu-Builds sind schnell.

* Jeder Teilbaum kann Prüfungen vor dem Einreichen haben.

Code-Review:

* Google hat hervorragende webbasierte Code-Review-Werkzeuge gebaut.

* Alle Änderungen am Haupt-Quellcode-Repository MÜSSEN von mindestens einer weiteren Person aus dem Engineering geprüft werden.

* Code-Review-Diskussionen jedes Projekts werden automatisch an die Mailingliste des Projekts kopiert.

* Es gibt einen "experimentellen" Bereich im Repository, in dem die üblichen Code-Review-Anforderungen nicht durchgesetzt werden.

* Engineers werden ermutigt, jede einzelne Änderung klein zu halten.

* Größere Vorhaben werden bevorzugt in kleinere Änderungen aufgeteilt, die sich leicht in einem Durchgang prüfen lassen.

Tests:

* Unit-Tests werden stark gefördert und breit praktiziert.

* Integrationstests und Regressionstests werden ebenfalls breit praktiziert.

* Prüfungen vor dem Einreichen können als Teil des Code-Review- und Commit-Prozesses automatisch durchgesetzt werden.

* Lasttests vor dem Deployment sind bei Google ebenfalls Pflicht.

* Google hat automatisierte Werkzeuge, um die Testabdeckung zu messen.

Bug-Tracking:

* Wir verfolgen Bugs, Feature-Wünsche, Kundenprobleme und Prozesse (etwa Releases oder Aufräumarbeiten).
