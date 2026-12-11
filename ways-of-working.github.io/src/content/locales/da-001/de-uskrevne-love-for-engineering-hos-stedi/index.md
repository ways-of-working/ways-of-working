# De uskrevne love for engineering hos Stedi

Dette dokument beskriver hjørnestenene i Stedis engineeringkultur. Som følge af
at følge rammeværket kan produktudviklingen nogle gange gå helt i stå. Selve
arbejdet kan være kedeligt og frustrerende. Fremdriften kan tage mange gange
længere tid, end den ville med andre metoder.

Denne effekt er kortvarig, uvæsentlig og i sidste ende irrelevant. Rammeværket
er i tråd med vores langsigtede ambitioner; intet er vigtigere end at fastholde
en høj standard på disse områder.

Det er forskellen på principper og præferencer: principper er det, du gør uanset
prisen – alt andet er blot en præference.

### Centrale grundsætninger

* Minimér langsigtet driftsmæssigt slid.

* Eliminér spild.

### Praksisser

Følgende praksisser er det absolutte minimum, som forventes af alle teams:

* Sikkerhed er job nummer nul.

  * Intet er vigtigere end at sikre vores systemer.

* Prioritér vagtberedskab.

  * Implementér grundig, pragmatisk alarmering.

  * Udgangspunktet for alerts og alarmer er, at der forventes nul.

  * Prioritér arbejde, der afhjælper årsagerne til alarmer, over alt andet bortset
    fra sikkerhed.

* Definér al infrastruktur som kode.

  * Definér al produktionsinfrastruktur som kode, fra bygge- og
    udrulningspipelines til driftsdashboards.

  * Automatisér opdateringer af afhængigheder og udrulninger til produktion.

  * Hold alle afhængigheder opdaterede i alle ikke-arkiverede repositories.

  * Afhængigheder kan opdateres enkeltvis eller i batches, i realtid eller med en
    vis forsinkelse (af hensyn til sikkerhed eller bekvemmelighed), men
    processen skal være automatiseret.

* Undersøg servicemetrikker, byggetider og infrastrukturomkostninger.

  * Gennemgå servicemetrikker, byggetider og infrastrukturomkostninger (både pr.
    forespørgsel og samlet forbrug).

  * Målet er ikke strengt at minimere disse metrikker gennem ubegrænsede
    investeringer med aftagende udbytte, men at afdække fejl i konfiguration
    eller implementering, der skaber unødvendigt spild.

* Tag smerten først.

  * Når en services fremtid er sikret (det vil sige, når den når eller snart
    når GA), så tag de tekniske problemer, der bliver sværere med tiden, først
    (f.eks. ændringer, der ikke er bagudkompatible, og større arkitektoniske
    mangler).

### Praksisser for praksisser

”Bedste indsats” er virkningsløst – hvis ”bedste indsats” var nok, ville alt
allerede være på plads!

Implementér i stedet mekanismer for løbende forbedring – generelt:
forebyggende kontroller og/eller opdagende kontroller, hvor det er muligt, med
en rodårsagsanalyse for enhver undtagelse.

## Valg af komponenter

I kampen mod entropi bruger vi følgende prioriteringsramme for komponenttyper:

* Administrerede, ”serverless” primitiver.

  * Brug administrerede, serverless primitiver (defineret som ”brugsbaseret
    prissætning med ringe eller ingen kapacitetsplanlægning”) så vidt muligt,
    selv på bekostning af funktionalitet.

  * Inden for disse administrerede servicemuligheder bruges den primitiv af
    højeste orden, der passer til det konkrete behov.

* Open source-biblioteker og åbne standarder.

  * Hvor der ikke kan findes en egnet administreret service, brug open
    source-biblioteker og anvend åbne standarder så vidt muligt.

* Vores egen kode og egne formater.

  * Når alle andre muligheder er udtømt, bygger vi det selv.

### Rammeværk for valg af komponentkilder

* Optimér for et sammenhængende sæt af komponenter frem for at vælge de bedste
  i hver kategori, selv når der findes mere overbevisende eller populære
  alternativer.

* Når du vælger et sæt komponenter, så investér i løbende selvforstærkende
  økosystemer bygget af hurtige organisationer, der er filosofisk på linje med
  Stedi. Nuværende økosystemer er AWS (infrastruktur) og GitHub
  (kildekodestyring, bygning og udrulning).

* Indfør nye økosystemer ved en tydelig grænse (f.eks. GitHub til
  kildekodestyring, bygning og udrulning af kode; AWS til at køre koden) frem
  for midt i et system. For eksempel ville vi ikke bruge en database hostet hos
  PlanetScale i en ellers helt AWS-baseret backend.

## Refaktoreringer

Vi finder ofte mere egnede måder at bygge noget på (det vil sige mere egnede
ifølge rammeværket ovenfor), efter at vi er begyndt, eller efter at vi er
færdige. For eksempel kan vi starte med at skrive vores egen kode, men senere
indse, at det, vi har skrevet, ligner et open source-bibliotek.

Når refaktoreringen:

* bliver lettere med tiden, venter vi, til den bliver lettere.

* bliver sværere med tiden, gør vi det uden forsinkelse.

Generelt er rammen for en refaktorering at spørge: hvis vi startede forfra i dag
med alt, hvad vi ved nu, ville vi så bygge det på den nye måde, vi overvejer? Hvis
ja, bliver det så lettere eller sværere med tiden? Hvis du ville bygge det på den
nye måde, og det bliver sværere med tiden, så gør det nu.

Når det er sagt, er store laterale migreringer (lift-and-shift, der giver en
funktionelt tilsvarende kundeoplevelse) ekstremt dyre. Vi forsøger at undgå dem,
når det er muligt.


## Kommunikation


### Drøftelse af afvejninger

Som alle tilgange til softwareudvikling har Stedis tilgang mange afvejninger –
herunder, men bestemt ikke begrænset til:

* Administrerede services, open source-biblioteker og åbne standarder har ofte
  stejle indlæringskurver og dårlig dokumentation; de er ofte ufleksible og
  mangler funktionalitet.

* Administrerede services er sværere at teste, langsommere at iterere mod og
  sværere at fejlsøge; de er dyre og har uforudsigelige roadmaps.

* Det er kedeligt og smertefuldt at vedligeholde infrastruktur som kode.

* Automatiske opdateringer af afhængigheder er distraherende og fejlbehæftede.

Disse samme afvejninger dukker op igen og igen; at opregne dem ved hvert
skæringspunkt er distraherende og demotiverende. Fokusér i stedet drøftelserne
på afhjælpning. For eksempel:

* ”Da denne administrerede service vil være svær at enhedsteste, så lad os lave
  en plan for, hvordan vi kan levere med tillid.”

* ”Da feedbackløkken ved cloud-udrulning er langsommere end lokal udvikling, bør
  vi investere i værktøjer, der gør den hurtigere.”

* ”Dokumentationen i dette AWS-bibliotek er sparsom og forældet, så lad os sørge
  for at bidrage tilbage tidligt og ofte, før vi mister konteksten.”

* ”Denne AWS-service understøtter ikke en funktion, som vi får brug for senere,
  så lad os booke et møde med AWS' produktchef for at se, om den er på deres
  roadmap, før vi bygger den selv.”

### Drøftelse af forhindringer

Teknologi udvikler sig hurtigt. Alle de funktioner og den funktionalitet, vi
bruger i dag, fandtes på et tidspunkt ikke; funktioner, der ikke findes i dag,
findes måske i morgen. Vigtigst af alt kan funktioner, som du tror ikke findes i
dag, allerede eksistere.

Når du rammer en forhindring eller en tilsyneladende blindgyde – for eksempel
når det ser ud til, at en bestemt administreret service eller et bestemt
bibliotek ikke kan noget bestemt – så skeln mellem, at du endegyldigt har
fastslået, at noget ikke understøttes, og at du har udtømt de idéer, du selv
har fået, uden endegyldigt at have bevist, at det ikke er muligt.

Med andre ord: ”Mangel på bevis” er ikke ”bevis på mangel.” Falske
konstateringer af umuligheder er ekstremt dyre for os, især fordi den falske
konstatering i én krog af Stedi spreder sig til hele Stedi.

Noget er endegyldigt, når du kan give et link til kildedokumentation, der
bekræfter, at det ikke er muligt.

* Acceptabelt: ”En Lambda kan ikke køre i mere end 15 minutter – se
  dokumentationen: Function timeout – 900 seconds (15 minutes).”

* Uacceptabelt: ”X-ray understøtter ikke tracing på tværs af konti [ingen
  henvisning].”

Når du har prøvet en række ting, men ikke har kunnet få det til at virke, er det
ikke endegyldigt.

* Acceptabelt: ”Jeg har ikke kunnet låse denne AWS-ressource ned via en
  tenant-afgrænset rolle. Her er, hvad jeg har prøvet…”

* Uacceptabelt: ”Tenant-afgrænset IAM-adgang vil ikke virke til dette.”

Hvis du har prøvet en række ting og ikke har kunnet få noget til at virke, så
skriv et sted: ”Jeg har ikke kunnet få dette til at virke, og jeg er ved at
løbe tør for idéer/tid. Her er, hvad jeg har prøvet…” Den hurtigste måde at
miste troværdighed på her er falskeligt og autoritativt at erklære, at noget
ikke er muligt, uden at have gjort arbejdet for at underbygge det.

Omvendt, hvis du ser noget erklæret umuligt uden understøttende dokumentation, så
bed om dokumentationen. Hvis du ser det ske og undlader at bede om arbejdet, der
underbygger det, har du sænket vores standard for teknisk grundighed.

###     Skriftlig kommunikation

Vores standard ”Skriv vigtige ting ned” betyder ikke ”registrér handlinger, der
allerede er udført.”

Skrivningens vigtigste funktion er som redskab til at tænke. Det følger heraf,
at skrivning næsten altid bør komme før handling, især i softwareudvikling.

Paul Graham forklarede dette fint i et essay, som jeg har hentet passager fra
nedenfor:

”At skrive om noget, selv noget man kender godt, viser som regel, at man ikke
kendte det så godt, som man troede. At sætte ord på idéer er en hård prøve.

Når man først har udgivet noget, er konventionen, at det, man skrev, var det,
man mente, før man skrev det. Det var ens idéer, og nu har man udtrykt dem. Men
man ved, at det ikke er sandt.

Det er ikke kun nødvendigheden af at fastlægge sine idéer i bestemte ord, der
gør skrivning så krævende. Den egentlige prøve er at læse det, man har skrevet.
Man må lade som om, man er en neutral læser, der intet ved om det, der er i éns
hoved, kun om det, man skrev.

Der findes måske mennesker, hvis tanker er så perfekt formede, at de blot
strømmer direkte over i ord. Men jeg har aldrig kendt nogen, der kunne det, og
hvis jeg mødte en, der sagde, at de kunne, ville det forekomme mig at være tegn
på deres begrænsninger snarere end deres evner. Det er faktisk en trope i film:
fyren, der påstår at have en plan for at gøre noget svært, og som, når han
spørges nærmere ud, banker sig på hovedet og siger ”Det hele er heroppe.” Alle,
der ser filmen, ved, hvad det betyder. I bedste fald er planen vag og ufuldstændig.
Meget sandsynligt er der en uopdaget fejl, der gør den fuldstændig ugyldig.

I præcist definerede områder er det muligt at danne fuldstændige idéer i sit
hoved. Folk kan for eksempel spille skak i hovedet. Og matematikere kan lave en
del matematik i hovedet, selv om de ikke synes at føle sig sikre på et bevis
over en vis længde, før de skriver det ned. Men det synes kun muligt med idéer,
der kan udtrykkes i et formelt sprog.

Grunden til, at jeg har brugt så lang tid på at fastslå dette ret åbenlyse
punkt, er, at det fører til et andet, som mange vil finde chokerende. Hvis det
at skrive sine idéer ned altid gør dem mere præcise og mere komplette, så har
ingen, der ikke har skrevet om et emne, fuldt udformede idéer om det. Og den,
der aldrig skriver, har ingen fuldt udformede idéer om noget ikke-trivielt.

Det føles for dem, som om de har, især hvis de ikke har for vane kritisk at
granske deres egen tænkning. Idéer kan føles færdige. Det er først, når man
forsøger at sætte dem i ord, at man opdager, at de ikke er det. Så hvis man
aldrig udsætter sine idéer for den prøve, vil man ikke blot aldrig have fuldt
udformede idéer, men heller aldrig opdage det.

At sætte idéer i ord er bestemt ingen garanti for, at de er rigtige. Langt
fra. Men selv om det ikke er en tilstrækkelig betingelse, er det en nødvendig.”

At skrive et dokument er ikke en formel gestus, og at bede nogen om et dokument
om noget er ikke en straf eller et kontrolmiddel. At skrive et dokument er en
måde at:

* få krav og antagelser frem i lyset, og

* skabe klarhed i ræsonnementet, der udspringer af disse krav og antagelser.

Uden dette trin har vores software kun ringe håb om at levere de resultater, vi
ønsker på lang sigt.

Bemærk, at et dokument ikke nødvendigvis behøver at have form af prosa – i nogle
tilfælde kan det rette format til et dokument være en foreslået API-specifikation
med punktlister over begrænsninger, principper eller krav. Målet med et
dokument er at konkretisere din tænkning og dele den med andre.

Som en afsluttende tanke behøver ikke alle at skrive dokumenter her. Nogle vil
bare gerne udføre, og der er også god plads til det – men hvis du bare vil
udføre, vil du udføre på den plan, arkitektur eller implementering, der er
beskrevet i en andens dokument. Vores domæne er for komplekst, og vores
ambitioner er for store til, at vi kan bygge software på må og få.
