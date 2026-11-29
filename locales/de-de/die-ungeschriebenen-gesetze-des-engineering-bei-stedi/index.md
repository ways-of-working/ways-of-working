# Die ungeschriebenen Gesetze des Engineering bei Stedi

Dieses Dokument hält die Grundpfeiler der Engineering-Kultur von Stedi fest. Weil wir diesem Rahmen folgen, kann die Produktentwicklung manchmal abrupt zum Stillstand kommen. Die Arbeit selbst kann mühsam und frustrierend sein. Fortschritt kann ein Vielfaches der Zeit brauchen, die er mit anderen Methoden bräuchte.

Diese Auswirkung ist kurzfristig, unerheblich und letztlich belanglos. Der Rahmen passt zu unseren langfristigen Ambitionen; nichts ist wichtiger, als in diesen Dimensionen einen hohen Maßstab zu halten.

Das ist der Unterschied zwischen Prinzipien und Vorlieben: Prinzipien sind das, was Sie unabhängig von den Kosten tun; alles andere ist nur eine Vorliebe.

### Zentrale Leitsätze

* Minimieren Sie langfristige operative Mühsal.

* Beseitigen Sie Verschwendung.

### Praktiken

Die folgenden Praktiken sind die Mindesterwartung an alle Teams:

* Sicherheit ist Aufgabe null.

  * Nichts ist wichtiger, als unsere Systeme abzusichern.

* Priorisieren Sie die Rufbereitschaft.

  * Setzen Sie gründliches, pragmatisches Alerting und Alarming um.

  * Die Grundlinie für Alerts und Alarme soll null sein.

  * Priorisieren Sie die Arbeit an den Ursachen von Alarmierungen vor allem anderen außer der Sicherheit.

* Definieren Sie die gesamte Infrastruktur als Code.

  * Definieren Sie die gesamte Produktionsinfrastruktur als Code, von Build- und Deployment-Pipelines bis zu operativen Dashboards.

  * Automatisieren Sie Abhängigkeitsupdates und Deployments in die Produktion.

  * Halten Sie alle Abhängigkeiten in allen nicht archivierten Repositorys aktuell.

  * Abhängigkeiten können einzeln oder gebündelt, sofort oder mit Verzögerung (aus Sicherheits- oder Bequemlichkeitsgründen) aktualisiert werden, aber der Prozess muss automatisiert sein.

* Untersuchen Sie Service-Kennzahlen, Build-Zeiten und Infrastrukturkosten.

  * Prüfen Sie Service-Kennzahlen, Build-Zeiten und Infrastrukturkosten (pro Anfrage und insgesamt).

  * Ziel ist nicht, diese Kennzahlen durch unbegrenzte Investitionen mit abnehmendem Ertrag strikt zu minimieren, sondern Mängel in Konfiguration oder Umsetzung aufzudecken, die unnötige Verschwendung verursachen.

* Ziehen Sie den Schmerz nach vorn.

  * Wenn die Zukunft eines Service gesichert ist (also wenn er allgemeine Verfügbarkeit, GA, erreicht hat oder bald erreicht), ziehen Sie technische Probleme vor, die mit der Zeit schwieriger werden (z. B. nicht abwärtskompatible Änderungen; größere Schwächen in der Architektur).

### Praktiken für Praktiken

"Nach bestem Bemühen" ist wirkungslos: Wenn "nach bestem Bemühen" reichen würde, wäre alles längst umgesetzt!

Setzen Sie stattdessen Mechanismen zur kontinuierlichen Verbesserung um: im Allgemeinen vorbeugende und/oder aufdeckende Kontrollen, wo immer möglich, mit einer Ursachenanalyse für jede Ausnahme.

## Auswahl von Komponenten

Im Kampf gegen die Entropie nutzen wir folgenden Priorisierungsrahmen für Komponententypen:

* Verwaltete, "serverlose" Bausteine.

  * Nutzen Sie verwaltete, serverlose Bausteine (definiert als "nutzungsbasierte Abrechnung mit wenig bis keiner Kapazitätsplanung"), wo immer möglich, auch auf Kosten von Funktionalität.

  * Nutzen Sie innerhalb dieser verwalteten Dienste den höchstwertigen Baustein, der zum jeweiligen Anwendungsfall passt.

* Open-Source-Bibliotheken und offene Standards.

  * Wo sich kein passender verwalteter Dienst findet, nutzen Sie Open-Source-Bibliotheken und übernehmen Sie offene Standards, wo immer möglich.

* Unser eigener Code und unsere eigenen Formate.

  * Wenn alle anderen Optionen ausgeschöpft sind, bauen wir es selbst.

### Rahmen für die Auswahl von Komponentenquellen

* Optimieren Sie für einen stimmigen Satz von Komponenten, statt jeweils die besten Einzeloptionen auszuwählen, selbst wenn es attraktivere oder beliebtere Alternativen gibt.

* Investieren Sie bei der Auswahl eines Komponentensatzes in sich ständig weiterentwickelnde Ökosysteme, die von schnellen Organisationen gebaut werden, die philosophisch zu Stedi passen. Zu den aktuellen Ökosystemen gehören AWS (Infrastruktur) und GitHub (Versionskontrolle, Build und Deployment).

* Führen Sie neue Ökosysteme an einer klaren Grenze ein (z. B. GitHub für Versionskontrolle, Build und Deployment des Codes; AWS für die Ausführung des Codes), nicht mitten in einem System. Wir würden zum Beispiel keine bei PlanetScale gehostete Datenbank in einem sonst vollständig auf AWS laufenden Backend verwenden.

## Refactorings

Oft erkennen wir passendere Wege, etwas zu bauen (also passender nach dem oben beschriebenen Rahmen), nachdem wir angefangen oder fertig geworden sind. Wir fangen zum Beispiel vielleicht an, eigenen Code zu schreiben, und merken später, dass das Geschriebene einer Open-Source-Bibliothek ähnelt.

Wenn das Refactoring:

* mit der Zeit leichter wird, warten wir, bis es leichter wird.

* mit der Zeit schwerer wird, machen wir es ohne Verzögerung.

Im Allgemeinen lautet die Frage bei einem möglichen Refactoring: Wenn wir heute mit allem, was wir jetzt wissen, neu anfangen würden, würden wir es auf diese neue Weise bauen? Wenn ja, wird es mit der Zeit leichter oder schwerer? Wenn Sie es auf die neue Weise bauen würden und es mit der Zeit schwerer wird, machen Sie es jetzt.

Allerdings sind großflächige Querschnittsmigrationen (Lift-and-Shift mit einem funktional gleichwertigen Kundenerlebnis) extrem teuer. Wir versuchen, sie nach Möglichkeit zu vermeiden.


## Kommunikation


### Über Abwägungen sprechen

Wie jeder Ansatz für den Softwarebau bringt auch der von Stedi viele Abwägungen mit sich, darunter unter anderem:

* Verwaltete Dienste, Open-Source-Bibliotheken und offene Standards haben oft steile Lernkurven und schlechte Dokumentation; sie sind oft unflexibel und ihnen fehlt Funktionalität.

* Verwaltete Dienste sind schwerer zu testen, langsamer zu iterieren und schwerer zu diagnostizieren; sie sind teuer und haben unvorhersehbare Roadmaps.

* Infrastruktur als Code zu pflegen, ist mühsam und schmerzhaft.

* Automatisierte Abhängigkeitsupdates lenken ab und sind fehleranfällig.

Diese Abwägungen tauchen immer wieder auf; sie bei jeder Gelegenheit aufzuzählen, lenkt ab und demotiviert. Konzentrieren Sie die Diskussion stattdessen auf Abhilfe. Zum Beispiel:

* "Da dieser verwaltete Dienst schwer mit Unit-Tests zu testen sein wird, lassen Sie uns einen Plan machen, wie wir trotzdem mit Zuversicht ausliefern können."

* "Da die Feedbackschleife beim Deployment in die Cloud langsamer ist als bei lokaler Entwicklung, sollten wir in Werkzeuge investieren, die das beschleunigen."

* "Die Dokumentation dieser AWS-Bibliothek ist dünn und veraltet, also lassen Sie uns früh und oft zurück beitragen, bevor wir den Kontext verlieren."

* "Dieser AWS-Dienst unterstützt eine Funktion nicht, die wir später brauchen werden, also lassen Sie uns ein Meeting mit dem AWS-PM vereinbaren, um zu sehen, ob sie auf deren Roadmap steht, bevor wir sie selbst bauen."

### Über Hindernisse sprechen

Technologie entwickelt sich schnell. Alle Funktionen, die wir heute nutzen, gab es irgendwann nicht; Funktionen, die es heute nicht gibt, könnte es morgen geben. Vor allem: Funktionen, von denen Sie glauben, dass es sie heute nicht gibt, gibt es vielleicht schon.

Wenn Sie auf ein Hindernis oder eine scheinbare Sackgasse stoßen (zum Beispiel, wenn ein bestimmter verwalteter Dienst oder eine Bibliothek etwas nicht zu können scheint), unterscheiden Sie, ob Sie endgültig festgestellt haben, dass etwas nicht unterstützt wird, oder ob Ihnen die Ideen ausgegangen sind, Sie aber nicht endgültig bewiesen haben, dass es unmöglich ist.

Mit anderen Worten: "Fehlender Beweis" ist kein "Beweis des Fehlens". Falsche Feststellungen der Unmöglichkeit sind für uns extrem teuer, vor allem, weil sich die falsche Feststellung in einer Ecke von Stedi auf ganz Stedi ausbreitet.

Etwas ist endgültig, wenn Sie einen Link zur Originaldokumentation angeben können, die bestätigt, dass es nicht möglich ist.

* Akzeptabel: "Eine Lambda kann nicht länger als 15 Minuten laufen, siehe Dokumentation: Funktions-Timeout – 900 Sekunden (15 Minuten)."

* Inakzeptabel: "X-Ray unterstützt keine kontoübergreifenden Traces [ohne Quelle]."

Wenn Sie einiges ausprobiert haben, es aber nicht zum Laufen gebracht haben, ist das nicht endgültig.

* Akzeptabel: "Ich habe es nicht geschafft, diese AWS-Ressource über eine mandantenbezogene Rolle abzusichern. Das habe ich ausprobiert …"

* Inakzeptabel: "Mandantenbezogener IAM-Zugriff funktioniert dafür nicht."

Wenn Sie einiges ausprobiert haben und etwas nicht zum Laufen bringen, schreiben Sie irgendwo: "Ich habe es nicht zum Laufen gebracht, und mir gehen die Ideen/die Zeit aus. Das habe ich ausprobiert …" Der schnellste Weg, hier Glaubwürdigkeit zu verlieren, ist, fälschlich und mit Nachdruck zu verkünden, dass etwas unmöglich ist, ohne die Arbeit geleistet zu haben, die das belegt.

Umgekehrt: Wenn Sie sehen, dass etwas ohne belegende Dokumentation für unmöglich erklärt wird, fragen Sie nach der Dokumentation. Wenn Sie das sehen und nicht nach der belegenden Arbeit fragen, haben Sie unseren Maßstab für technische Sorgfalt gesenkt.

### Schriftliche Kommunikation

Unser Grundsatz "Schreiben Sie wichtige Dinge auf" bedeutet nicht "Halten Sie bereits ausgeführte Handlungen fest".

Die wichtigste Funktion des Schreibens ist, ein Werkzeug zum Denken zu sein. Daraus folgt, dass Schreiben fast immer vor dem Handeln kommen sollte, besonders in der Softwareentwicklung.

Paul Graham hat das in einem Essay gut erklärt, aus dem ich unten Passagen zitiere:

"Über etwas zu schreiben, selbst über etwas, das Sie gut kennen, zeigt Ihnen meist, dass Sie es nicht so gut kannten, wie Sie dachten. Ideen in Worte zu fassen, ist eine harte Prüfung.

Wenn Sie etwas veröffentlichen, gilt die Konvention, dass das, was Sie geschrieben haben, das war, was Sie dachten, bevor Sie es geschrieben haben. Das waren Ihre Ideen, und jetzt haben Sie sie ausgedrückt. Aber Sie wissen, dass das nicht stimmt.

Es ist nicht nur das Festlegen Ihrer Ideen auf bestimmte Worte, das Schreiben so anspruchsvoll macht. Die eigentliche Prüfung ist, zu lesen, was Sie geschrieben haben. Sie müssen so tun, als wären Sie eine neutrale Leserin oder ein neutraler Leser, die nichts von dem wissen, was in Ihrem Kopf ist, nur das, was Sie geschrieben haben.

Vielleicht gibt es Menschen, deren Gedanken so vollkommen ausgeformt sind, dass sie einfach direkt in Worte fließen. Aber ich habe nie jemanden gekannt, der das kann, und wenn ich jemanden träfe, der sagt, er könne es, schiene mir das eher ein Beleg für seine Grenzen als für seine Fähigkeit. Tatsächlich ist das ein Klischee in Filmen: der Typ, der behauptet, einen Plan für etwas Schwieriges zu haben, und auf Nachfrage an seinen Kopf tippt und sagt: 'Ist alles hier drin.' Alle, die den Film sehen, wissen, was das bedeutet. Bestenfalls ist der Plan vage und unvollständig. Sehr wahrscheinlich gibt es einen unentdeckten Fehler, der ihn völlig wertlos macht.

In genau definierten Bereichen ist es möglich, vollständige Ideen im Kopf zu bilden. Menschen können zum Beispiel im Kopf Schach spielen. Und Mathematiker können ein gewisses Maß an Mathematik im Kopf machen, auch wenn sie sich bei Beweisen ab einer gewissen Länge erst sicher zu fühlen scheinen, wenn sie sie aufgeschrieben haben. Aber das scheint nur bei Ideen möglich, die man in einer formalen Sprache ausdrücken kann.

Der Grund, warum ich so lange damit verbracht habe, diesen recht offensichtlichen Punkt zu begründen, ist, dass er zu einem weiteren führt, den viele schockierend finden werden. Wenn das Aufschreiben Ihrer Ideen sie immer genauer und vollständiger macht, dann hat niemand, der nicht über ein Thema geschrieben hat, vollständig ausgeformte Ideen dazu. Und wer nie schreibt, hat zu nichts Nichttrivialem vollständig ausgeformte Ideen.

Ihnen selbst kommt es so vor, als hätten sie sie, besonders wenn sie nicht gewohnt sind, ihr eigenes Denken kritisch zu prüfen. Ideen können sich vollständig anfühlen. Erst wenn Sie versuchen, sie in Worte zu fassen, merken Sie, dass sie es nicht sind. Wenn Sie Ihre Ideen also nie dieser Prüfung unterziehen, werden Sie nicht nur nie vollständig ausgeformte Ideen haben, sondern es auch nie merken.

Ideen in Worte zu fassen, garantiert natürlich nicht, dass sie richtig sind. Bei Weitem nicht. Aber auch wenn es keine hinreichende Bedingung ist, ist es eine notwendige."

Ein Dokument zu schreiben, ist keine Pflichtübung, und jemanden um ein Dokument zu bitten, ist keine Strafe und kein Kontrollmechanismus. Ein Dokument zu schreiben, ist ein Weg,

* Anforderungen und Annahmen sichtbar zu machen und

* klares Denken voranzubringen, das sich aus diesen Anforderungen und Annahmen ergibt.

Ohne diesen Schritt hat unsere Software wenig Hoffnung, langfristig die Ergebnisse zu liefern, die wir wollen.

Beachten Sie, dass ein Dokument nicht unbedingt Fließtext sein muss: In manchen Fällen ist das richtige Format eine vorgeschlagene API-Spezifikation mit Stichpunktlisten zu Einschränkungen, Prinzipien oder Anforderungen. Ziel eines Dokuments ist, Ihr Denken greifbar zu machen und es mit anderen zu teilen.

Ein letzter Gedanke: Nicht alle hier müssen Dokumente schreiben. Manche Menschen wollen einfach umsetzen, und auch dafür gibt es viel Raum, aber wenn Sie nur umsetzen wollen, setzen Sie den Plan, die Architektur oder die Implementierung um, die im Dokument einer anderen Person beschrieben sind. Unsere Domäne ist zu komplex und unsere Ambitionen sind zu groß, um Software planlos zu bauen.
