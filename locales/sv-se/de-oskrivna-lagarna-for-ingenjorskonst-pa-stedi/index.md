# De oskrivna lagarna för ingenjörskonst på Stedi

Det här dokumentet fångar hörnstenarna i Stedis ingenjörskultur. Som en följd av
ramverket kan produktutvecklingen ibland tvärstanna. Själva arbetet kan vara
tjatigt och frustrerande. Framsteg kan ta många gånger längre tid än med andra
metoder.

Den påverkan är kortsiktig, oväsentlig och i slutändan irrelevant. Ramverket
stämmer överens med våra långsiktiga ambitioner; ingenting är viktigare än att
hålla en hög ribba inom dessa områden.

Det är skillnaden mellan principer och preferenser: principer är vad du gör
oavsett kostnad – allt annat är bara en preferens.

### Viktiga grundsatser

* Minimera långsiktigt operativt slit.

* Eliminera slöseri.

### Rutiner

Följande rutiner utgör den absoluta miniminivån som förväntas av alla team:

* Säkerhet är jobb noll.

  * Ingenting är viktigare än att säkra våra system.

* Prioritera jourberedskap.

  * Inför grundlig och pragmatisk övervakning och larm.

  * Utgångsnivån för varningar och larm förväntas vara noll.

  * Prioritera arbete för att åtgärda orsakerna till jourlarm framför allt annat
    utom säkerhet.

* Definiera all infrastruktur som kod.

  * Definiera all produktionsinfrastruktur som kod, från bygg- och
    driftsättningsflöden till driftpaneler.

  * Automatisera uppdateringar av beroenden och driftsättningar till produktion.

  * Håll alla beroenden uppdaterade i alla icke-arkiverade kodförråd.

  * Beroenden kan uppdateras enskilt eller i grupper, i realtid eller med viss
    fördröjning (av säkerhetsskäl eller för bekvämlighet), men processen måste
    vara automatiserad.

* Undersök tjänstemått, byggtider och infrastrukturkostnader.

  * Granska tjänstemått, byggtider och infrastrukturkostnader (både per
    förfrågan och total kostnad).

  * Målet är inte att strikt minimera dessa mått genom obegränsade investeringar
    med avtagande avkastning, utan att blottlägga brister i konfiguration eller
    implementation som orsakar onödigt slöseri.

* Dra fram smärtan.

  * När en tjänsts framtid är säkrad (det vill säga när den når eller snart
    når allmän tillgänglighet), dra fram tekniska problem som blir svårare med
    tiden (till exempel ändringar som inte är bakåtkompatibla och stora
    brister i arkitekturen).

### Rutiner för rutiner

”Bästa möjliga ansträngning” är verkningslöst – om ”bästa möjliga ansträngning”
vore allt som krävdes, skulle allt redan vara på plats!

Inför i stället mekanismer för ständiga förbättringar – i allmänhet:
förebyggande kontroller och/eller upptäckande kontroller där det är möjligt,
med en process för rotorsaksanalys vid alla undantag.

## Val av komponenter

I kampen mot entropi använder vi följande prioriteringsordning för
komponenttyper:

* Hanterade, ”serverlösa” byggstenar.

  * Använd hanterade, serverlösa (definierat som ”användningsbaserad prissättning
    med litet eller inget behov av kapacitetsplanering”) byggstenar så långt det
    är möjligt, även på bekostnad av funktionalitet.

  * Bland dessa hanterade tjänster, använd den byggsten på högsta nivån som
    passar användningsfallet.

* Öppen källkod och öppna standarder.

  * Där ingen lämplig hanterad tjänst finns, använd bibliotek med öppen källkod
    och anta öppna standarder så långt det är möjligt.

* Vår egen kod och våra egna format.

  * När alla andra alternativ är uttömda, bygg det själva.

### Urvalsramverk för komponentkällor

* Optimera för en sammanhängande uppsättning komponenter i stället för att välja
  det bästa i varje kategori, även när mer lockande eller populära alternativ
  finns.

* När du väljer en uppsättning komponenter, investera i ekosystem som växer
  kontinuerligt och byggs av snabbrörliga organisationer som delar Stedis
  filosofi. Nuvarande ekosystem är AWS (infrastruktur) och GitHub
  (källkodshantering, bygge och driftsättning).

* Inför nya ekosystem vid en tydlig gräns (till exempel GitHub för
  källkodshantering, bygge och driftsättning av kod; AWS för att köra koden), i
  stället för mitt i ett system. Till exempel skulle vi inte använda en databas
  hostad hos PlanetScale i en i övrigt helt AWS-baserad backend.

## Omstruktureringar

Vi hittar ofta mer lämpliga sätt att bygga något (det vill säga mer lämpliga
enligt ramverket ovan) efter att vi har börjat, eller efter att vi är klara. Till
exempel kan vi börja med att skriva vår egen kod, för att sedan inse att det vi
har skrivit liknar ett bibliotek med öppen källkod.

När omstruktureringen:

* blir enklare med tiden, väntar vi tills den blir enklare.

* blir svårare med tiden, gör vi den utan dröjsmål.

I allmänhet är ramverket vid en omstrukturering att fråga: om vi började om i
dag med allt vi vet nu, skulle vi bygga det på det nya sätt som vi överväger?
Om ja, blir det enklare eller svårare med tiden? Om du skulle bygga det på det
nya sättet och det blir svårare med tiden, gör det nu.

Med det sagt är storskaliga laterala migreringar (flytta rakt av, vilket ger en
funktionellt likvärdig kundupplevelse) extremt kostsamma. Vi försöker undvika
dem när det är möjligt.


## Kommunikation


### Att diskutera kompromisser

Som alla angreppssätt för att bygga programvara har Stedis angreppssätt många
kompromisser – bland annat, men verkligen inte enbart:

* Hanterade tjänster, bibliotek med öppen källkod och öppna standarder har ofta
  branta inlärningskurvor och dålig dokumentation; de är ofta oflexibla och
  saknar funktionalitet.

* Hanterade tjänster är svårare att testa, långsammare att iterera mot och
  svårare att felsöka; de är dyra och har oförutsägbara färdplaner.

* Att underhålla infrastruktur som kod är tjatigt och smärtsamt.

* Automatiserade uppdateringar av beroenden är störande och felbenägna.

Dessa kompromisser dyker upp igen och igen; att räkna upp dem vid varje
tillfälle är störande och nedslående. Fokusera i stället diskussionerna på
åtgärder. Till exempel:

* ”Eftersom den här hanterade tjänsten är svår att enhetstesta, låt oss ta fram
  en plan för hur vi kan leverera med trygghet.”

* ”Eftersom återkopplingsslingan för driftsättning i molnet är långsammare än
  lokal utveckling bör vi investera i verktyg som snabbar upp den.”

* ”Dokumentationen i det här AWS-biblioteket är knapphändig och föråldrad, så
  låt oss se till att vi bidrar tillbaka tidigt och ofta innan vi tappar
  sammanhanget.”

* ”Den här AWS-tjänsten stöder inte en funktion som vi kommer att vilja ha
  längre fram, så låt oss boka ett möte med AWS produktchef för att se om den
  finns på deras färdplan innan vi bygger den själva.”

### Att diskutera hinder

Tekniken utvecklas snabbt. Alla funktioner vi använder i dag fanns inte
någon gång; funktioner som inte finns i dag kan finnas i morgon. Viktigast av
allt: funktioner som du tror inte finns i dag kanske redan finns.

När du stöter på ett hinder eller en uppenbar återvändsgränd – till exempel när
det verkar som att en viss hanterad tjänst eller ett visst bibliotek inte kan
göra något – skilj mellan när du slutgiltigt har fastställt att något inte stöds
och när du har uttömt de idéer du har kommit på men inte slutgiltigt har bevisat
att det är omöjligt.

Med andra ord: ”frånvaro av bevis” är inte ”bevis på frånvaro”. Felaktiga
slutsatser om omöjligheter är extremt kostsamma för oss, särskilt eftersom den
felaktiga slutsatsen i ett hörn av Stedi sprider sig till hela Stedi.

Något är slutgiltigt när du kan ge en länk till källdokumentation som bekräftar
att det inte är möjligt.

* Acceptabelt: ”En Lambda kan inte köra längre än 15 minuter – se dokumentation:
  Function timeout – 900 seconds (15 minutes).”

* Oacceptabelt: ”X-ray stöder inte spårning mellan konton [ingen källhänvisning].”

När du har provat ett antal saker men inte fått det att fungera är det inte
slutgiltigt.

* Acceptabelt: ”Jag har inte lyckats låsa ned den här AWS-resursen via en
  hyresgästsbegränsad roll. Så här har jag provat…”

* Oacceptabelt: ”Hyresgästsbegränsad IAM-åtkomst fungerar inte för detta.”

Om du har provat ett antal saker och inte fått något att fungera, skriv någonstans:
”Jag har inte lyckats få det här att fungera, och jag börjar få slut på
idéer/tid. Så här har jag provat…” Det snabbaste sättet att förlora
trovärdighet är att felaktigt och med auktoritet förklara att något inte är
möjligt utan att ha gjort jobbet som styrker det.

Å andra sidan, om du ser att något förklaras omöjligt utan stödjande
dokumentation, be om dokumentationen. Om du ser detta hända och inte ber om
underlaget har du sänkt vår ribba för teknisk noggrannhet.

### Skriftlig kommunikation

Vår princip ”Skriv ner viktiga saker” betyder inte ”dokumentera åtgärder som
redan har vidtagits”.

Skrivandets viktigaste funktion är som verktyg för tänkande. Det följer att
skrivande nästan alltid bör föregå handling, särskilt inom programvaruutveckling.

Paul Graham förklarade detta bra i en essä som jag har hämtat avsnitt ur nedan:

”Att skriva om något, även något du känner väl, visar dig oftast att du inte
kunde det så bra som du trodde. Att sätta ord på idéer är ett hårt prov.

När du väl publicerar något är konventionen att det du skrev var det du tänkte
innan du skrev det. Det här var dina idéer, och nu har du uttryckt dem. Men du
vet att det inte stämmer.

Det är inte bara att behöva binda sina idéer till specifika ord som gör
skrivandet så krävande. Det verkliga provet är att läsa vad du har skrivit. Du
måste låtsas vara en neutral läsare som inte vet något om vad som finns i ditt
huvud, bara vad du skrev.

Det kan finnas människor vars tankar är så perfekt formade att de flödar rakt
över i ord. Men jag har aldrig känt någon som kunde göra detta, och om jag mötte
någon som sa att de kunde skulle det verka som ett tecken på deras begränsningar
snarare än deras förmåga. Det är faktiskt en trop i filmer: killen som påstår
sig ha en plan för att göra något svårt, och som när han får följdfrågor knackar
sig i huvudet och säger ”Det är allt här uppe”. Alla som ser filmen vet vad det
betyder. I bästa fall är planen vag och ofullständig. Mycket troligt finns det
något oupptäckt fel som gör den helt ogiltig.

I exakt definierade områden går det att forma kompletta idéer i huvudet. Folk
kan spela schack i huvudet, till exempel. Och matematiker kan göra en del
matematik i huvudet, även om de inte verkar känna sig säkra på ett bevis över en
viss längd förrän de skriver ner det. Men detta verkar bara vara möjligt med
idéer som du kan uttrycka i ett formellt språk.

Anledningen till att jag har lagt så lång tid på att fastslå denna ganska
självklara poäng är att den leder till en annan som många kommer att finna
chockerande. Om det alltid gör idéer mer precisa och mer fullständiga att skriva
ner dem, då har ingen som inte har skrivit om ett ämne fullt formade idéer om
det. Och den som aldrig skriver har inga fullt formade idéer om något icke-trivialt.

Det känns för dem som om de har det, särskilt om de inte har för vana att
kritiskt granska sitt eget tänkande. Idéer kan kännas kompletta. Det är först
när du försöker sätta ord på dem som du upptäcker att de inte är det. Så om du
aldrig utsätter dina idéer för det provet kommer du inte bara aldrig att ha fullt
formade idéer, utan inte heller inse det.

Att sätta ord på idéer är verkligen ingen garanti för att de blir rätt. Långt
därifrån. Men även om det inte är ett tillräckligt villkor är det ett nödvändigt.”

Att skriva ett dokument är inte en slentrianmässig gest, och att be någon om ett
dokument om något är inte ett straff eller ett kontrollmedel. Att skriva ett
dokument är ett sätt att:

* lyfta fram krav och antaganden, och

* skapa tydlighet i resonemanget som härrör från dessa krav och antaganden.

Utan detta steg har vår programvara små utsikter att ge de resultat vi vill ha
på lång sikt.

Observera att ett dokument inte nödvändigtvis behöver ha formen av löpande text –
i vissa fall kan rätt format vara en föreslagen API-specifikation med
punktlistor över begränsningar, principer eller krav. Målet med ett dokument är
att konkretisera ditt tänkande och dela det med andra.

Som en sista tanke: alla behöver inte skriva dokument här. Vissa vill bara
utföra, och det finns gott om utrymme för det också – men om du bara vill
utföra kommer du att utföra planen, arkitekturen eller implementationen som
beskrivs i någon annans dokument. Vårt område är för komplext, och våra
ambitioner är för stora, för att bygga programvara på måfå.
