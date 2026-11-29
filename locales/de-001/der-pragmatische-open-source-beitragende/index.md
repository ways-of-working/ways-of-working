# Der pragmatische Open-Source-Beitragende

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Auszugsweise und zur besseren Fokussierung bearbeitet.

Inhalt:

* Schritt 0: Sprich mit der Rechtsabteilung
* Schritt 1: Verschaffe dir einen Überblick
* Schritt 2: Gewinne die Maintainer
* Schritt 3: Erledige die Arbeit
* Schritt 4: Erledige die andere Arbeit
* Schritt 5: Die Zielgerade
* Schritt 6: Sauber abschließen

Manchmal habe ich das Gefühl, dass angestellte Programmierer davor zurückschrecken, Open-Source-Code zu reparieren oder zu erweitern, und zwar aus einer Kombination folgender Gründe:

* Sie halten es nicht für Teil ihres Jobs.

* Ihr Arbeitgeber hält es nicht für Teil ihres Jobs und/oder hat nicht die nötige rechtliche Infrastruktur und den nötigen Willen.

* Sie wurden in der Vergangenheit durch abgelehnte oder ignorierte Patch-Anfragen frustriert.

* Sie sorgen sich um den Zeitaufwand für den ganzen Prozess.

Das sind verständliche Hürden, die ich gern abbauen möchte. Allgemeiner gesagt verfolge ich mit diesem Leitfaden zwei Ziele.

Erstens hoffe ich, dazu zu ermutigen, das gemeinsame Wissen zu pflegen, für das Open-Source-Software steht. Besonders wenn du in größeren Umgebungen arbeitest oder vielversprechende neue Technologien früh einsetzt, hast du eine großartige Gelegenheit, Probleme und Verbesserungsmöglichkeiten zu erkennen, von denen alle profitieren können.

Zweitens möchte ich ein Handbuch dafür liefern, wie man diese Art von Arbeit erfolgreich erledigt, und Erwartungen dafür setzen, was du erwarten kannst und was von dir erwartet wird. Ich habe über die Jahre zu vielen Projekten beigetragen, meist nach dem Muster, Code zu finden, der 95 % meines Problems löst, und die fehlenden 5 % zurückzugeben. Ich habe auch intensiver in einer einzigen Open-Source-Community gearbeitet, OpenStack, wo öffentliche Beiträge und verteilte Koordination die Norm sind.


## Schritt 0: Sprich mit der Rechtsabteilung

**Bevor du irgendetwas anderes tust, hol die Zustimmung deiner Rechtsabteilung ein.** Selbst wenn du zu einem Projekt beiträgst, das keine Contributor License Agreement (CLA) hat, bist du verpflichtet, sicherzustellen, dass du kein Risiko für dein Unternehmen oder dich selbst schaffst. Idealerweise führt dieses Gespräch zur Zustimmung, geprüfte CLAs zu unterzeichnen; Unternehmens-CLAs (CCLA) können, wenn das Projekt sie unterstützt, neuen Teammitgliedern eine selbstständige Lizenzierung ermöglichen und sind viel zukunftssicherer als einzelne CLAs, die an eine Person gebunden sind.

Das kann ein etwas mühsamer Kampf sein, aber meiner Erfahrung nach ist es vor allem ein Kampf um Zeit. Vielleicht brauchst du etwas Geduld, um allen Beteiligten den geschäftlichen Nutzen von Beiträgen zu Open Source und mögliche Risiken zu erklären. Ich stütze mich meist auf folgende Argumentation:

* Wir nutzen derzeit das Open-Source-System X, und es bringt durch seine Fähigkeiten und seine Kosteneffizienz geschäftlichen Wert, das heißt, es ist meist kostenlos, "wie Freibier".

* Für einen neuen geschäftlichen Anwendungsfall reicht es ohne Änderungen aber nicht.

* Der Aufwand für die Änderung ist gering im Vergleich dazu, die Einschränkung zu umgehen.

* Wir müssen keinen proprietären Code offenlegen und werden es auch nicht.

* Den Code privat anzupassen (zu forken), bringt langfristigen Wartungsaufwand und zusätzliches Risiko. Wahrscheinlich wird sich X künftig so ändern, dass unsere Anpassungen stark überarbeitet werden müssen, was uns daran hindert, Sicherheitsupdates einzuspielen.

* Den Code öffentlich anzupassen, verringert dieses Risiko und kann (besonders wenn X in der Branche bekannt ist) sogar helfen, neue Talente anzuziehen, weil das Unternehmen sichtbarer wird.

* Zu X beizutragen, liegt deshalb im besten Interesse des Unternehmens.

**Ich habe nie erlebt, dass diese Argumentation bei genügend Motivation scheitert.** Aber sicher gibt es Ausnahmen. Denk daran: Du argumentierst nicht dafür, die Arbeit tatsächlich zu machen oder den Zeitaufwand oder die Rendite abzuschätzen; du argumentierst für die Option. Du solltest aber bereit sein, konkrete Beispiele für die Art von Beiträgen zu nennen, die du leisten könntest.

## Schritt 1: Verschaffe dir einen Überblick

**Ich sehe oft, dass Entwicklerinnen und Entwickler diesen Schritt überspringen und direkt einen Patch einreichen.** Das kann für dich und die Maintainer frustrierend sein. Ein kurzer Blick auf einen festgelegten Beitragsprozess und das Hineinversetzen in die Maintainer verhindern solche Probleme oft.

**Wie sieht der Beitragsprozess aus?** Musst du zuerst eine CLA unterzeichnen? Sind Pull Requests im Repository willkommen? Findest du Beispiele für Beiträge von außen? Wie haben die Maintainer auf die Beitragsanfrage reagiert? Kannst du daraus etwas lernen?

**Wie aktiv sind die Maintainer?** Prüfen sie täglich Patches, oder wirkt es eher sporadisch? Erkennst du Muster darin, wie und wann sie auf Anfragen antworten? Gibt es ein gemeinsames Maintainer-Modell oder eine einzelne verantwortliche Person? Wenn gemeinsam, wer scheint zuletzt am aktivsten zu sein?

**Wie lange wird das realistisch dauern?** Wie groß ist die Verzögerung zwischen dem Öffnen eines Pull Requests und dem Merge? Wie viel davon ist Warten auf die Person, die den Patch geschrieben hat, und wie viel Warten auf Feedback der Maintainer? Wie viele Patches wirst du wohl brauchen, und müssen sie nacheinander erledigt werden? Daraus bekommst du meist eine grobe Schätzung, aber ich habe auch eine Faustregel: Rechne mit zwei Wochen bis einem Monat, bis ein Bugfix aufgenommen wird, und mit drei Monaten bis einem Jahr für größere Feature-Arbeit. Vieles davon hängt davon ab, wie viel Aufmerksamkeit du der Pflege des Prozesses widmest.

## Schritt 2: Gewinne die Maintainer

**Bei kleinen Änderungen kannst du diesen Schritt meist überspringen.** Wenn du aber größere Änderungen an der Codebasis planst, macht die hier investierte Zeit den ganzen Prozess viel reibungsloser. Dein Ziel ist, mindestens eine Person unter den Maintainern zu finden, die deine Änderung unterstützt.

**Triff die Maintainer dort, wo sie sind.** Haben sie einen Slack-Kanal, in dem sie Änderungen koordinieren und Informationen teilen? Ein zweiwöchentliches Treffen einer Special Interest Group (SIG)? Eine Mailingliste? Finde heraus, wie sie am liebsten kommunizieren, und stell dich dann vor. Erzähl ein wenig, wer du bist, warum du zum Projekt beitragen möchtest und welches Problem du lösen willst.

**Folge dem formalen Vorschlagsprozess.** Wenn das Projekt ein Vorschlagssystem nutzt (z. B. das Kubernetes Enhancement Proposal [KEP]), finde heraus, wie man einen Vorschlag einreicht. Du kannst entweder vor dem Vorschlag mit den Maintainern sprechen oder sie nach dem Einreichen informieren. Ich halte eine "warme Übergabe" hier trotzdem für wichtig, also die Maintainer persönlich anzusprechen, um sie wissen zu lassen, dass du offen für Diskussionen bist und es ernst meinst, einen bedeutenden Beitrag zu leisten.

**Einigt euch auf den Umfang und halte es schriftlich fest.** Wenn ihr euch im Gespräch mit den Maintainern darauf einigt, was der Umfang deines Beitrags ist und, wichtig, was als außerhalb des Umfangs gelten kann, schreib das irgendwo öffentlich auf. Das hilft, anderen Maintainern Kontext zu geben, die die Arbeit später vielleicht prüfen. Im Allgemeinen sollten diese Informationen auch in einem Vorschlagsdokument stehen, falls es diesen Prozess gibt, aber andere Aufzeichnungen sind trotzdem nützlich.

## Schritt 3: Erledige die Arbeit

**Hab keine Angst vor einem Fork.** Manche Menschen schrecken vor dem Wort "Fork" zurück. Wenn ich an Open-Source-Beiträgen arbeite, forke ich das Projekt immer, erstelle dort die Patches und nutze den Fork eine Weile intern. Du wägst Liefergeschwindigkeit (deinen Patch sofort nutzen) gegen Wartungsaufwand (deinen Fork durch Upgrades mitschleppen) ab; an meinen Arbeitsplätzen gewinnt meist das Erste, je nachdem, wie oft du Änderungen aus dem Upstream übernehmen willst. Ein interner Fork lässt dich deine Änderungen außerdem in einer echten Umgebung erproben, bevor du die Patches upstream einreichst. Oft finde ich so Bugs oder kann falsche Annahmen darüber korrigieren, wie etwas in der Praxis funktioniert.

**Arbeite vom konkreten gewünschten Ergebnis aus rückwärts.** Bemühe dich, einen allgemeinen Mechanismus zu finden, der dieses Ergebnis (und vielleicht andere) ermöglicht. In diesem alten webpack-Patch wollte ich zum Beispiel einen Git-Commit-SHA in die Namen der von webpack erzeugten Dateien bringen. Statt diesen Fall explizit zu programmieren, schlug ich einen Weg vor, wie Plugins neue Platzhalter in Dateinamenmustern unterstützen können. So konnte ich meine Anforderungen in einem separaten Plugin umsetzen, und es scheint über die Jahre auch anderen genützt zu haben.

**Füge Tests hinzu.** Wenn du einen Bug in einem Code gefunden hast, gab es wahrscheinlich keinen ausreichend guten Test für dieses Verhalten. Füge einen Test hinzu, der ohne deinen Patch fehlschlägt und mit deinem Patch besteht. Wenn du neue Funktionalität hinzufügst, sorge für gute Abdeckung. Die Maintainer stehen letztlich für Bugs in deinem Code gerade, und deine Aufgabe ist, diese Last so weit wie möglich zu verringern. Manchmal gibt es keine passende Testinfrastruktur, um die nötigen Tests auszudrücken. Frag dann die Maintainer nach ihrer Meinung, wie es weitergehen soll; oft sind sie mit geringerer Testabdeckung einverstanden, während sie an einer allgemeinen Lösung für das Testen dieses Teils des Codes arbeiten.

**Beschränke jeden Patch auf eine atomare Änderung.** Was "Änderung" hier bedeutet, ist Auslegungssache. Wenn du intensiv in einem Open-Source-Projekt arbeitest und ein großes Feature umsetzt, das viele Bereiche des Codes berührt, solltest du wahrscheinlich jeden Teil der Umsetzung in einen einzelnen Patch aufteilen, der einen Teil der Codebasis betrifft. Das funktioniert am besten, wenn der größere Kontext deiner Arbeit bekannt ist und formal verfolgt wird; nicht alle Projekte haben diese Infrastruktur. Ich halte meine Patches gern so eng, dass der Kontextaufwand für die prüfende Person gering bleibt. Bei einem größeren Feature habe ich zum Beispiel zuerst ein (ziemlich großes) Refactoring identifiziert, das die Umsetzung des Features erleichtern würde. Ich reichte einen Patch für diese Änderung ein und dann einen für die minimale Umsetzung des Features.

**Wenn deine atomare Änderung trotzdem groß ist, teile sie in aufeinander aufbauende Commits auf.** Im letztgenannten Beispielpatch habe ich sie in mehrere Commits aufgeteilt, damit sie leichter zu prüfen und der Gedankengang nachvollziehbar ist. Ich hätte diese Commits in getrennte Pull Requests aufteilen können, aber mir schien es (für die Prüfenden) weniger kognitive Last zu bedeuten, wenn alles in einem Pull Request war, auf den man sich beziehen und an dem man iterieren konnte. Wenn deine Commits so aufgebaut sind, kannst du sie später immer noch in getrennte Requests aufteilen.

**Halte Refactoring minimal.** Vielleicht reizt es dich, andere Bereiche des Codes "aufzuräumen", die nichts direkt mit deinem Code zu tun haben. Das kann schwer sein, aber du solltest versuchen, diesem Drang nicht nachzugeben. Jedes unnötige Refactoring, besonders wenn es um Lesbarkeit oder Stil geht, erhöht die Arbeit der prüfenden Person und lenkt von dem ab, was du mit deinem Patch eigentlich erreichen willst. Beschränke Refactoring auf das, was nötig ist, um deine Änderung möglich zu machen. Später kannst du zurückkommen und das Refactoring machen, wenn du willst. Patch-Anfragen sind auch eine gute Gelegenheit, die Maintainer zu fragen, was sie von einem solchen künftigen Refactoring halten, damit du früh Unterstützung bekommst.

**Bewahre die Abwärtskompatibilität.** Open-Source-Projekte werden breit genutzt, und du kannst nicht alle Arten kennen, wie sie heute eingesetzt werden. Wahrscheinlich hast du dir schon einmal die Finger verbrannt, weil eine Bibliothek ihr Standardverhalten oder ihre API ohne neue Hauptversion geändert hat. Hauptversionen sind große Schritte für eine Open-Source-Codebasis, und wenn du deine Änderung an ein Release mit Breaking Changes bindest, verlängert sich die Zeit, bis deine Änderung verfügbar ist, drastisch. Sorge deshalb dafür, dass das, was du tust, bestehendes Verhalten nicht kaputtmacht.

## Schritt 4: Erledige die andere Arbeit

**Schreib gute Dokumentation.** Du solltest für jede neue Fähigkeit, die du dem Projekt hinzufügst, Dokumentation schreiben. Manchmal musst du einen ganz neuen Abschnitt hinzufügen! Ich glaube nicht, dass ich den Nutzen von Dokumentation begründen muss oder wie frustrierend es sein kann, wenn sie schmerzlich fehlt. Wenn dir diese Aufgabe besonders schwerfällt, sind LLMs heute vermutlich ziemlich gut im Schreiben von Dokumentation und könnten ein gutes Werkzeug sein, um zusammenzufassen, wie ein Feature funktioniert, in einem leichter verdaulichen Format. Ich habe das selbst noch nicht ausprobiert und schreibe alle Dokumentation noch von Hand.

**Beispiele sind auch Dokumentation.** Meist ist technische Dokumentation für Open-Source-Code von der Art "technische Referenz". Das ist aber nur eine Art von Dokumentation. Beispiele bringen eher einen "So geht's"-Charakter, und manchmal ist Zeigen wirklich besser als Erzählen. Wenn du dem Code ein weiteres Feature hinzufügst, solltest du einige Beispiele dafür liefern, wie man es nutzt.

## Schritt 5: Die Zielgerade

**Geh aktiv auf die Maintainer zu.** Nutze bei größeren Änderungen die Kanäle und Kontakte, die du in Schritt 2 aufgebaut hast. Die Maintainer möchten deine Änderung vielleicht im Rahmen ihrer eigenen Prozesse formal besprechen, und ein Hinweis, dass dein Patch zur Prüfung bereit ist, kann ihnen helfen, ihn zu priorisieren. Bei kleineren Änderungen mache ich das meist nicht, weil ich es etwas lästig finde, Maintainer wegen etwas anzupingen, über das sie im Grunde schon durch die Patch-Anfrage selbst informiert wurden.

**Frag regelmäßig höflich nach, um Sichtbarkeit zu schaffen.** Wenn ich Schwierigkeiten habe, Aufmerksamkeit für eine Patch-Anfrage zu bekommen, warte ich meist ein oder zwei Wochen und pinge dann freundlich ein paar Maintainer an, mit der Bitte, einen Blick auf den Patch zu werfen, oder frage, ob ich noch etwas tun sollte. Wenn das beim ersten Mal nicht klappt, versuche ich es nach etwa einer Woche noch einmal. Wenn ungefähr ein Monat vergeht, werde ich kreativer und schaue, ob ich sie über einen anderen passenden öffentlichen Kanal erreiche. Sei immer höflich und auf keinen Fall aufdringlich; auch wenn du meinst, dem Projekt zu helfen, nimmst du Zeit und Aufmerksamkeit der Maintainer in Anspruch.

**Sobald du die Aufmerksamkeit der Maintainer hast, leg los.** Besonders bei größeren Anfragen: Wenn du eine erste Prüfung deines Codes bekommst, versuche, innerhalb etwa eines Tages auf das Feedback zu reagieren. So bleibt das Gespräch über den Patch für alle frisch. Die Maintainer haben gerade Zeit investiert, um sich durch die Prüfung deines Codes in deine Arbeit einzudenken, und meiner Erfahrung nach schätzen sie es, wenn auf Kommentare schnell reagiert wird. Je nach deinen eigenen beruflichen Verpflichtungen kann das schwer zu vereinbaren sein. Ich versuche, mir die Erwartung zu setzen, dass ich in der Endphase eines Patches etwas Arbeitszeit als Puffer reserviert habe.

## Schritt 6: Sauber abschließen

**Wenn du bis hierhin gekommen bist, wurde dein Patch angenommen!** Es ist immer ein großartiges Gefühl (der Erleichterung?), wenn du siehst, dass der Merge erfolgreich abgeschlossen ist. Das passiert nicht immer: Ich habe einige Pull Requests, die seit Jahren herumliegen und nur ab und zu traurige "+1"-Kommentare sammeln. Als pragmatische beitragende Person ist das kein großes Problem, weil es meist darauf hindeutet, dass sich der Code kaum weiterentwickelt und es daher nicht viel Arbeit ist, einen eigenen Fork zu pflegen.

**Danke den Maintainern, die deinen Code geprüft haben.** Maintainer zu sein, ist oft eine undankbare Aufgabe, deshalb finde ich, dass ein aufrichtiger Dank viel bewirkt. Ich lerne oft viel aus Code-Reviews mit Open-Source-Maintainern und sehe das als Geschenk. Du kannst einfach einen Dank im Patch-Gespräch hinterlassen oder dich direkt melden, je nachdem, was nach eurer bisherigen Kommunikation passender scheint.

**Verringere deinen Bus-Faktor.** Hast du mit einer längeren Reihe zusammenhängender Features begonnen? Wenn ja, dokumentiere irgendwo klar, was die nächsten Schritte sind. Vieles kann passieren. Du könntest in andere berufliche Verpflichtungen geraten, die deine ganze Aufmerksamkeit beanspruchen, du könntest entlassen werden, dein Unternehmen könnte die Software, die du gepatcht hast, gar nicht mehr nutzen. Trotzdem möchte vielleicht später jemand vollenden, was du begonnen hast. Das sollte ohne deine Beteiligung möglich sein.

**Bring deine Patches nach Hause.** Wenn du an einem privaten Fork des Codes gearbeitet hast, sorge dafür, deine Änderungen wieder in deinen Fork zu übernehmen. Vielleicht hast du es sogar möglich gemacht, deinen Fork gar nicht mehr zu brauchen!
