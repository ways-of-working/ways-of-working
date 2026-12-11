# De uskrevne lovene for ingeniørarbeid hos Stedi

Dette dokumentet fanger hjørnesteinene i Stedis ingeniørkultur. Som følge av at
man følger rammeverket, kan produktutviklingen av og til bråstoppe. Selve
arbeidet kan være kjedelig og frustrerende. Fremgangen kan ta mange ganger så
lang tid som med andre metoder.

Denne virkningen er kortsiktig, uvesentlig og til syvende og sist uten
betydning. Rammeverket stemmer med de langsiktige ambisjonene våre; ingenting er
viktigere enn å holde en høy standard på disse områdene.

Det er forskjellen på prinsipper og preferanser: prinsipper er det du gjør
uansett hva det koster – alt annet er bare en preferanse.

### Bærende grunnsetninger

* Minimer det langsiktige driftsslitet.

* Fjern sløsing.

### Praksiser

Praksisene nedenfor er det absolutte minstekravet til alle team:

* Sikkerhet er oppgave null.

  * Ingenting er viktigere enn å sikre systemene våre.

* Prioriter vakten.

  * Innfør grundig og pragmatisk varsling og alarmering.

  * Utgangspunktet for alarmer og varsler forventes å være null.

  * Prioriter arbeid som demper årsakene til oppringninger, foran alt annet
    unntatt sikkerhet.

* Definer all infrastruktur som kode.

  * Definer all produksjonsinfrastruktur som kode, fra bygge- og
    utrullingsrørledninger til driftsdashbord.

  * Automatiser oppdatering av avhengigheter og utrulling til produksjon.

  * Hold alle avhengigheter oppdatert i alle lagre som ikke er arkivert.

  * Avhengigheter kan oppdateres enkeltvis eller i puljer, i sanntid eller med
    en viss forsinkelse (av hensyn til sikkerhet eller bekvemmelighet), men
    prosessen må være automatisert.

* Undersøk tjenestemålinger, byggetider og infrastrukturkostnader.

  * Gå gjennom tjenestemålinger, byggetider og infrastrukturkostnader (både per
    forespørsel og samlet).

  * Målet er ikke å minimere disse måltallene for enhver pris med ubegrensede
    investeringer med avtagende utbytte, men heller å avdekke feil i oppsett
    eller implementering som forårsaker unødvendig sløsing.

* Ta smerten tidlig.

  * Når en tjenestes framtid er sikret (altså når den har nådd eller snart når
    allmenn tilgjengelighet, GA), så ta tak tidlig i tekniske problemer som blir
    vanskeligere med tiden (f.eks. endringer som ikke er bakoverkompatible;
    store arkitektoniske mangler).

### Praksiser for praksisene

«Så godt vi kan» virker ikke – hvis «så godt vi kan» var alt som skulle til,
ville alt vært på plass allerede!

Innfør i stedet mekanismer for kontinuerlig forbedring – generelt:
forebyggende og/eller avdekkende kontroller der det er mulig, med en prosess
for rotårsaksanalyse for alle unntak.

## Valg av komponenter

I kampen mot entropien bruker vi dette rammeverket for å prioritere
komponenttyper:

* Administrerte, «serverløse» byggeklosser.

  * Bruk administrerte, serverløse (definert som «bruksbasert prising med liten
    eller ingen kapasitetsplanlegging») byggeklosser overalt der det er mulig,
    selv om det koster funksjonalitet.

  * Bruk blant de administrerte tjenestene den byggeklossen på høyest nivå som
    passer til bruksområdet.

* Åpne biblioteker og åpne standarder.

  * Finnes det ingen passende administrert tjeneste, så bruk biblioteker med
    åpen kildekode og ta i bruk åpne standarder der det er mulig.

* Vår egen kode og egne formater.

  * Når alle andre muligheter er uttømt, bygger vi det selv.

### Rammeverk for valg av komponentkilder

* Velg heller et sammenhengende sett komponenter enn det beste i hver klasse,
  selv når det finnes mer fristende eller populære alternativer.

* Når du velger et sett komponenter, så satse på økosystemer som vokser
  kontinuerlig, bygget av raske organisasjoner som filosofisk er på linje med
  Stedi. Dagens økosystemer omfatter AWS (infrastruktur) og GitHub
  (versjonskontroll, bygging og utrulling).

* Innfør nye økosystemer ved en tydelig grense (f.eks. GitHub for
  versjonskontroll, bygging og utrulling av kode; AWS for å kjøre den), ikke
  midt i et system. Vi ville for eksempel ikke brukt en database hos
  PlanetScale i en ellers ren AWS-backend.

## Omskrivinger

Vi finner ofte bedre måter å bygge noe på (altså bedre etter rammeverket over)
etter at vi har begynt, eller etter at vi er ferdige. Vi kan for eksempel begynne
med å skrive egen kode, og senere innse at det vi har skrevet, ligner et
bibliotek med åpen kildekode.

Når omskrivingen:

* blir lettere med tiden, venter vi til den er blitt lettere.

* blir vanskeligere med tiden, gjør vi den straks.

Spørsmålet når man vurderer en omskriving, er generelt: Hvis vi begynte på nytt
i dag med alt vi vet nå, ville vi bygget det på den nye måten vi vurderer? Hvis
ja: Blir det lettere eller vanskeligere med tiden? Ville du bygget det på den
nye måten, og blir det vanskeligere med tiden, så gjør det nå.

Når det er sagt, er store sidelengs migreringer (flytting som gir en
funksjonelt likeverdig opplevelse for kundene) ekstremt kostbare. Vi prøver å
unngå dem når det går.


## Kommunikasjon


### Å drøfte avveininger

Som alle måter å bygge programvare på har Stedis tilnærming mange
avveininger – blant annet, men slett ikke bare:

* Administrerte tjenester, åpne biblioteker og åpne standarder har ofte bratte
  læringskurver og dårlig dokumentasjon; de er ofte lite fleksible og mangler
  funksjonalitet.

* Administrerte tjenester er vanskeligere å teste, tregere å iterere mot og
  vanskeligere å feilsøke; de er dyre og har uforutsigbare veikart.

* Å vedlikeholde infrastruktur som kode er møysommelig og smertefullt.

* Automatiske oppdateringer av avhengigheter forstyrrer og er feilutsatte.

De samme avveiningene dukker opp igjen og igjen; å ramse dem opp ved hvert
veiskille forstyrrer og tar motet fra folk. Konsentrer heller diskusjonen om å
dempe dem. For eksempel:

* «Gitt at denne administrerte tjenesten blir vanskelig å enhetsteste, la oss
  lage en plan for hvordan vi kan levere med trygghet.»

* «Siden tilbakemeldingssløyfen ved utrulling i skyen er tregere enn lokal
  utvikling, bør vi investere i verktøy som gjør den raskere.»

* «Dokumentasjonen i dette AWS-biblioteket er tynn og utdatert, så la oss sørge
  for å bidra tilbake tidlig og ofte før vi mister sammenhengen.»

* «Denne AWS-tjenesten støtter ikke en funksjon vi vil trenge senere, så la oss
  avtale et møte med produktlederen i AWS for å høre om den står på veikartet,
  før vi bygger den selv.»

### Å drøfte veisperringer

Teknologien utvikler seg raskt. Alle funksjoner vi bruker i dag, fantes en gang
ikke; funksjoner som ikke finnes i dag, kan finnes i morgen. Viktigst: Funksjoner
du tror ikke finnes i dag, finnes kanskje allerede.

Når du støter på en veisperring eller en tilsynelatende blindvei – for eksempel
når det ser ut til at en administrert tjeneste eller et bibliotek ikke kan gjøre
noe – så skill mellom når du endelig har fastslått at noe ikke støttes, og når du
har gått tom for ideer, men ikke har bevist endelig at det ikke går.

Med andre ord: «Mangel på bevis» er ikke «bevis på mangel». Falske
konklusjoner om at noe er umulig, koster oss ekstremt mye, særlig fordi en falsk
konklusjon i ett hjørne av Stedi sprer seg til hele Stedi.

Noe er endelig avklart når du kan gi en lenke til kildedokumentasjonen som
bekrefter at det ikke går.

* Akseptabelt: «En Lambda kan ikke kjøre i mer enn 15 minutter – se
  dokumentasjonen: Function timeout – 900 seconds (15 minutes).»

* Uakseptabelt: «X-ray støtter ikke sporing på tvers av kontoer [ingen kilde].»

Når du har prøvd en rekke ting uten å få det til, er det ikke endelig.

* Akseptabelt: «Jeg har ikke klart å låse ned denne AWS-ressursen med en
  rolle avgrenset til leietakeren. Her er det jeg har prøvd …»

* Uakseptabelt: «Leietakeravgrenset IAM-tilgang virker ikke til dette.»

Har du prøvd en rekke ting uten å få noe til å virke, så skriv et sted: «Jeg har
ikke fått dette til å virke, og jeg går tom for ideer og tid. Her er det jeg har
prøvd …» Den raskeste måten å miste troverdighet på her er å erklære noe som
umulig, feilaktig og med autoritet, uten å ha gjort arbeidet som underbygger det.

På den andre siden: Ser du noe erklært umulig uten underbyggende
dokumentasjon, så be om dokumentasjonen. Ser du at dette skjer og lar være å be
om arbeidet bak, har du senket listen for teknisk grundighet.

###     Skriftlig kommunikasjon

Normen vår «Skriv ned viktige ting» betyr ikke «noter handlinger som allerede er
utført».

Skrivingens viktigste funksjon er å være et verktøy for tenkning. Det følger av
det at skriving nesten alltid bør komme før handling, særlig i programvareutvikling.

Paul Graham forklarte dette godt i et essay som jeg har hentet utdragene
nedenfor fra:

«Å skrive om noe, selv noe du kan godt, viser deg som regel at du ikke kunne
det så godt som du trodde. Å sette ord på ideer er en streng prøve.

Når du først har publisert noe, er skikken at det du skrev, var det du mente før
du skrev det. Dette var ideene dine, og nå har du uttrykt dem. Men du vet at det
ikke stemmer.

Det er ikke bare det å måtte binde ideene til bestemte ord som gjør skriving så
krevende. Den virkelige prøven er å lese det du har skrevet. Du må late som du
er en nøytral leser som ikke vet noe om det du har i hodet, bare det du skrev.

Det kan finnes folk hvis tanker er så fullendte at de flyter rett over i ord.
Men jeg har aldri møtt noen som kunne det, og møtte jeg noen som sa de kunne,
ville det virke som et tegn på begrensningene deres snarere enn evnene. Det er
faktisk en klisjé på film: fyren som sier han har en plan for noe vanskelig, og
som når han blir spurt nærmere, banker seg i hodet og sier «Alt er her oppe».
Alle som ser filmen, vet hva det betyr. I beste fall er planen vag og
ufullstendig. Mest sannsynlig finnes det en uoppdaget feil som gjør den helt
ubrukelig.

På presist avgrensede områder er det mulig å forme fullstendige ideer i hodet.
Folk kan for eksempel spille sjakk i hodet. Og matematikere kan regne en del i
hodet, selv om de ikke ser ut til å føle seg sikre på et bevis over en viss
lengde før de skriver det ned. Men det virker bare mulig med ideer du kan
uttrykke i et formelt språk.

Grunnen til at jeg har brukt så lang tid på å fastslå dette ganske opplagte
poenget, er at det leder til et annet som mange vil synes er sjokkerende. Hvis
det å skrive ned ideene dine alltid gjør dem mer presise og fullstendige, har
ingen som ikke har skrevet om et tema, fullt utformede ideer om det. Og den som
aldri skriver, har ingen fullt utformede ideer om noe som helst av betydning.

Det føles for dem som om de har det, særlig hvis de ikke er vant til å granske
sin egen tenkning kritisk. Ideer kan føles fullstendige. Det er først når du
prøver å sette ord på dem at du oppdager at de ikke er det. Utsetter du aldri
ideene dine for den prøven, får du aldri fullt utformede ideer, og du merker
det heller ikke.

Å sette ord på ideer er slett ingen garanti for at de er riktige. Langt ifra.
Men selv om det ikke er en tilstrekkelig betingelse, er det en nødvendig.»

Å skrive et dokument er ikke en tom gest, og å be noen om et dokument om noe er
verken en straff eller et kontrollmiddel. Å skrive et dokument er en måte å:

* få fram krav og antakelser, og

* skape klarhet i resonnementet som bygger på kravene og antakelsene.

Uten det steget har programvaren vår lite håp om å gi de resultatene vi vil ha
på sikt.

Merk at et dokument ikke nødvendigvis må være i prosaform – i noen tilfeller kan
riktig form være et foreslått API-skjema med kulepunktlister over
begrensninger, prinsipper eller krav. Målet er å gjøre tankegangen din konkret
og dele den med andre.

Til slutt: Ikke alle her må skrive dokumenter. Noen vil bare utføre, og det er
god plass til det også – men vil du bare utføre, kommer du til å utføre planen,
arkitekturen eller implementeringen i en annens dokument. Området vårt er for
sammensatt og ambisjonene våre for store til å bygge programvare på måfå.
