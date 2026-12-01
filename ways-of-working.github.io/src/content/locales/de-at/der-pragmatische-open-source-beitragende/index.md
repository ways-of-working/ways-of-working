# Der pragmatische Open-Source-Beitragende

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Auszugsweise und zur besseren Fokussierung bearbeitet.

Inhalt:

* Schritt 0: Sprechen Sie mit der Rechtsabteilung
* Schritt 1: Verschaffen Sie sich einen Überblick
* Schritt 2: Gewinnen Sie die Maintainer
* Schritt 3: Erledigen Sie die Arbeit
* Schritt 4: Erledigen Sie die andere Arbeit
* Schritt 5: Die Zielgerade
* Schritt 6: Sauber abschließen

Manchmal habe ich das Gefühl, dass angestellte Programmierer davor zurückschrecken, Open-Source-Code zu reparieren oder zu erweitern, und zwar aus einer Kombination folgender Gründe:

* Sie halten es nicht für Teil ihres Jobs.

* Ihr Arbeitgeber hält es nicht für Teil ihres Jobs und/oder hat nicht die nötige rechtliche Infrastruktur und den nötigen Willen.

* Sie wurden in der Vergangenheit durch abgelehnte oder ignorierte Patch-Anfragen frustriert.

* Sie sorgen sich um den Zeitaufwand für den ganzen Prozess.

Das sind verständliche Hürden, die ich gern abbauen möchte. Allgemeiner gesagt verfolge ich mit diesem Leitfaden zwei Ziele.

Erstens hoffe ich, dazu zu ermutigen, das gemeinsame Wissen zu pflegen, für das Open-Source-Software steht. Besonders wenn Sie in größeren Umgebungen arbeiten oder vielversprechende neue Technologien früh einsetzen, haben Sie eine großartige Gelegenheit, Probleme und Verbesserungsmöglichkeiten zu erkennen, von denen alle profitieren können.

Zweitens möchte ich ein Handbuch dafür liefern, wie man diese Art von Arbeit erfolgreich erledigt, und Erwartungen dafür setzen, was Sie erwarten können und was von Ihnen erwartet wird. Ich habe über die Jahre zu vielen Projekten beigetragen, meist nach dem Muster, Code zu finden, der 95 % meines Problems löst, und die fehlenden 5 % zurückzugeben. Ich habe auch intensiver in einer einzigen Open-Source-Community gearbeitet, OpenStack, wo öffentliche Beiträge und verteilte Koordination die Norm sind.


## Schritt 0: Sprechen Sie mit der Rechtsabteilung

**Bevor Sie irgendetwas anderes tun, holen Sie die Zustimmung Ihrer Rechtsabteilung ein.** Selbst wenn Sie zu einem Projekt beitragen, das keine Contributor License Agreement (CLA) hat, sind Sie verpflichtet, sicherzustellen, dass Sie kein Risiko für Ihr Unternehmen oder sich selbst schaffen. Idealerweise führt dieses Gespräch zur Zustimmung, geprüfte CLAs zu unterzeichnen; Unternehmens-CLAs (CCLA) können, wenn das Projekt sie unterstützt, neuen Teammitgliedern eine selbstständige Lizenzierung ermöglichen und sind viel zukunftssicherer als einzelne CLAs, die an eine Person gebunden sind.

Das kann ein etwas mühsamer Kampf sein, aber meiner Erfahrung nach ist es vor allem ein Kampf um Zeit. Vielleicht brauchen Sie etwas Geduld, um allen Beteiligten den geschäftlichen Nutzen von Beiträgen zu Open Source und mögliche Risiken zu erklären. Ich stütze mich meist auf folgende Argumentation:

* Wir nutzen derzeit das Open-Source-System X, und es bringt durch seine Fähigkeiten und seine Kosteneffizienz geschäftlichen Wert, das heißt, es ist meist kostenlos, "wie Freibier".

* Für einen neuen geschäftlichen Anwendungsfall reicht es ohne Änderungen aber nicht.

* Der Aufwand für die Änderung ist gering im Vergleich dazu, die Einschränkung zu umgehen.

* Wir müssen keinen proprietären Code offenlegen und werden es auch nicht.

* Den Code privat anzupassen (zu forken), bringt langfristigen Wartungsaufwand und zusätzliches Risiko. Wahrscheinlich wird sich X künftig so ändern, dass unsere Anpassungen stark überarbeitet werden müssen, was uns daran hindert, Sicherheitsupdates einzuspielen.

* Den Code öffentlich anzupassen, verringert dieses Risiko und kann (besonders wenn X in der Branche bekannt ist) sogar helfen, neue Talente anzuziehen, weil das Unternehmen sichtbarer wird.

* Zu X beizutragen, liegt deshalb im besten Interesse des Unternehmens.

**Ich habe nie erlebt, dass diese Argumentation bei genügend Motivation scheitert.** Aber sicher gibt es Ausnahmen. Denken Sie daran: Sie argumentieren nicht dafür, die Arbeit tatsächlich zu machen oder den Zeitaufwand oder die Rendite abzuschätzen; Sie argumentieren für die Option. Sie sollten aber bereit sein, konkrete Beispiele für die Art von Beiträgen zu nennen, die Sie leisten könnten.

## Schritt 1: Verschaffen Sie sich einen Überblick

**Ich sehe oft, dass Entwicklerinnen und Entwickler diesen Schritt überspringen und direkt einen Patch einreichen.** Das kann für Sie und die Maintainer frustrierend sein. Ein kurzer Blick auf einen festgelegten Beitragsprozess und das Hineinversetzen in die Maintainer verhindern solche Probleme oft.

**Wie sieht der Beitragsprozess aus?** Müssen Sie zuerst eine CLA unterzeichnen? Sind Pull Requests im Repository willkommen? Finden Sie Beispiele für Beiträge von außen? Wie haben die Maintainer auf die Beitragsanfrage reagiert? Können Sie daraus etwas lernen?

**Wie aktiv sind die Maintainer?** Prüfen sie täglich Patches, oder wirkt es eher sporadisch? Erkennen Sie Muster darin, wie und wann sie auf Anfragen antworten? Gibt es ein gemeinsames Maintainer-Modell oder eine einzelne verantwortliche Person? Wenn gemeinsam, wer scheint zuletzt am aktivsten zu sein?

**Wie lange wird das realistisch dauern?** Wie groß ist die Verzögerung zwischen dem Öffnen eines Pull Requests und dem Merge? Wie viel davon ist Warten auf die Person, die den Patch geschrieben hat, und wie viel Warten auf Feedback der Maintainer? Wie viele Patches werden Sie wohl brauchen, und müssen sie nacheinander erledigt werden? Daraus bekommen Sie meist eine grobe Schätzung, aber ich habe auch eine Faustregel: Rechnen Sie mit zwei Wochen bis einem Monat, bis ein Bugfix aufgenommen wird, und mit drei Monaten bis einem Jahr für größere Feature-Arbeit. Vieles davon hängt davon ab, wie viel Aufmerksamkeit Sie der Pflege des Prozesses widmen.

## Schritt 2: Gewinnen Sie die Maintainer

**Bei kleinen Änderungen können Sie diesen Schritt meist überspringen.** Wenn Sie aber größere Änderungen an der Codebasis planen, macht die hier investierte Zeit den ganzen Prozess viel reibungsloser. Ihr Ziel ist, mindestens eine Person unter den Maintainern zu finden, die Ihre Änderung unterstützt.

**Treffen Sie die Maintainer dort, wo sie sind.** Haben sie einen Slack-Kanal, in dem sie Änderungen koordinieren und Informationen teilen? Ein zweiwöchentliches Treffen einer Special Interest Group (SIG)? Eine Mailingliste? Finden Sie heraus, wie sie am liebsten kommunizieren, und stellen Sie sich dann vor. Erzählen Sie ein wenig, wer Sie sind, warum Sie zum Projekt beitragen möchten und welches Problem Sie lösen wollen.

**Folgen Sie dem formalen Vorschlagsprozess.** Wenn das Projekt ein Vorschlagssystem nutzt (z. B. das Kubernetes Enhancement Proposal [KEP]), finden Sie heraus, wie man einen Vorschlag einreicht. Sie können entweder vor dem Vorschlag mit den Maintainern sprechen oder sie nach dem Einreichen informieren. Ich halte eine "warme Übergabe" hier trotzdem für wichtig, also die Maintainer persönlich anzusprechen, um sie wissen zu lassen, dass Sie offen für Diskussionen sind und es ernst meinen, einen bedeutenden Beitrag zu leisten.

**Einigen Sie sich auf den Umfang und halten Sie es schriftlich fest.** Wenn Sie sich im Gespräch mit den Maintainern darauf einigen, was der Umfang Ihres Beitrags ist und, wichtig, was als außerhalb des Umfangs gelten kann, schreiben Sie das irgendwo öffentlich auf. Das hilft, anderen Maintainern Kontext zu geben, die die Arbeit später vielleicht prüfen. Im Allgemeinen sollten diese Informationen auch in einem Vorschlagsdokument stehen, falls es diesen Prozess gibt, aber andere Aufzeichnungen sind trotzdem nützlich.

## Schritt 3: Erledigen Sie die Arbeit

**Haben Sie keine Angst vor einem Fork.** Manche Menschen schrecken vor dem Wort "Fork" zurück. Wenn ich an Open-Source-Beiträgen arbeite, forke ich das Projekt immer, erstelle dort die Patches und nutze den Fork eine Weile intern. Sie wägen Liefergeschwindigkeit (Ihren Patch sofort nutzen) gegen Wartungsaufwand (Ihren Fork durch Upgrades mitschleppen) ab; an meinen Arbeitsplätzen gewinnt meist das Erste, je nachdem, wie oft Sie Änderungen aus dem Upstream übernehmen wollen. Ein interner Fork lässt Sie Ihre Änderungen außerdem in einer echten Umgebung erproben, bevor Sie die Patches upstream einreichen. Oft finde ich so Bugs oder kann falsche Annahmen darüber korrigieren, wie etwas in der Praxis funktioniert.

**Arbeiten Sie vom konkreten gewünschten Ergebnis aus rückwärts.** Bemühen Sie sich, einen allgemeinen Mechanismus zu finden, der dieses Ergebnis (und vielleicht andere) ermöglicht. In diesem alten webpack-Patch wollte ich zum Beispiel einen Git-Commit-SHA in die Namen der von webpack erzeugten Dateien bringen. Statt diesen Fall explizit zu programmieren, schlug ich einen Weg vor, wie Plugins neue Platzhalter in Dateinamenmustern unterstützen können. So konnte ich meine Anforderungen in einem separaten Plugin umsetzen, und es scheint über die Jahre auch anderen genützt zu haben.

**Fügen Sie Tests hinzu.** Wenn Sie einen Bug in einem Code gefunden haben, gab es wahrscheinlich keinen ausreichend guten Test für dieses Verhalten. Fügen Sie einen Test hinzu, der ohne Ihren Patch fehlschlägt und mit Ihrem Patch besteht. Wenn Sie neue Funktionalität hinzufügen, sorgen Sie für gute Abdeckung. Die Maintainer stehen letztlich für Bugs in Ihrem Code gerade, und Ihre Aufgabe ist, diese Last so weit wie möglich zu verringern. Manchmal gibt es keine passende Testinfrastruktur, um die nötigen Tests auszudrücken. Fragen Sie dann die Maintainer nach ihrer Meinung, wie es weitergehen soll; oft sind sie mit geringerer Testabdeckung einverstanden, während sie an einer allgemeinen Lösung für das Testen dieses Teils des Codes arbeiten.

**Beschränken Sie jeden Patch auf eine atomare Änderung.** Was "Änderung" hier bedeutet, ist Auslegungssache. Wenn Sie intensiv in einem Open-Source-Projekt arbeiten und ein großes Feature umsetzen, das viele Bereiche des Codes berührt, sollten Sie wahrscheinlich jeden Teil der Umsetzung in einen einzelnen Patch aufteilen, der einen Teil der Codebasis betrifft. Das funktioniert am besten, wenn der größere Kontext Ihrer Arbeit bekannt ist und formal verfolgt wird; nicht alle Projekte haben diese Infrastruktur. Ich halte meine Patches gern so eng, dass der Kontextaufwand für die prüfende Person gering bleibt. Bei einem größeren Feature habe ich zum Beispiel zuerst ein (ziemlich großes) Refactoring identifiziert, das die Umsetzung des Features erleichtern würde. Ich reichte einen Patch für diese Änderung ein und dann einen für die minimale Umsetzung des Features.

**Wenn Ihre atomare Änderung trotzdem groß ist, teilen Sie sie in aufeinander aufbauende Commits auf.** Im letztgenannten Beispielpatch habe ich sie in mehrere Commits aufgeteilt, damit sie leichter zu prüfen und der Gedankengang nachvollziehbar ist. Ich hätte diese Commits in getrennte Pull Requests aufteilen können, aber mir schien es (für die Prüfenden) weniger kognitive Last zu bedeuten, wenn alles in einem Pull Request war, auf den man sich beziehen und an dem man iterieren konnte. Wenn Ihre Commits so aufgebaut sind, können Sie sie später immer noch in getrennte Requests aufteilen.

**Halten Sie Refactoring minimal.** Vielleicht reizt es Sie, andere Bereiche des Codes "aufzuräumen", die nichts direkt mit Ihrem Code zu tun haben. Das kann schwer sein, aber Sie sollten versuchen, diesem Drang nicht nachzugeben. Jedes unnötige Refactoring, besonders wenn es um Lesbarkeit oder Stil geht, erhöht die Arbeit der prüfenden Person und lenkt von dem ab, was Sie mit Ihrem Patch eigentlich erreichen wollen. Beschränken Sie Refactoring auf das, was nötig ist, um Ihre Änderung möglich zu machen. Später können Sie zurückkommen und das Refactoring machen, wenn Sie wollen. Patch-Anfragen sind auch eine gute Gelegenheit, die Maintainer zu fragen, was sie von einem solchen künftigen Refactoring halten, damit Sie früh Unterstützung bekommen.

**Bewahren Sie die Abwärtskompatibilität.** Open-Source-Projekte werden breit genutzt, und Sie können nicht alle Arten kennen, wie sie heute eingesetzt werden. Wahrscheinlich haben Sie sich schon einmal die Finger verbrannt, weil eine Bibliothek ihr Standardverhalten oder ihre API ohne neue Hauptversion geändert hat. Hauptversionen sind große Schritte für eine Open-Source-Codebasis, und wenn Sie Ihre Änderung an ein Release mit Breaking Changes binden, verlängert sich die Zeit, bis Ihre Änderung verfügbar ist, drastisch. Sorgen Sie deshalb dafür, dass das, was Sie tun, bestehendes Verhalten nicht kaputtmacht.

## Schritt 4: Erledigen Sie die andere Arbeit

**Schreiben Sie gute Dokumentation.** Sie sollten für jede neue Fähigkeit, die Sie dem Projekt hinzufügen, Dokumentation schreiben. Manchmal müssen Sie einen ganz neuen Abschnitt hinzufügen! Ich glaube nicht, dass ich den Nutzen von Dokumentation begründen muss oder wie frustrierend es sein kann, wenn sie schmerzlich fehlt. Wenn Ihnen diese Aufgabe besonders schwerfällt, sind LLMs heute vermutlich ziemlich gut im Schreiben von Dokumentation und könnten ein gutes Werkzeug sein, um zusammenzufassen, wie ein Feature funktioniert, in einem leichter verdaulichen Format. Ich habe das selbst noch nicht ausprobiert und schreibe alle Dokumentation noch von Hand.

**Beispiele sind auch Dokumentation.** Meist ist technische Dokumentation für Open-Source-Code von der Art "technische Referenz". Das ist aber nur eine Art von Dokumentation. Beispiele bringen eher einen "So geht's"-Charakter, und manchmal ist Zeigen wirklich besser als Erzählen. Wenn Sie dem Code ein weiteres Feature hinzufügen, sollten Sie einige Beispiele dafür liefern, wie man es nutzt.

## Schritt 5: Die Zielgerade

**Gehen Sie aktiv auf die Maintainer zu.** Nutzen Sie bei größeren Änderungen die Kanäle und Kontakte, die Sie in Schritt 2 aufgebaut haben. Die Maintainer möchten Ihre Änderung vielleicht im Rahmen ihrer eigenen Prozesse formal besprechen, und ein Hinweis, dass Ihr Patch zur Prüfung bereit ist, kann ihnen helfen, ihn zu priorisieren. Bei kleineren Änderungen mache ich das meist nicht, weil ich es etwas lästig finde, Maintainer wegen etwas anzupingen, über das sie im Grunde schon durch die Patch-Anfrage selbst informiert wurden.

**Fragen Sie regelmäßig höflich nach, um Sichtbarkeit zu schaffen.** Wenn ich Schwierigkeiten habe, Aufmerksamkeit für eine Patch-Anfrage zu bekommen, warte ich meist ein oder zwei Wochen und pinge dann freundlich ein paar Maintainer an, mit der Bitte, einen Blick auf den Patch zu werfen, oder frage, ob ich noch etwas tun sollte. Wenn das beim ersten Mal nicht klappt, versuche ich es nach etwa einer Woche noch einmal. Wenn ungefähr ein Monat vergeht, werde ich kreativer und schaue, ob ich sie über einen anderen passenden öffentlichen Kanal erreiche. Seien Sie immer höflich und auf keinen Fall aufdringlich; auch wenn Sie meinen, dem Projekt zu helfen, nehmen Sie Zeit und Aufmerksamkeit der Maintainer in Anspruch.

**Sobald Sie die Aufmerksamkeit der Maintainer haben, legen Sie los.** Besonders bei größeren Anfragen: Wenn Sie eine erste Prüfung Ihres Codes bekommen, versuchen Sie, innerhalb etwa eines Tages auf das Feedback zu reagieren. So bleibt das Gespräch über den Patch für alle frisch. Die Maintainer haben gerade Zeit investiert, um sich durch die Prüfung Ihres Codes in Ihre Arbeit einzudenken, und meiner Erfahrung nach schätzen sie es, wenn auf Kommentare schnell reagiert wird. Je nach Ihren eigenen beruflichen Verpflichtungen kann das schwer zu vereinbaren sein. Ich versuche, mir die Erwartung zu setzen, dass ich in der Endphase eines Patches etwas Arbeitszeit als Puffer reserviert habe.

## Schritt 6: Sauber abschließen

**Wenn Sie bis hierhin gekommen sind, wurde Ihr Patch angenommen!** Es ist immer ein großartiges Gefühl (der Erleichterung?), wenn Sie sehen, dass der Merge erfolgreich abgeschlossen ist. Das passiert nicht immer: Ich habe einige Pull Requests, die seit Jahren herumliegen und nur ab und zu traurige "+1"-Kommentare sammeln. Als pragmatische beitragende Person ist das kein großes Problem, weil es meist darauf hindeutet, dass sich der Code kaum weiterentwickelt und es daher nicht viel Arbeit ist, einen eigenen Fork zu pflegen.

**Danken Sie den Maintainern, die Ihren Code geprüft haben.** Maintainer zu sein, ist oft eine undankbare Aufgabe, deshalb finde ich, dass ein aufrichtiger Dank viel bewirkt. Ich lerne oft viel aus Code-Reviews mit Open-Source-Maintainern und sehe das als Geschenk. Sie können einfach einen Dank im Patch-Gespräch hinterlassen oder sich direkt melden, je nachdem, was nach Ihrer bisherigen Kommunikation passender scheint.

**Verringern Sie Ihren Bus-Faktor.** Haben Sie mit einer längeren Reihe zusammenhängender Features begonnen? Wenn ja, dokumentieren Sie irgendwo klar, was die nächsten Schritte sind. Vieles kann passieren. Sie könnten in andere berufliche Verpflichtungen geraten, die Ihre ganze Aufmerksamkeit beanspruchen, Sie könnten entlassen werden, Ihr Unternehmen könnte die Software, die Sie gepatcht haben, gar nicht mehr nutzen. Trotzdem möchte vielleicht später jemand vollenden, was Sie begonnen haben. Das sollte ohne Ihre Beteiligung möglich sein.

**Bringen Sie Ihre Patches nach Hause.** Wenn Sie an einem privaten Fork des Codes gearbeitet haben, sorgen Sie dafür, Ihre Änderungen wieder in Ihren Fork zu übernehmen. Vielleicht haben Sie es sogar möglich gemacht, Ihren Fork gar nicht mehr zu brauchen!
