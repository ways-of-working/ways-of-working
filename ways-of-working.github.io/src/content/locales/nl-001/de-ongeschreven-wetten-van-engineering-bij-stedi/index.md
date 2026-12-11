# De ongeschreven wetten van engineering bij Stedi

Dit document legt de hoekstenen van de engineeringcultuur van Stedi vast. Als gevolg van het volgen van dit raamwerk kan productontwikkeling soms abrupt tot stilstand komen. Het werk zelf kan vervelend en frustrerend zijn. Voortgang kan een veelvoud aan tijd kosten van wat andere methoden zouden vergen.

Deze impact is kortetermijn, onbeduidend en uiteindelijk irrelevant. Het raamwerk sluit aan bij onze ambities op lange termijn; niets is belangrijker dan een hoge lat aanhouden op deze punten.

Dat is het verschil tussen principes en voorkeuren: principes zijn wat je doet ongeacht de kosten - al het andere is slechts een voorkeur.

### Kernprincipes

* Minimaliseer operationeel gesloof op lange termijn.

* Elimineer verspilling.

### Praktijken

De volgende praktijken vormen de absolute minimumverwachting voor alle teams:

* Veiligheid is taak nul.

  * Niets is belangrijker dan het beveiligen van onze systemen.

* Geef prioriteit aan bereikbaarheid (on-call).

  * Implementeer grondige, pragmatische alerting en alarmering.

  * Het uitgangspunt voor alerts en alarmen is nul.

  * Geef werk om de oorzaken van pages te verhelpen voorrang boven alles, behalve beveiliging.

* Definieer alle infrastructuur als code.

  * Definieer alle productie-infrastructuur als code, van build- en deployment-pipelines tot operationele dashboards.

  * Automatiseer updates van afhankelijkheden en deployments naar productie.

  * Houd alle afhankelijkheden up-to-date in alle niet-gearchiveerde repositories.

  * Afhankelijkheden kunnen individueel of in batches worden bijgewerkt, in realtime of met enige vertraging (voor beveiliging of gemak), maar het proces moet geautomatiseerd zijn.

* Onderzoek servicemetrics, buildtijden en infrastructuurkosten.

  * Bekijk servicemetrics, buildtijden en infrastructuurkosten (zowel per verzoek als totale uitgaven).

  * Het doel is niet om deze metrics strikt te minimaliseren met onbegrensde investeringen met afnemende opbrengsten, maar om fouten in configuratie of implementatie aan het licht te brengen die onnodige verspilling veroorzaken.

* Haal pijn naar voren.

  * Als de toekomst van een service vaststaat (dat wil zeggen: wanneer die GA bereikt of binnenkort bereikt), haal dan technische problemen naar voren die in de loop van de tijd moeilijker worden (bijvoorbeeld niet-achterwaarts-compatibele wijzigingen of grote architectuurtekortkomingen).

### Praktijken voor praktijken

"Best effort" is niet effectief - als "best effort" voldoende was, zou alles al op orde zijn!

Implementeer in plaats daarvan mechanismen voor voortdurende verbetering - in het algemeen: preventieve en/of detectieve maatregelen waar mogelijk, met een oorzaakanalyseproces voor eventuele uitzonderingen.

## Componentkeuze

In de strijd tegen entropie gebruiken we het volgende prioriteringsraamwerk voor componenttypen:

* Beheerde, "serverless" bouwstenen.

  * Gebruik waar mogelijk beheerde, serverless bouwstenen (gedefinieerd als "gebruiksafhankelijke prijsstelling met weinig tot geen capaciteitsplanning"), zelfs ten koste van functionaliteit.

  * Gebruik binnen die beheerde service-opties de bouwsteen van de hoogste orde die bij een bepaalde use case past.

* Open-sourcebibliotheken en open standaarden.

  * Gebruik, waar geen geschikte beheerde service te vinden is, open-sourcebibliotheken en neem waar mogelijk open standaarden over.

* Onze eigen code en formaten.

  * Bouw het zelf wanneer alle andere opties zijn uitgeput.

### Selectieraamwerk voor componentbronnen

* Optimaliseer voor een samenhangende set componenten in plaats van best-in-class opties te kiezen, zelfs als er aantrekkelijkere of populairdere alternatieven bestaan.

* Investeer bij het kiezen van een set componenten in zichzelf voortdurend versterkende ecosystemen die zijn gebouwd door organisaties met hoge snelheid die filosofisch aansluiten bij Stedi. Huidige ecosystemen zijn onder meer AWS (infrastructuur) en GitHub (broncodebeheer, build en deployment).

* Introduceer nieuwe ecosystemen bij een duidelijke grens (bijvoorbeeld GitHub voor broncodebeheer, build en deployment van code; AWS voor het draaien van de code), in plaats van midden in een systeem. We zouden bijvoorbeeld geen database van PlanetScale gebruiken in een verder volledig op AWS gebaseerde backend.

## Refactors

We ontdekken vaak geschiktere manieren om iets te bouwen (dat wil zeggen: geschikter volgens het hierboven beschreven raamwerk) nadat we begonnen zijn, of nadat we klaar zijn. We kunnen bijvoorbeeld beginnen met het schrijven van onze eigen code, om later te beseffen dat wat we hebben geschreven lijkt op een open-sourcebibliotheek.

Wanneer de refactor:

* in de loop van de tijd makkelijker wordt, wachten we tot het makkelijker is.

* in de loop van de tijd moeilijker wordt, doen we het zonder uitstel.

In het algemeen is het raamwerk bij het overwegen van een refactor de vraag: als we vandaag opnieuw zouden beginnen met alles wat we nu weten, zouden we het dan op deze nieuwe manier bouwen? Zo ja, wordt het in de loop van de tijd makkelijker of moeilijker? Als je het op de nieuwe manier zou bouwen en het in de loop van de tijd moeilijker wordt, doe het dan nu.

Dat gezegd hebbende: grootschalige laterale migraties (lift-and-shift die leidt tot een functioneel gelijkwaardige klantervaring) zijn extreem kostbaar. We proberen die waar mogelijk te vermijden.


## Communicatie


### Afwegingen bespreken

Zoals elke aanpak voor het bouwen van software heeft de aanpak van Stedi veel afwegingen - waaronder, maar zeker niet beperkt tot:

* Beheerde services, open-sourcebibliotheken en open standaarden hebben vaak steile leercurves en slechte documentatie; ze zijn vaak onflexibel en missen functionaliteit.

* Beheerde services zijn moeilijker te testen, trager om tegen te itereren en moeilijker te diagnosticeren; ze zijn duur en hebben onvoorspelbare roadmaps.

* Infrastructuur als code onderhouden is vervelend en pijnlijk.

* Geautomatiseerde updates van afhankelijkheden leiden af en zijn foutgevoelig.

Dezelfde afwegingen komen steeds weer terug; ze bij elk beslismoment opsommen leidt af en werkt demotiverend. Richt de gesprekken in plaats daarvan op beperking van de nadelen. Bijvoorbeeld:

* "Omdat deze beheerde service moeilijk te unittesten is, laten we een plan bedenken om met vertrouwen op te leveren."

* "Omdat de feedbackloop van cloud-deployment trager is dan lokale ontwikkeling, moeten we investeren in tooling om dit te versnellen."

* "De documentatie van deze AWS-bibliotheek is schaars en verouderd, dus laten we zorgen dat we er vroeg en vaak aan bijdragen voordat we de context kwijtraken."

* "Deze AWS-service ondersteunt een functie die we later nodig hebben niet, dus laten we een gesprek inplannen met de AWS-PM om te zien of die op hun roadmap staat voordat we het zelf bouwen."

### Obstakels bespreken

Technologie evolueert snel. Alle functies en functionaliteit die we vandaag gebruiken bestonden ooit niet; functies en functionaliteit die vandaag niet bestaan, bestaan misschien morgen. Het allerbelangrijkste: functies en functionaliteit waarvan je denkt dat ze vandaag niet bestaan, bestaan misschien al.

Maak, wanneer je een obstakel of ogenschijnlijk doodlopend einde tegenkomt - bijvoorbeeld wanneer het lijkt alsof een bepaalde beheerde service of bibliotheek iets niet kan - onderscheid tussen wanneer je definitief hebt vastgesteld dat iets niet wordt ondersteund, en wanneer je alle ideeën hebt uitgeput die je zelf bedacht hebt maar niet definitief hebt bewezen dat het onmogelijk is.

Met andere woorden: "afwezigheid van bewijs" is niet hetzelfde als "bewijs van afwezigheid". Onterechte conclusies dat iets onmogelijk is, kosten ons extreem veel, vooral omdat de onterechte conclusie in één hoek van Stedi zich verspreidt naar heel Stedi.

Iets is definitief wanneer je een link kunt geven naar brondocumentatie die bevestigt dat het niet kan.

* Acceptabel: "Een Lambda kan niet langer dan 15 minuten draaien - zie documentatie: Function timeout - 900 seconden (15 minuten)."

* Onacceptabel: "X-ray ondersteunt geen cross-account traces [geen bronvermelding]."

Wanneer je een aantal dingen hebt geprobeerd maar het niet aan de praat kreeg, is dat niet definitief.

* Acceptabel: "Het is me niet gelukt om deze AWS-resource af te schermen via een tenant-scoped rol. Dit heb ik geprobeerd..."

* Onacceptabel: "Tenant-scoped IAM-toegang werkt hier niet voor."

Als je een aantal dingen hebt geprobeerd en iets niet aan de praat hebt gekregen, plaats dan ergens: "Het is me niet gelukt dit werkend te krijgen, en ik raak zonder ideeën/tijd. Dit heb ik geprobeerd..." De snelste manier om geloofwaardigheid te verliezen, is om ten onrechte en met gezag te verkondigen dat iets niet mogelijk is, zonder het werk te hebben gedaan om dat te onderbouwen.

Aan de andere kant: als je ziet dat iets als onmogelijk wordt bestempeld zonder onderbouwende documentatie, vraag dan om die documentatie. Als je dit ziet gebeuren en niet vraagt om het onderbouwende werk, heb je onze lat voor technische degelijkheid verlaagd.

### Schriftelijke communicatie

Onze standaard "Schrijf belangrijke dingen op" betekent niet "leg acties vast die al zijn uitgevoerd".

De belangrijkste functie van schrijven is dat het een denkgereedschap is. Daaruit volgt dat schrijven bijna altijd vóór de actie hoort te komen, vooral in softwareontwikkeling.

Paul Graham legde dit mooi uit in een essay waaruit ik hieronder passages heb overgenomen:

"Schrijven over iets, zelfs iets wat je goed kent, laat je meestal zien dat je het niet zo goed kende als je dacht. Ideeën onder woorden brengen is een strenge test.

Zodra je iets publiceert, is de conventie dat wat je schreef was wat je dacht voordat je het schreef. Dit waren jouw ideeën, en nu heb je ze uitgedrukt. Maar je weet dat dit niet waar is.

Het is niet alleen dat je je ideeën aan specifieke woorden moet binden dat schrijven zo veeleisend maakt. De echte test is het teruglezen van wat je hebt geschreven. Je moet doen alsof je een neutrale lezer bent die niets weet van wat er in jouw hoofd zit, alleen van wat je hebt geschreven.

Er bestaan misschien mensen wier gedachten zo perfect gevormd zijn dat ze rechtstreeks in woorden stromen. Maar ik heb nog nooit iemand gekend die dit kon, en als ik iemand zou ontmoeten die zei dat te kunnen, zou het eerder een teken zijn van zijn of haar beperkingen dan van zijn of haar vermogen. Dit is zelfs een cliché in films: de man die beweert een plan te hebben om iets moeilijks te doen, en die bij doorvragen op zijn hoofd tikt en zegt "Het zit allemaal hier boven." Iedereen die naar de film kijkt weet wat dat betekent. In het beste geval is het plan vaag en onvolledig. Heel waarschijnlijk zit er een onontdekte fout in die het volledig ongeldig maakt.

In nauwkeurig gedefinieerde domeinen is het mogelijk om complete ideeën in je hoofd te vormen. Mensen kunnen bijvoorbeeld in hun hoofd schaken. En wiskundigen kunnen een deel van de wiskunde in hun hoofd doen, al lijken ze zich niet zeker te voelen over een bewijs boven een bepaalde lengte tot ze het opschrijven. Maar dit lijkt alleen mogelijk met ideeën die je in een formele taal kunt uitdrukken.

De reden dat ik zo lang bezig ben geweest dit nogal voor de hand liggende punt vast te stellen, is dat het tot een ander punt leidt dat veel mensen schokkend zullen vinden. Als het opschrijven van je ideeën ze altijd preciezer en completer maakt, dan heeft niemand die niet over een onderwerp heeft geschreven er volledig gevormde ideeën over. En iemand die nooit schrijft, heeft nergens volledig gevormde ideeën over die niet triviaal zijn.

Het voelt voor hen alsof ze die wel hebben, zeker als ze niet gewend zijn hun eigen denken kritisch te onderzoeken. Ideeën kunnen compleet aanvoelen. Pas wanneer je ze in woorden probeert te vatten, ontdek je dat ze dat niet zijn. Dus als je je ideeën nooit aan die test onderwerpt, zul je niet alleen nooit volledig gevormde ideeën hebben, maar dat ook nooit beseffen.

Ideeën onder woorden brengen is zeker geen garantie dat ze juist zijn. Verre van dat. Maar hoewel het geen voldoende voorwaarde is, is het wel een noodzakelijke."

Een doc schrijven is geen vluchtig gebaar, en iemand om een doc over iets vragen is geen straf of controlemiddel. Een doc schrijven is een manier om:

* vereisten en aannames boven water te krijgen, en

* helderheid van redenering te bevorderen die uit die vereisten en aannames voortkomt.

Zonder deze stap heeft onze software weinig kans om op lange termijn de resultaten te leveren die we willen.

Let op: een doc hoeft niet per se uit lopende tekst te bestaan - in sommige gevallen kan het juiste formaat voor een doc een voorgestelde API-specificatie zijn met opsommingen van beperkingen, principes of vereisten. Het doel van een doc is om je denken tastbaar te maken en met anderen te delen.

Als laatste gedachte: niet iedereen hoeft hier docs te schrijven. Sommige mensen willen gewoon uitvoeren, en daar is ook volop ruimte voor - maar als je alleen wilt uitvoeren, voer je het plan, de architectuur of de implementatie uit die in het doc van iemand anders is beschreven. Ons domein is te complex, en onze ambities zijn te groot om software op goed geluk te bouwen.
