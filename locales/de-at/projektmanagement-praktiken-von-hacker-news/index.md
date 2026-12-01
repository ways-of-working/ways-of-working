# Projektmanagement-Praktiken - von Teilnehmenden bei Hacker News

https://news.ycombinator.com/item?id=16377523

Zusammenfassungen von Kommentaren:

* Ich habe Wasserfall, Agile, Scrum, "Agile", "Scrum", Kanban und To-do-Listen durchgemacht. Trotzdem kann ich keinen einzelnen Projektmanagementstil als Allheilmittel benennen. Ich habe aber erkannt, dass folgende Bedingungen die Erfolgswahrscheinlichkeit erhöhen: kleine Teams aus beängstigend klugen, verantwortungsbewussten Menschen, die ein gut formuliertes Ziel (keine Lösung) bekommen und ohne Ablenkung in Ruhe gelassen werden. Fehlt das, tappt man fast immer in die Falle des Mikromanagements.

* Agile ist immer noch der richtige Weg, und obwohl viele Organisationen agiler geworden sind, sind sie noch weit davon entfernt, agil zu sein. Meiner Meinung nach ist Scrum Teil des Problems und die schlechteste aller agilen Methoden. Ihre Stärke ist sicher, dass sehr genau festgelegt ist, was man umsetzen muss, um Scrum zu "machen", aber wie das agile Manifest sagt, bedeutet agil sein, "Individuen und Interaktionen mehr als Prozesse und Werkzeuge" zu schätzen.

* Machen Sie gar keine "Projekte". Stattdessen ist alles entweder eine "Verbesserung" oder ein "Fehler", heruntergebrochen auf die kleinste auslieferbare Einheit. Diese können Themen (Epics), Labels und Abhängigkeiten haben. Priorisieren Sie in Absprache mit dem Geschäft, aber planen Sie nicht mehr als ein paar Monate im Voraus.

* SAFe bezieht Prozessbewertung und -verbesserung direkt ein *und* erkennt an, dass der passende Prozess-Ausgangspunkt für verschiedene Organisationen und Aufgaben unterschiedlich ist, und schreibt selbst in seinem Rahmenwerk keinen Teamprozess auf unterster Ebene vor, auch wenn es beschreibt, welche Prozesskombinationen üblich sind. So scheint es, soweit ein Standard-Ausgangsprozess das sein kann, eine recht robuste konkrete Umsetzung der Werte des agilen Manifests zu sein.

* Mir gefällt der Ansatz von WhatsApp. Stellen Sie kluge Leute ein. Wenn ein Bug gefunden wird, untersuchen und beheben Sie ihn sofort. Haben Sie ein Backlog mit 0 Bugs. Minimaler Software-Fußabdruck: Packen Sie keine Software in Ihren Stack, die Sie nicht brauchen. Kein QA-Team, kein Wasserfall, kein Kanban, kein Scrum. Viele kleine, einfache Deployments.

* Ich setze auf einen kanbanähnlichen Ansatz, ergänzt durch ein Werkzeug, das mehr kann als Trello. Clubhouse ist mein persönlicher Favorit. Außerdem ist ein Trend/eine Denkweise, die sich eigentlich hätte durchsetzen sollen (es aber noch nicht hat), http://asyncmanifesto.org/ . Das ist im Allgemeinen ein Muss, wenn irgendein Teil Ihres Entwicklungsteams remote arbeitet.

* Bei einem Unternehmenskunden wie einer Bank oder in einer gemischten Hardware-/Software-Umgebung sehen Sie vielleicht Kanban/Agile für kleine Teilteams, aber das eigentliche Projekt läuft unter PRINCE2. PRINCE2 ist recht flexibel darin, einzelne Aufgaben so umzusetzen, wie Sie wollen, erwarten Sie nur nicht, Anforderungen spontan umgestalten zu können, ohne zu begründen, wie sich das auf den "Business Case" auswirkt.

* Ich habe angefangen, "Getting Things Done" (GTD) zu praktizieren, und finde es bisher großartig. Ich empfehle Ihnen die beiden Bücher von David Allen. Man braucht ein Wochenende, um sie richtig durchzuarbeiten, und ein paar weitere Tage, um die Arbeitsweise umzustellen.

* Kanban. Richtig gemacht, erlaubt es dem Product Owner oder der Führungskraft, Prioritäten dynamisch umzustellen, solange sie nicht in Arbeit sind, macht sichtbar, wo Ressourcen- oder Prozessprobleme einen Engpass verursachen, und hat weniger Zeremonien. … Kanban ist definitiv viel besser als Scrum. … Einer der Schritte im Kanban-Prozess, bevor Software in Produktion geht, ist der Abnahmetest durch Nutzende (UAT). Wenn das WIP-Limit für UAT eine festgelegte Schwelle überschreitet, ist es Zeit für eine Demo und dafür, die Leute zu drängen, die die endgültige Freigabe erteilen müssen.

* Agile und Scrum (groß geschrieben) sind zu agile und scrum (klein geschrieben) verblasst. Der "eine wahre und heilige Prozess" ist zu einer Reihe von Prozessen verblasst, an denen die Organisation iterativ arbeitet. Der Prozess sollte zum Team/zur Organisation passen. Das Team/die Organisation sollte nicht zum Prozess passen müssen. Ich persönlich habe gute Erfahrungen mit einer Mischung aus Kanban, mehrteiliger Schätzung und Monte-Carlo-Simulationen zur Prognose von Fertigstellungsterminen gemacht. Bisher hat das gut funktioniert, um mit Veränderungen umzugehen und trotzdem Fertigstellungszeiten vorhersagen zu können.

* Schauen Sie sich OKRs an, um langfristige Planung mit kurzfristigen Ergebnissen zu verknüpfen: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Bei großen Vorhaben habe ich mich immer an "Definiere im Wasserfall, baue agil" gehalten. Wenn Sie nicht vorab gründlich alle möglichen Wege durcharbeiten, die Beteiligte in einem Endprodukt erkunden wollen, und sie vollständig auflisten und prüfen, bevor auch nur die erste Codezeile geschrieben wird, dann sollte der "agile" Teil einfach darin bestehen, die Richtung zu ändern, welche dieser Dinge für ein Minimum Viable Product am wichtigsten sind, je nachdem, wo Sie im Gesamtvorhaben gerade stehen.

* Für Projekte als Dienstleistung (etwa Beratung) nutzen Sie Kanban, aber nehmen Sie Epics und Sprints auf, wobei Epics dem Kunden einfach als "Phasen" kommuniziert werden und Sprints intern im Entwicklungsteam bleiben. Ihre Projektleitung (PM) sollte auch zumindest etwas Lösungsdesign machen können. Die besten Projekte, an denen ich gearbeitet habe, waren die, bei denen die PM auch Lösungsarchitekt:in (SA) war. Jedes Projekt bekommt eine technische Leitung (TL). Das ist die rechte Hand der PM/SA. Die TL kümmert sich um Design und Umsetzung der Vision der SA. Sie verteilt auch Aufgaben an das Entwicklungsteam und ist dessen Eskalationsstelle. Die TL muss vor dem Kunden stehen und Fachjargon so erklären können, dass der Kunde ihn versteht. Ich habe gesehen, wie das in der Beratung bei Projekten mit Budgets von 2-3 Mio. Dollar sehr gut funktioniert hat.

* Wichtige Fragen sind: Haben Sie verteilte oder am selben Ort arbeitende Teams? Wie reif sind die Teammitglieder, wie viele Jahre IT-Erfahrung haben sie, wie lange arbeiten sie schon zusammen? Was sind die aktuellen Herausforderungen bei Zusammenarbeit und Kommunikation zwischen Teammitgliedern, innerhalb der Teams und zwischen Teams und Management? Wenn Sie Zeit in die Analyse dieser Fragen stecken, haben Sie gute Erfolgschancen.
