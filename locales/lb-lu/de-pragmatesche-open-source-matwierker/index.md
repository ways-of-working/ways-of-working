# De pragmatesche Open-Source-Matwierker

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Auszuch, fir de Fokus iwwerschafft.

Inhalt:

* Schrëtt 0: Mat der Juristerei schwätzen
* Schrëtt 1: Sech en Iwwerbléck verschaffen
* Schrëtt 2: D'Zoustëmmung vun de Maintainer kréien
* Schrëtt 3: D'Aarbecht maachen
* Schrëtt 4: Déi aner Aarbecht maachen
* Schrëtt 5: D'Ziellinn
* Schrëtt 6: Ofschléissen

Ech hunn heiansdo d'Gefill, dass Programméierer am Salariat dovirun zréckschrecken, Open-Source-Code ze fixéieren oder z'erweideren, wéinst enger Kombinatioun vun de folgende Grënn:

* Si denken net, dass et zu hirer Aarbecht gehéiert.

* Hiren Employeur denkt net, dass et zu hirer Aarbecht gehéiert, an/oder huet net déi néideg juristesch Infrastruktur a Bereetschaft.

* Si waren an der Vergaangenheet frustréiert iwwer ofgeleent oder ignoréiert Patch-Ufroen.

* Si maachen sech Suergen iwwer den Zäitopwand fir de ganze Prozess.

Dat si verständlech Hürden, déi ech gär ofbaue géif. Méi allgemeng hunn ech zwou Ziler mat dësem Guide.

Éischtens hoffen ech, dat gemeinsamt Wëssen ze fërderen, dat Open-Source-Software duerstellt. Besonnesch wann Dir an gréissere Ëmfeld schafft oder fréi Notzer vu villverspriechenden neien Technologien sidd, hutt Dir eng super Geleeënheet, Problemer a Verbesserungsberäicher ze erkennen, déi jidderengem zegutt kënne kommen.

Zweetens wëll ech e Playbook ubidden, wéi een dës Zort Aarbecht erfollegräich mécht, a festleeën, wat Dir erwaart kënnt an wat vun Iech erwaart gëtt. Ech hunn iwwer d'Joren u ville Projeten matgewierkt, meeschtens no dem Muster, e Stéck Code ze fannen, dat 95% vu mengem Problem léist, an déi 5% Differenz zeréckzebäizedroen. Ech hu mech och méi ausféierlech an enger eenzeger Open-Source-Communautéit engagéiert, OpenStack, wou ëffentlech Matarbecht a verdeelt Koordinatioun de Standard sinn.


## Schrëtt 0: Mat der Juristerei schwätzen

**Éier Dir soss eppes maacht, kritt d'Zoustëmmung vun Ärer Rechtsofdeelung.** Och wann Dir u engem Projet matwierkt, deen keng Contributor License Agreement (CLA) huet, sidd Dir verflicht, dofir ze suergen, datt Dir kee Risiko fir Är Firma oder Iech selwer derbäisetzt. Am Idealfall resultéiert dëst Gespréich an der Zoustëmmung, all gepréift CLAen z'ennerschreiwen; Company CLAs (CCLA), wa se vum Projet ënnerstëtzt ginn, kënnen et nei Memberen vun Ärem Team erméiglechen, Lizenzen selwer ze verwalten, a si si vill zukunftssécherer wéi individuell CLAen, déi un eng eenzeg Persoun gebonne sinn.

Dat kann e bëssen e schwéiere Kampf sinn, awer no menger Erfahrung ass et haaptsächlech e Kampf géint d'Zäit. Dir braucht vläicht e bëssen Gedold, fir all Bedeelegten duerch de Business Case fir de Retour un Open Source an all méiglech Risiken ze féieren. Ech stëtzen mech meeschtens op dëst Argument:

* Mir benotzen aktuell Open-Source-System X, an et bréngt Geschäftswäert duerch Fäegkeeten a Käschteneffizienz, d.h. et ass normalerweis gratis—„wéi a Béier“.

* Awer et kann e puer nei Geschäftsfäll net ouni Ännerung handhaben.

* Den Opwand fir d'Ännerung ass kleng am Verglach zum Ëmgoe vun der Aschränkung.

* Mir mussen eisen proprietäre Code net verëffentlechen a wäerten dat och net maachen.

* Den Code privat unzepassen (Forken) bréngt laangfristeg Wartungslaascht a erhéicht d'Risiko. Et ass wahrscheinlech, dass X an Zukunft esou geännert gëtt, dass eis Upassunge wesentlech iwwerschafft musse ginn an eis dofir bei Sécherheetsupdates blockéieren.

* Den Code ëffentlech unzepassen reduzéiert dëst Risiko a kann (besonnesch wann X an der Branche bekannt ass) souguer nei Talenter unzéien, well d'Firma méi siichtbar gëtt.

* Zu X bäizedroen ass also am beschten Interêt vum Betrib.

**Ech hunn nach ni gesinn, datt dëst Argument bei genuch Motivatioun feelgeschloen ass.** Awer ech si sécher, et gëtt Ausnamen. Eng Saach, un déi een denke soll: Dir argumentéiert net dofir, d'Aarbecht tatsächlech ze maachen oder den Zäitopwand oder de Return on Investment ze schätzen; Dir maacht e Plaidoyer fir d'Optioun. Dir sollt awer virbereet sinn, konkret Beispiller ze ginn, wéi eng Zort Bäiträg Dir kéint maachen.

## Schrëtt 1: Sech en Iwwerbléck verschaffen

**Ech gesinn dacks, dass Entwécklerinnen an Entwéckler dëse Schrëtt iwwersprangen an direkt e Patch aschécken.** Dat kann zu Frustratioun bei Iech an de Maintainer féieren. Wann een séier de definéierte Bäitragsprozess kuckt an sech an d'Schong vun de Maintainer setzt, verhënnert dat dacks dës Problemer.

**Wat ass de Bäitragsprozess?** Musst Dir fir d'éischt eng CLA ennerschreiwen? Sinn Pull Requests um Repo wëllkomm? Kënnt Dir Beispiller vu Bäiträg vun baussen fannen? Wéi hunn d'Maintainer op d'Bäitragsufro reagéiert? Kënnt Dir doraus eppes léieren?

**Wéi aktiv sinn d'Maintainer?** Kucken si deeglech Patchen duerch, oder schéngt et méi sporadesch? Kënnt Dir Muster erkennen, wéi a wéini si op Ufroe reagéieren? Gëtt et e gedeelt Maintainer-Modell oder een eenzege Besëtzer? Wann et gedeelt ass, wien schéngt rezent am aktivsten ze sinn?

**Wéi laang dauert dat realistesch?** Wéi grouss ass d'Latenz tëscht dem Zäitpunkt, wou e Pull Request opgemaach gëtt, a sengem Merge? Wéi vill dovun ass d'Waarden op den Auteur vum Patch am Verglach zum Feedback vun de Maintainer? Wéi vill Patchen mengt Dir, brauch Dir, a musse si serieel gemaach ginn? Doraus kritt een normalerweis eng ongeféier Schätzung, awer ech hunn och eng Heuristik: rechent mat zwou Wochen bis engem Mount, bis e Bugfix landt, an dräi Méint bis engem Joer fir gréisser Feature-Aarbecht. Vill dovun hänkt dovun of, wéi vill vun Ärer Opmierksamkeet Dir dem Prozess gitt.

## Schrëtt 2: D'Zoustëmmung vun de Maintainer kréien

**Fir kleng Ännerunge kënnt Dir dëse Schrëtt normalerweis iwwersprangen.** Awer wann Dir iwwerleet, bedeitend Ännerungen um Codebase ze maachen, mécht Zäit hei investéieren de ganze Prozess vill méi glatt. Äert Zil ass et, op d'mannst ee Maintainer ze fannen, dee Är Ännerung ënnerstëtzt.

**Hellt d'Maintainer do of, wou si sinn.** Hunn si e Slack-Channel, deen si benotzen, fir Ännerungen ze koordinéieren an Infoen ze deelen? Eng zweewöchentlech Special-Interest-Group-Reunioun (SIG)? Eng Mailinglëscht? Fannt eraus, wat hir bevorzugte Kommunikatiounsmethod ass, an stellt Iech dann vir. Gitt e bëssen Hannergrond, wien Dir sidd a firwat Dir um Bäitrag zum Projet interesséiert sidd, a wéi ee Problem Dir wëllt léisen.

**Follegt dem formelle Virschlagsprozess.** Wann de Projet e Virschlagssystem benotzt (z.B. de Kubernetes Enhancement Proposal [KEP]), léiert, wéi een e Virschlag aschéckt. Dir kënnt entweder mat de Maintainer schwätzen, éier Dir e Virschlag maacht, oder si informéieren, nodeems Dir de Virschlag agereecht hutt. Ech mengen nach ëmmer, e „waarmen Iwwerdroung“ ass hei wichteg, also perséinlech bei de Maintainer unzeklappen, fir hinnen ze soen, dass Dir fir eng Diskussioun oppen sidd an et eescht mengt, de Prozess vun engem bedeitende Bäitrag unzegoen.

**Eenegt Iech iwwer de Scope a haalt e Paper Trail.** Wann Dir an Äre Gespréicher mat de Maintainer eng Eenegung doriwwer erreecht, wat de Scope vun Ärem Bäitrag ass, an, wichteg, wat als ausserhalb vum Scope ugesi ka ginn, suergt dofir, dat iergendwou ëffentlech opzeschreiwen. Dat kann hëllefräich sinn, fir anere Maintainer, déi d'Aarbecht méi spéit nokucken, Kontext ze ginn. Allgemeng sollt dës Informatioun och an engem Virschlagsdokument stoen, wann et dee Prozess gëtt, awer anere Records sinn trotzdem nëtzlech.

## Schrëtt 3: D'Aarbecht maachen

**Hutt keng Angscht virum Forken.** E puer Leit zécken beim Wuert „Fork“. Ech perséinlech forken de Projet ëmmer, wann ech u Open-Source-Bäiträg schaffen, maachen d'Patchen do an notzen de Fork eng Zäit laang intern. Dir maacht en Trade-off tëscht Liwwergeschwindegkeet (Äre Patch direkt notzen) a Wartungslaascht (Äre Fork duerch Upgrades mat ze droen); an de Workplazen, wou ech geschafft hunn, huet dat Éischt normalerweis dat Zweet iwwerwonnen, jee nodeem, wéi dacks Dir erwaart, Upstream-Ännerungen anzezéien. Intern ze forken léisst Iech och Är Ännerungen an engem richtegen Ëmfeld battle-testen, éier Dir d'Patchen Upstream aschéckt. Ech fannen dacks sou Bugs, oder kann falsch Annahmen doriwwer korrigéieren, wéi eppes an der Praxis funktionéiert.

**Schafft vun Ärem spezifesche gewënschten Resultat ausgoend zeréck.** Probéiert e generesche Mechanismus ze fannen, dee hëlleft, dat Resultat (a vläicht anerer) z'erreechen. Zum Beispill wollt ech an dësem ale webpack-Patch eng Method hunn, fir e Git-Commit-SHA an den Numm vu Fichieren ze setzen, déi vu webpack gebaut ginn. Amplaz dëse Fall explizit ze codéieren, hunn ech eng Method virgeschloen, fir Plugins ze erméiglechen, Ënnerstëtzung fir nei Platzhaldere vu Fichiersnumm-Mustere bäizestellen. Dat huet et mir erlaabt, meng Bedierfnesser an engem separate Plugin ze handhaben, a schéngt iwwer d'Joren och anerer nëtzlech gewiescht ze sinn.

**Füügt Tester derbäi.** Wann Dir e Bug an engem Code fonnt hutt, bedeit dat wahrscheinlech, datt et keen zefriddestellenden Test fir dat Verhalen gouf. Füügt en Test derbäi, deen ouni Äre Patch feelschléit a mat Ärem Patch erfollegräich ass. Wann Dir nei Fonctionalitéit derbäisetzt, suergt fir eng gutt Ofdeckung. D'Maintainer sinn um Enn fir Bugs an Ärem Code verantwortlech, an Är Aufgab ass et, dës Laascht esou vill wéi méiglech ze reduzéieren. Heiansdo gëtt et net déi passend Test-Infrastruktur, fir d'Tester auszedrécken, déi Dir braucht. An deem Fall frot bei de Maintainer no hirer Meenung, wéi een virgoe soll; dacks sinn si domat averstanen, mat manner Testofdeckung ze liewen, well si drun schaffen, eng generesch Léisung ze fannen, fir deen Aspekt vum Code ze testen.

**Haalt all Patch bei enger atomarer Ännerung.** D'Definitioun vun „Ännerung“ ass hei Interpretatiounssaach. Wann Dir ausféierlech an engem Open-Source-Projet schafft an eng grouss Feature ëmsetzt, déi vill Beräicher vum Code beréiert, sollt Dir wahrscheinlech all Stéck vun der Ëmsetzung an e Patch opdeelen, deen en Ënnerdeel vum Codebase unzielt. Dat funktionéiert am beschten, wann de méi breede Kontext vun Ärer Aarbecht bekannt a formell verfollegt gëtt; net all Projeten hunn dës Infrastruktur. Ech halen meng Patchen gären op e kléngt Scope begrenzt, fir de Kontext-Overhead fir de Reviewer ze minimiséieren. Zum Beispill hunn ech beim Schaffen un enger gréisserer Feature fir d'éischt eng (zimlech grouss) Refactoring identifizéiert, déi d'Ëmsetzung vun der Feature méi einfach gemaach huet. Ech hunn een Patch fir dës Ännerung ofginn, an dann een Patch fir déi minimal Feature-Ëmsetzung.

**Wann Är atomar Ännerung ëmmer nach grouss ass, deelt se a iterativ Commits op.** Am leschte Beispill-Patch hunn ech se a verschidde Commits opgedeelt, fir et méi einfach ze maachen, se ze reviewen an de Gedankegang ze gesinn. Ech hätt dës Commits a getrennte Pull Requests opdeele kënnen, awer et huet mir geschéngt, de kognitive Overhead (fir d'Reviewer) ze reduzéieren, wann alles an engem eenzege Pull Request war, op deen een sech bezéie an deen een iteréiere konnt. Dir kënnt se herno ëmmer nach a getrennte Ufroen opdeelen, wann Dir d'Commits esou strukturéiert hutt.

**Haalt d'Refactoring op e Minimum.** Dir kënnt versicht ginn, aner Beräicher vum Code „opzeraumen“, déi net spezifesch mat Ärem Code verbonne sinn. Et ka schwéier sinn, awer Dir sollt probéieren, dësen Impulsen net nozegi. All onnéideg Refactoring, besonnesch wann et ëm d'Liesbarkeet oder de Stil vum Code geet, erhéicht d'Aarbecht, déi de Reviewer muss maachen, a stéiert d'Message vun deem, wat Dir mat Ärem Patch tatsächlech erreeche wëllt. Reduzéiert d'Refactoring op dat, wat néideg ass, fir Är Ännerung méiglech ze maachen. Méi spéit kënnt Dir zeréckkommen an d'Refactoring maachen, wann Dir wëllt. Patch-Ufroen sinn och eng gutt Geleeënheet, d'Maintainer ze froen, wéi si zu enger sou Refactoring an Zukunft stinn, sou datt Dir fréi eng Zoustëmmung kritt.

**Behält d'Réckwärtskompatibilitéit.** Open-Source-Projete ginn breet benotzt, an Dir kënnt net all d'Weeër wëssen, op déi se haut benotzt ginn. Dir sidd wahrscheinlech scho mol vun enger Bibliothéik ugefuerene ginn, déi Standardverhalen oder hir API-Uewerfläch geännert huet, ouni eng Major-Versioun. Major-Versioune sinn grouss Schrëtt fir e Open-Source-Codebase, a wann Dir Är Ännerung un e Breaking-Change-Release bannt, erhéicht dat d'Latenz, bis Är Ännerung verfügbar ass, drastesch. Suergt dofir dofir, dass wat och ëmmer Dir maacht, bestoend Verhalen net briecht.

## Schrëtt 4: Déi aner Aarbecht maachen

**Schreift gutt Dokumentatioun.** Dir sollt Dokumentatioun fir all nei Fäegkeeten schreiwen, déi Dir dem Projet derbäisetzt. Heiansdo musst Dir en ganz neie Beräich vun der Dokumentatioun derbäisetzen! Ech mengen net, ech muss fir d'Virdeeler vun der Dokumentatioun argumentéieren, an dofir, wéi frustréierend et ka sinn, wann Dokumentatioun stark feelt. Wann dëst eng Aufgab ass, déi Iech besonnesch schwéier fällt, vermudden ech, dass LLMs haut zimlech gutt sinn, Dokumentatioun ze schreiwen, a e gudden Tool kéinte sinn, fir zesummenzefaassen, wéi eng Feature funktionéiert, an enger méi verdaubarer Form. Ech hunn dat selwer nach net probéiert a schreiwen nach ëmmer all Dokumentatioun vun Hand.

**Beispiller sinn och Dokumentatioun.** Normalerweis ass d'technesch Dokumentatioun fir Open-Source-Code vun der „technescher Referenz“-Zort. Awer dat ass nëmmen eng Zort Dokumentatioun. Beispiller ginn dem Ganzen méi e „How-to“-Charakter, an heiansdo ass Weisen wierklech besser wéi Soen. Wann Dir dem Code eng weider Feature derbäisetzt, sollt Dir e puer Beispiller ginn, wéi een se benotzt.

## Schrëtt 5: D'Ziellinn

**Gitt proaktiv op d'Maintainer duer.** Notzt déi Kanäl a Verbindungen, déi Dir a Schrëtt 2 opgebaut hutt, wann et eng méi grouss Ännerung ass. Maintainer wëllen Är Ännerung vläicht formell als Deel vun hire Prozesser diskutéieren, an e Hiweis, datt Äre Patch prett fir de Review ass, kann hinnen hëllefen, erauszefannen, wéi se en prioritiséieren. Bei méi klenge Ännerunge maachen ech dat normalerweis net, well ech et e bëssen nervend fannen, Maintainer einfach unzepingen fir eppes, iwwer dat si am Fong scho vun der Patch-Ufro selwer informéiert goufen.

**Fragt héiflech reegelméisseg no, fir d'Siichtbarkeet ze erhéijen.** Wann ech Schwieregkeeten hunn, Aen op eng Patch-Ufro ze kréien, waarden ech normalerweis eng oder zwou Wochen an pinge dann nett e puer Maintainer un a froen se, w.e.g. e Bléck op de Patch ze werfen, oder ob et soss eppes gëtt, wat ech soll maachen. Wann dat net beim éischte Mol funktionéiert, maachen ech et nach eng Kéier an enger weiderer Woch oder sou. Wann e Mount oder sou vergeet, fänken ech u, méi kreativ ze ginn a kucken, ob ech si iwwer en anere passenden ëffentleche sozialen Kanal erreeche kann. Sidd ëmmer héiflech, a sidd definitiv ni opdringlech; och wann Dir mengt, Dir hëlleft dem Projet, huelt Dir och d'Zäit an d'Opmierksamkeet vun de Maintainer.

**Soubal Dir d'Opmierksamkeet vun de Maintainer kritt, gitt direkt an Aktioun.** Besonnesch bei méi grousse Ufroen: wann Dir e First-Pass-Review vun Ärem Code kritt, probéiert bannent engem Dag oder sou op de Feedback ze reagéieren. Dat hält d'Patch-Gespréich fir jiddereen zimlech frësch. De Maintainer huet gréisstendeels Zäit investéiert, fir Kontext iwwer Är Aarbecht opzebauen, andeems en Äre Code gepréift huet, an no menger Erfahrung schätze si séier Nofollegen op Kommentarer. Dat kann schwéier auszebalancéieren sinn, jee nodeems, wéi Är eegen Aarbechtsverflichtunge sinn. Ech probéieren Erwaardungen ze setzen, datt wann e Patch an de leschte Phase ass, ech e bëssen Aarbechtszäit als Puffer reservéiert hunn.

## Schrëtt 6: Ofschléissen

**Wann Dir et bis heihinner gepackt hutt, gouf Äre Patch ugeholl!** Et ass ëmmer e super Gefill (vun Erliichterung?), wann een de Merge erfollegräich ofgeschloss gesäit. Dat geschitt net ëmmer—ech hunn e puer Pull Requests, déi scho Joren do lafen an en Trëppelen vu traurege „+1“-Kommentarer sammelen. Als pragmatesche Matwierker ass dat net esou schlëmm, well et normalerweis weist, datt de Code eng niddereg Entwécklungsrate huet an et dofir net vill Aarbecht ass, säin eegene Fork ze ënnerhalen.

**Bedankt Iech bei de Maintainer, déi Äre Code gepréift hunn.** Maintainer ze sinn ass dacks eng ondankbar Aufgab, dofir fannen ech, e sincere Merci geet wäit. Ech léiere vill aus Code-Reviews mat Open-Source-Maintainer a gesinn dat als Kaddo. Dir kënnt einfach e Merci an Ärem Patch-Gespréich hannerloossen, oder direkt Kontakt opholen, wat och ëmmer passender schéngt, jee no Ärer bisheriger Kommunikatioun mat hinnen.

**Reduzéiert Äre Bus-Facteur.** Hutt Dir u enger méi laanger Rei vu verbonne Fonctiounen ugefaang? Wann jo, suergt dofir, dass Dir kloer dokumentéiert, wat déi nächst Schrëtt fir d'Aarbecht sinn, iergendwou. Et kéint vill geschéien. Dir kéint an aner Aarbechtsverflichtungen invitéiert ginn, déi Är ganz Opmierksamkeet kréien, Dir kéint entlooss ginn, Är Firma kéint d'Software, déi Dir gepatcht hutt, iwwerhaapt net méi notzen. Trotzdem kéint iergendeen méi spéit kommen, fir fäerdeg ze maachen, wat Dir ugefaang hutt. Et sollt méiglech sinn, dat ouni Är Bedeelegung ze maachen.

**Hëlt Är Patchen intern zeréck.** Wann Dir un engem private Fork vum Code geschafft hutt, schafft drun, Är Ännerungen zeréck an Äre Fork ze bréngen. Vläicht hutt Dir et souguer méiglech gemaach, Äre Fork ganz net méi ze benotzen!
