# De pragmatische open-sourcebijdrager

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Fragmenten, bewerkt om de focus te houden.

Inhoud:

* Stap 0: Praat met juridische zaken
* Stap 1: Verken het terrein
* Stap 2: Zorg voor steun van de maintainers
* Stap 3: Doe het werk
* Stap 4: Doe het andere werk
* Stap 5: De finish
* Stap 6: Rond het af

Ik heb soms het gevoel dat programmeurs in loondienst het repareren of uitbreiden van open-sourcecode uit de weg gaan door een combinatie van de volgende redenen:

* Ze denken dat het niet bij hun werk hoort.

* Hun werkgever vindt dat het niet bij hun werk hoort, en/of heeft de benodigde juridische infrastructuur en bereidheid niet.

* Ze hebben in het verleden frustratie ervaren door afgewezen of genegeerde patchverzoeken.

* Ze maken zich zorgen over de tijd die het hele proces kost.

Dit zijn begrijpelijke drempels, en ik wil ze graag slechten. Meer in het algemeen heb ik twee doelen met deze gids.

Ten eerste hoop ik het delen van kennis te stimuleren, want dat is waar open-sourcesoftware voor staat. Vooral als je in grootschalige omgevingen werkt of vroeg nieuwe veelbelovende technologieën toepast, heb je een mooie kans om problemen en verbeterpunten te signaleren waar iedereen baat bij heeft.

Ten tweede wil ik een draaiboek bieden voor hoe je dit werk succesvol doet, en duidelijk maken wat je kunt verwachten en wat er van je verwacht wordt. Ik heb de afgelopen jaren bijgedragen aan veel projecten, meestal volgens hetzelfde patroon: ik zoek code die 95% van mijn probleem oplost en lever de resterende 5% terug aan het project. Ook heb ik uitgebreider gewerkt in één open-sourcecommunity, OpenStack, waar publieke bijdragen en gedistribueerde coördinatie de norm zijn.


## Stap 0: Praat met juridische zaken

**Haal eerst goedkeuring van je afdeling juridische zaken, voordat je iets anders doet.** Ook als je bijdraagt aan een project zonder Contributor License Agreement (CLA) heb je de plicht ervoor te zorgen dat je geen risico toevoegt voor je bedrijf of jezelf. Idealiter levert dit gesprek goedkeuring op om gecontroleerde CLA's te ondertekenen. Bedrijfs-CLA's (CCLA), als het project ze ondersteunt, laten nieuwe teamleden zelf licenties regelen en zijn veel toekomstbestendiger dan individuele CLA's die aan één medewerker gekoppeld zijn.

Dit kan een flinke klim zijn, maar in mijn ervaring is het vooral een kwestie van tijd. Je hebt misschien geduld nodig om alle betrokkenen mee te nemen in de zakelijke onderbouwing voor bijdragen aan open source, en in de mogelijke risico's. Meestal gebruik ik het volgende betoog:

* We gebruiken nu open-sourcesysteem X, en dat levert zakelijke waarde op door zijn mogelijkheden en kostenefficiëntie, het is namelijk meestal gratis, "free as in beer".

* Toch kan het een nieuwe zakelijke toepassing niet aan zonder aanpassing.

* De aanpassing kost weinig moeite in vergelijking met het omzeilen van de beperking.

* We hoeven geen eigen code openbaar te maken en zullen dat ook niet doen.

* De code privé aanpassen (forken) brengt een langdurige onderhoudslast en extra risico met zich mee. Het is waarschijnlijk dat X in de toekomst zo verandert dat onze aanpassingen flink herwerkt moeten worden, en dat blokkeert ons bij het doorvoeren van beveiligingsupdates.

* De code openbaar aanpassen verkleint dit risico en kan (zeker als X bekend is in de branche) zelfs nieuw talent aantrekken doordat het bedrijf zichtbaarder wordt.

* Bijdragen aan X is dus in het belang van het bedrijf.

**Ik heb dit betoog nog nooit zien falen bij voldoende motivatie.** Maar er zijn vast uitzonderingen. Onthoud dat je niet pleit voor het daadwerkelijk uitvoeren van het werk, of voor een schatting van tijd of rendement; je pleit voor de mogelijkheid. Wees wel voorbereid om concrete voorbeelden te geven van het soort bijdragen dat je zou kunnen leveren.

## Stap 1: Verken het terrein

**Ik zie ontwikkelaars deze stap vaak overslaan en meteen een patch indienen.** Dat kan voor zowel jou als de maintainers tot frustratie leiden. Even kijken naar een eventueel vastgelegd bijdrageproces en jezelf in de positie van de maintainers verplaatsen voorkomt dit vaak.

**Wat is het bijdrageproces?** Moet je eerst een CLA ondertekenen? Zijn pull requests welkom in de repository? Kun je voorbeelden vinden van bijdragen van buitenaf? Hoe reageerden de maintainers op het bijdrageverzoek? Valt daar iets van te leren?

**Hoe actief zijn de maintainers?** Beoordelen ze dagelijks patches, of lijkt het meer sporadisch? Zie je patronen in hoe en wanneer ze op vragen reageren? Is er een gedeeld maintainersmodel of één eigenaar? Zo ja, wie lijkt de laatste tijd het actiefst?

**Hoe lang gaat dit realistisch duren?** Hoeveel tijd zit er tussen het openen van een pull request en het mergen ervan? Hoeveel daarvan is wachten op de auteur van de patch, en hoeveel op feedback van maintainers? Hoeveel patches denk je nodig te hebben, en moeten die na elkaar? Daarmee kom je meestal tot een grove schatting, maar ik hanteer ook een vuistregel: reken op twee weken tot een maand voor een bugfix en op drie maanden tot een jaar voor grote functionaliteit. Veel hangt ervan af hoeveel aandacht je aan het proces besteedt.

## Stap 2: Zorg voor steun van de maintainers

**Bij kleine wijzigingen kun je deze stap meestal overslaan.** Maar als je grote wijzigingen in de codebase overweegt, maakt tijd investeren hier het hele proces een stuk soepeler. Je doel is minstens één maintainer te vinden die je wijziging wil steunen.

**Zoek de maintainers op waar ze zitten.** Hebben ze een Slack-kanaal om wijzigingen te coördineren en informatie te delen? Een tweewekelijkse bijeenkomst van een special interest group (SIG)? Een mailinglijst? Zoek uit wat hun voorkeur heeft voor communicatie en stel jezelf daar voor. Vertel kort wie je bent, waarom je wilt bijdragen aan het project en welk probleem je wilt oplossen.

**Volg het formele voorstelproces.** Als het project een voorstelsysteem gebruikt (bijvoorbeeld het Kubernetes Enhancement Proposal [KEP]), zoek dan uit hoe je een voorstel indient. Je kunt de maintainers spreken voordat je een voorstel doet, of ze erover informeren nadat je het hebt ingediend. Ik vind een "warme overdracht" hier nog steeds belangrijk: neem persoonlijk contact op met de maintainers om te laten weten dat je openstaat voor discussie en het serieus meent met een grote bijdrage.

**Maak afspraken over de reikwijdte en houd een papieren spoor bij.** Als je in gesprekken met de maintainers overeenkomt wat de reikwijdte van je bijdrage is, en vooral wat daarbuiten valt, schrijf dat dan ergens openbaar op. Dat geeft context aan andere maintainers die het werk later beoordelen. Meestal hoort deze informatie ook in een voorsteldocument, als dat proces bestaat, maar extra vastlegging blijft nuttig.

## Stap 3: Doe het werk

**Wees niet bang om te forken.** Sommige mensen deinzen terug voor het woord "fork". Zelf fork ik het project altijd als ik aan open-sourcebijdragen werk, maak ik de patches daarin en gebruik ik de fork een tijdje intern. Je maakt een afweging tussen snelheid van oplevering (je patch direct benutten) en onderhoudslast (je fork meenemen door upgrades); op mijn werkplekken wint het eerste meestal van het tweede, afhankelijk van hoe vaak je wijzigingen van upstream verwacht binnen te halen. Intern forken laat je ook je wijzigingen beproeven in een echte omgeving voordat je de patches upstream indient. Zo vind ik vaak bugs, of kan ik verkeerde aannames over hoe iets in de praktijk werkt corrigeren.

**Werk terug vanuit je specifieke gewenste uitkomst.** Zoek een generiek mechanisme dat die uitkomst (en misschien andere) mogelijk maakt. In deze oude webpack-patch wilde ik bijvoorbeeld een Git-commit-SHA in de naam van door webpack gebouwde bestanden zetten. In plaats van dit specifieke geval uit te coderen, stelde ik een manier voor waarop plug-ins ondersteuning kunnen bieden voor nieuwe plaatsaanduidingen in bestandsnaampatronen. Zo kon ik mijn behoefte in een aparte plug-in afhandelen, en het blijkt door de jaren heen ook anderen van pas te zijn gekomen.

**Voeg tests toe.** Als je een bug in code hebt gevonden, betekent dat waarschijnlijk dat er geen goede test voor dat gedrag was. Voeg een test toe die faalt zonder je patch en slaagt met je patch. Voeg je nieuwe functionaliteit toe, zorg dan voor goede dekking. De maintainers zijn uiteindelijk verantwoordelijk voor bugs in jouw code, en jouw taak is die last zo veel mogelijk te verkleinen. Soms ontbreekt de testinfrastructuur om de benodigde tests uit te drukken. Vraag in dat geval de maintainers hoe je verder kunt; vaak vinden ze minder testdekking prima, omdat ze werken aan een generieke oplossing om dat deel van de code te testen.

**Houd elke patch bij één atomaire wijziging.** De definitie van "wijziging" is hier voor interpretatie vatbaar. Als je veel werkt in een open-sourceproject en een grote functie bouwt die op veel plekken in de code ingrijpt, splits je de implementatie waarschijnlijk op in patches die elk een deel van de codebase raken. Dat werkt het best als de bredere context van je werk bekend is en formeel wordt bijgehouden; niet elk project heeft die infrastructuur. Ik houd mijn patches graag klein om de contextlast voor de beoordelaar te beperken. Toen ik bijvoorbeeld aan een grotere functie werkte, bepaalde ik eerst één (vrij grote) refactoring die de implementatie makkelijker zou maken. Ik diende één patch in voor die wijziging, en daarna één patch voor de minimale implementatie van de functie.

**Is je atomaire wijziging nog steeds groot, splits haar dan in iteratieve commits.** In de laatstgenoemde voorbeeldpatch heb ik het in meerdere commits opgedeeld, zodat het makkelijker te beoordelen was en de gedachtegang zichtbaar werd. Ik had die commits in aparte pull requests kunnen zetten, maar het leek me de cognitieve last (voor de beoordelaars) te verlagen als alles in één pull request zat waarnaar verwezen en waarop herhaald kon worden. Met zo gestructureerde commits kun je het later altijd nog opsplitsen in aparte verzoeken.

**Beperk refactoring tot het minimum.** Je kunt in de verleiding komen om andere delen van de code "op te ruimen" die niet direct met jouw code te maken hebben. Het kan moeilijk zijn, maar probeer aan die neiging niet toe te geven. Onnodige refactoring, zeker op het gebied van leesbaarheid of opmaak, vergroot het werk van de beoordelaar en verstoort de boodschap van wat je met je patch wilt bereiken. Beperk refactoring tot wat nodig is om je wijziging mogelijk te maken. Later kun je terugkomen om de refactoring alsnog te doen. Patchverzoeken zijn ook een goede gelegenheid om de maintainers te vragen wat ze van zo'n refactoring in de toekomst vinden, zodat je alvast steun krijgt.

**Behoud achterwaartse compatibiliteit.** Open-sourceprojecten worden breed gebruikt en je kunt niet weten op welke manieren ze nu worden ingezet. Je hebt vast weleens last gehad van een bibliotheek die standaardgedrag of API-oppervlak veranderde zonder een nieuwe hoofdversie. Hoofdversies zijn grote stappen voor een open-sourcecodebase, en als je wijziging aan een release met brekende wijzigingen hangt, duurt het veel langer voordat ze beschikbaar komt. Zorg er dus voor dat wat je doet bestaand gedrag niet breekt.

## Stap 4: Doe het andere werk

**Schrijf goede documentatie.** Schrijf documentatie voor alle nieuwe mogelijkheden die je aan het project toevoegt. Soms moet je een compleet nieuw documentatiehoofdstuk toevoegen! Ik hoef de voordelen van documentatie vast niet te bepleiten, en ook niet hoe frustrerend het is als documentatie schromelijk ontbreekt. Als dit voor jou bijzonder lastig is, dan zijn LLM's tegenwoordig waarschijnlijk behoorlijk goed in het schrijven van documentatie en kunnen ze nuttig zijn om te beschrijven hoe een functie werkt in een toegankelijker formaat. Ik heb dat zelf nog niet geprobeerd en schrijf alle documentatie nog met de hand.

**Voorbeelden zijn ook documentatie.** Technische documentatie voor open-sourcecode is meestal van het type "technische referentie". Dat is echter maar één soort documentatie. Voorbeelden voegen meer een "hoe doe je dat"-karakter toe, en soms is laten zien echt beter dan vertellen. Voeg je een functie toe aan de code, geef dan ook voorbeelden van hoe je die gebruikt.

## Stap 5: De finish

**Neem proactief contact op met de maintainers.** Gebruik de kanalen en contacten die je in stap 2 hebt opgebouwd als het een grotere wijziging is. Maintainers willen je wijziging misschien formeel bespreken als onderdeel van hun eigen processen, en een seintje dat je patch klaar is voor beoordeling helpt ze te bepalen wat de prioriteit is. Bij kleinere wijzigingen doe ik dit meestal niet, want ik vind het wat irritant om maintainers te pingen over iets waarvan ze via het patchverzoek zelf al op de hoogte zijn gesteld.

**Vraag beleefd af en toe om aandacht.** Als ik moeite heb om iemand naar een patchverzoek te laten kijken, wacht ik meestal een week of twee en ping ik dan vriendelijk een paar maintainers met het verzoek even naar de patch te kijken, of te laten weten of ik nog iets moet doen. Werkt dat de eerste keer niet, dan doe ik het na ongeveer een week nog eens. Als er een maand of zo voorbij is, word ik creatiever en probeer ik ze te bereiken via een ander passend openbaar sociaal kanaal. Wees altijd beleefd en zeker nooit opdringerig; ook al denk je het project te helpen, je neemt wel de tijd en aandacht van maintainers in beslag.

**Zodra je de aandacht van de maintainers hebt, schiet in actie.** Zeker bij grotere verzoeken: als je een eerste beoordeling van je code krijgt, probeer dan binnen ongeveer een dag op de feedback te reageren. Zo blijft het gesprek over de patch voor iedereen vers. De maintainer heeft net tijd besteed aan het opbouwen van context over jouw werk door je code te beoordelen, en in mijn ervaring waarderen ze snelle opvolging van hun opmerkingen. Dit kan lastig te combineren zijn met je eigen werkverplichtingen. Ik probeer vooraf af te stemmen dat ik werktijd als buffer vrij moet hebben wanneer een patch in de eindfase zit.

## Stap 6: Rond het af

**Als je hier bent aangekomen, is je patch geaccepteerd!** Het is altijd een geweldig gevoel (van opluchting?) als je de merge succesvol ziet verlopen. Dat gebeurt niet altijd: ik heb pull requests die al jaren blijven liggen en een druppelend stroompje trieste "+1"-reacties verzamelen. Voor een pragmatische bijdrager is dat niet zo erg, want het wijst er meestal op dat de code weinig verandert en je eigen fork dus niet veel onderhoud vergt.

**Bedank de maintainers die je code hebben beoordeeld.** Maintainer zijn is vaak een ondankbare taak, dus een oprecht bedankje doet veel. Ik leer vaak veel van codebeoordelingen met open-sourcemaintainers en zie dat als een geschenk. Je kunt gewoon een bedankje achterlaten in het patchgesprek, of rechtstreeks contact opnemen, wat het best past bij jullie eerdere communicatie.

**Verklein je bus factor.** Ben je begonnen aan een langere reeks samenhangende functies? Zorg dan dat je duidelijk ergens vastlegt wat de volgende stappen van het werk zijn. Er kan van alles gebeuren. Je kunt andere werkverplichtingen krijgen die al je aandacht opeisen, je kunt ontslagen worden, je bedrijf kan stoppen met de software die je hebt gepatcht. Toch wil iemand later misschien afmaken wat jij begon. Dat moet kunnen zonder jouw betrokkenheid.

**Haal je patches terug naar intern.** Als je met een privé-fork van de code hebt gewerkt, zorg dan dat je wijzigingen weer in je fork terechtkomen. Misschien heb je het zelfs mogelijk gemaakt om je fork helemaal niet meer te gebruiken!
