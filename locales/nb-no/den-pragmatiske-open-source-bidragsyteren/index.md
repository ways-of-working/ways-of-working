# Den pragmatiske open source-bidragsyteren

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Utdrag, redigert for å spisse innholdet.

Innhold:

* Steg 0: Snakk med juristene
* Steg 1: Gjør deg kjent med terrenget
* Steg 2: Få vedlikeholderne med
* Steg 3: Gjør arbeidet
* Steg 4: Gjør det andre arbeidet
* Steg 5: Målstreken
* Steg 6: Rund av

Noen ganger har jeg en følelse av at fast ansatte programmerere vegrer seg for å rette eller utvide åpen kildekode på grunn av en kombinasjon av dette:

* De synes ikke det er en del av jobben.

* Arbeidsgiveren synes ikke det er en del av jobben, og/eller mangler den nødvendige juridiske infrastrukturen og viljen.

* De har tidligere blitt frustrert over avviste eller oversette endringsforslag.

* De er bekymret for tiden hele prosessen vil kreve.

Det er forståelige hindringer som jeg gjerne vil bryte ned. Mer allment har jeg to mål med denne veiledningen.

For det første håper jeg å oppmuntre til å pleie den felles kunnskapen som åpen kildekode representerer. Særlig hvis du arbeider i større miljøer eller er tidlig ute med lovende ny teknologi, har du en stor mulighet til å oppdage problemer og forbedringsområder som kan komme alle til gode.

For det andre vil jeg gi en oppskrift på hvordan man lykkes med slikt arbeid, og sette forventninger til hva du kan regne med, og hva som ventes av deg. Jeg har bidratt til mange prosjekter gjennom årene, som regel etter et mønster der jeg finner kode som løser 95 % av problemet mitt, og bidrar de resterende 5 % tilbake. Jeg har også arbeidet mer omfattende i ett enkelt open source-miljø, OpenStack, der offentlige bidrag og distribuert samordning er normalen.


## Steg 0: Snakk med juristene

**Før du gjør noe annet, få godkjenning fra den juridiske avdelingen.** Selv om du bidrar til et prosjekt uten en lisensavtale for bidragsytere (CLA), har du plikt til å sørge for at du ikke påfører selskapet eller deg selv risiko. Ideelt ender samtalen med godkjenning til å signere gjennomgåtte CLA-er; bedriftsavtaler (CCLA), hvis prosjektet støtter dem, kan gjøre det mulig for nye teammedlemmer å betjene seg selv med lisenser, og er langt mer framtidssikre enn individuelle avtaler knyttet til én ansatt.

Det kan bli en litt tung motbakke, men etter min erfaring er det mest et spørsmål om tid. Du kan trenge tålmodighet for å føre alle interessentene gjennom forretningsargumentet for å bidra tilbake til åpen kildekode, og de mulige risikoene. Jeg lener meg som regel på dette argumentet:

* Vi bruker i dag det åpne systemet X, og det gir forretningsverdi gjennom funksjoner og kostnadseffektivitet, det vil si at det som regel er gratis – «som i øl».

* Likevel klarer det ikke et nytt forretningsbehov uten endringer.

* Arbeidet med endringen er lite sammenlignet med å arbeide rundt begrensningen.

* Vi trenger ikke å eksponere proprietær kode, og kommer ikke til å gjøre det.

* Å tilpasse koden privat (forke) gir en langsiktig vedlikeholdsbyrde og øker risikoen. X vil sannsynligvis bli endret en gang slik at tilpasningene våre må bearbeides grundig, og det vil hindre oss i å gjøre sikkerhetsoppdateringer.

* Å tilpasse koden offentlig reduserer denne risikoen og kan (særlig hvis X er godt kjent i bransjen) til og med trekke til seg nye talenter ved å gjøre selskapet mer synlig.

* Å bidra til X er derfor i virksomhetens beste interesse.

**Jeg har aldri sett dette argumentet slå feil når motivasjonen er stor nok.** Men det finnes sikkert unntak. Husk at du ikke argumenterer for å faktisk gjøre arbeidet eller anslår tidsbruk og avkastning; du argumenterer for muligheten. Du bør likevel være forberedt på å gi konkrete eksempler på hva slags bidrag du kan komme til å gi.

## Steg 1: Gjør deg kjent med terrenget

**Jeg ser ofte at utviklere hopper over dette og går rett til å sende inn en endring.** Det kan føre til frustrasjon både for deg og vedlikeholderne. En rask sjekk av en eventuell bidragsprosess, og det å sette seg i vedlikeholdernes sted, forebygger ofte slike problemer.

**Hvordan er bidragsprosessen?** Må du signere en CLA først? Er pull requests velkomne i lageret? Finner du eksempler på bidrag utenfra? Hvordan svarte vedlikeholderne på forespørselen? Er det noe du kan lære av det?

**Hvor aktive er vedlikeholderne?** Gjennomgår de endringer daglig, eller virker det mer sporadisk? Ser du noe mønster i hvordan og når de svarer på henvendelser? Er det en delt vedlikeholdsmodell eller én eier? Er den delt, hvem ser ut til å være mest aktiv i det siste?

**Hvor lang tid vil dette realistisk ta?** Hvor lang tid går det fra en pull request åpnes til den flettes inn? Hvor mye av det er venting på forfatteren av endringen, og hvor mye på tilbakemeldinger fra vedlikeholderne? Hvor mange endringer tror du at du må gjøre, og må de tas etter hverandre? Ut fra dette kan du som regel få et grovt anslag, men jeg har også en tommelfingerregel: regn med to uker til en måned for en feilretting, og tre måneder til et år for større funksjonsarbeid. Mye av dette avhenger av hvor mye oppmerksomhet du gir prosessen.

## Steg 2: Få vedlikeholderne med

**Ved små endringer kan du som regel hoppe over dette steget.** Men tenker du på å gjøre vesentlige endringer i kodebasen, vil tid brukt her gjøre hele prosessen mye smidigere. Målet er å finne minst én vedlikeholder som vil gå i bresjen for endringen din.

**Møt vedlikeholderne der de er.** Har de en Slack-kanal for å samordne endringer og dele informasjon? Et møte annenhver uke i en interessegruppe (SIG)? En e-postliste? Finn ut hvilken kommunikasjonsform de foretrekker, og presenter deg så. Fortell litt om hvem du er, hvorfor du vil bidra til prosjektet, og hvilket problem du prøver å løse.

**Følg den formelle prosessen for forslag.** Bruker prosjektet et forslagssystem (f.eks. Kubernetes Enhancement Proposal [KEP]), så lær hvordan man sender inn et forslag. Du kan enten snakke med vedlikeholderne før du fremmer forslaget, eller varsle dem etterpå. Jeg mener fortsatt at en «varm overlevering» er viktig her: å faktisk ta personlig kontakt med vedlikeholderne og si fra om at du er åpen for diskusjon og mener alvor med å gå i gang med et vesentlig bidrag.

**Bli enige om omfanget og hold sporbarhet.** Kommer du og vedlikeholderne til enighet om omfanget av bidraget, og, viktig, hva som kan regnes som utenfor, så sørg for å skrive det ned et offentlig sted. Det kan gi sammenheng til andre vedlikeholdere som gjennomgår arbeidet senere. Vanligvis bør opplysningene også stå i et forslagsdokument, hvis prosessen har det, men det er nyttig med andre kilder også.

## Steg 3: Gjør arbeidet

**Ikke vær redd for å forke.** Noen rygger tilbake for ordet «fork». Selv forker jeg alltid prosjektet når jeg arbeider med bidrag til åpen kildekode, gjør endringene der og bruker forken internt en stund. Du avveier leveringshastighet (å dra nytte av endringen straks) mot vedlikeholdsbyrde (å bære forken gjennom oppgraderinger); på mine arbeidsplasser veier det første som regel tyngst, avhengig av hvor ofte du regner med å hente inn endringer oppstrøms. Å forke internt lar deg også teste endringene hardt i et virkelig miljø før du sender dem oppstrøms. Slik finner jeg ofte feil, eller kan rette gale antakelser om hvordan noe virker i praksis.

**Arbeid baklengs fra det konkrete resultatet du vil ha.** Prøv å finne en generell mekanisme som hjelper å oppnå det (og kanskje annet). I denne gamle endringen til webpack var det jeg ville ha, for eksempel en måte å få med en Git-commit-SHA i navnet på filene webpack bygget. I stedet for å kode dette tilfellet eksplisitt foreslo jeg en måte for tilleggsmoduler å støtte nye plassholdere i filnavnmønstre. Det lot meg dekke mine behov i en egen tilleggsmodul og ser ut til å ha vært nyttig for andre gjennom årene.

**Legg til tester.** Har du funnet en feil i noe kode, betyr det sannsynligvis at atferden ikke hadde en god nok test. Legg til en test som feiler uten endringen din og går gjennom med den. Legger du til ny funksjonalitet, så sørg for god testdekning. Vedlikeholderne blir til syvende og sist ansvarlige for feil i koden din, og din jobb er å lette den byrden så mye du kan. Noen ganger finnes det ikke egnet testinfrastruktur til testene du trenger. Spør da vedlikeholderne om hvordan du bør gå fram; ofte godtar de lavere testdekning mens de arbeider med en generell løsning for å teste den delen av koden.

**La hver endring være én atomisk endring.** Hva «endring» betyr her, kan tolkes. Arbeider du mye i et prosjekt og har en stor funksjon som berører mange deler av koden, bør du sannsynligvis dele opp hver del i en egen endring rettet mot et utsnitt av kodebasen. Det virker best når den større sammenhengen er kjent og formelt fulgt opp; ikke alle prosjekter har slik infrastruktur. Jeg holder gjerne endringene avgrenset så granskeren får minst mulig sammenheng å sette seg inn i. Da jeg for eksempel arbeidet med en større funksjon, fant jeg først én (ganske stor) refaktorering som ville gjøre det lettere å innføre funksjonen. Jeg sendte inn én endring for den, og deretter én for en minimal utgave av funksjonen.

**Er den atomiske endringen fortsatt stor, så del den i iterative commits.** I det siste eksempelet delte jeg den i flere commits for at den skulle være lettere å gjennomgå og for å vise tankegangen. Jeg kunne ha delt dem i separate pull requests, men det virket som det ga mindre kognitiv belastning (for granskerne) å ha alt i én pull request man kunne vise til og arbeide videre på. Du kan alltid dele den opp senere hvis commitene er ordnet slik.

**Hold refaktorering på et minimum.** Du kan bli fristet til å «rydde opp» i andre deler av koden som ikke har med din å gjøre. Det kan være vanskelig, men prøv å ikke gi etter. All unødvendig refaktorering, særlig av lesbarhet eller stil, øker granskerens arbeid og forstyrrer budskapet om hva du egentlig prøver å oppnå med endringen. Begrens refaktoreringen til det som trengs for å gjøre endringen mulig. Senere kan du komme tilbake og gjøre den om du vil. Endringsforespørsler er også en god anledning til å spørre vedlikeholderne hva de ville synes om en slik refaktorering senere, så du kan få tidlig oppslutning.

**Bevar bakoverkompatibiliteten.** Åpen kildekode brukes bredt, og du kan ikke kjenne alle måtene den brukes på i dag. Du har sikkert en gang brent deg på et bibliotek som endret standardatferd eller programmeringsgrensesnitt uten å heve hovedversjonen. Hovedversjoner er store steg for en åpen kodebase, og knytter du endringen til en utgave med brytende endringer, øker det ventetiden på at endringen blir tilgjengelig drastisk. Sørg derfor for at det du gjør, ikke bryter eksisterende atferd.

## Steg 4: Gjør det andre arbeidet

**Skriv god dokumentasjon.** Du bør skrive dokumentasjon for alle nye muligheter du tilfører prosjektet. Noen ganger må du lage et helt nytt avsnitt! Jeg tror ikke jeg trenger å argumentere for nytten av dokumentasjon og hvor frustrerende det er når den mangler. Er dette en oppgave som er særlig vanskelig for deg, gjetter jeg på at språkmodeller (LLM) nå er ganske gode til å skrive dokumentasjon og kan være et godt verktøy for å oppsummere hvordan en funksjon virker i en lettere fordøyelig form. Jeg har ikke prøvd det selv ennå og skriver fortsatt all dokumentasjon for hånd.

**Eksempler er også dokumentasjon.** Teknisk dokumentasjon for åpen kildekode er vanligvis av typen «teknisk referanse». Det er imidlertid bare én type dokumentasjon. Eksempler har mer preg av «slik gjør du», og noen ganger er det virkelig bedre å vise enn å fortelle. Legger du til en ny funksjon, bør du gi noen eksempler på hvordan den brukes.

## Steg 5: Målstreken

**Ta selv kontakt med vedlikeholderne.** Bruk kanalene og kontaktene du etablerte i steg 2 hvis det er en større endring. Vedlikeholderne vil kanskje drøfte endringen formelt i egne prosesser, og et forhåndsvarsel om at den er klar til gransking, kan hjelpe dem å prioritere den. Ved mindre endringer pleier jeg ikke å gjøre dette, siden jeg synes det er litt irriterende å mase på vedlikeholderne om noe de i praksis allerede er varslet om gjennom selve forespørselen.

**Sjekk inn høflig med jevne mellomrom for å bli synlig.** Har jeg problemer med å få noen til å se på en endring, venter jeg vanligvis en uke eller to og pinger så noen vedlikeholdere vennlig og ber dem ta en kikk, eller spør om det er noe annet jeg bør gjøre. Virker ikke det første gang, gjør jeg det igjen etter omtrent en uke. Går det en måned eller så, blir jeg mer kreativ og ser om jeg kan nå dem i en annen passende offentlig sosial kanal. Vær alltid høflig og aldri påtrengende; selv om du mener du hjelper prosjektet, tar du også av vedlikeholdernes tid og oppmerksomhet.

**Så snart du får oppmerksomheten deres, så handle.** Særlig ved større forespørsler: får du en første gjennomgang av koden, så prøv å svare på tilbakemeldingene innen en dag eller så. Det holder samtalen om endringen fersk for alle. Vedlikeholderen har nettopp brukt tid på å sette seg inn i arbeidet ditt, og etter min erfaring setter de pris på rask oppfølging av kommentarer. Det kan være vanskelig å balansere mot egne jobbforpliktelser. Jeg prøver å sette forventningen om at jeg bør ha satt av arbeidstid som buffer når en endring er i sluttfasen.

## Steg 6: Rund av

**Kom du hit, ble endringen din godtatt!** Det er alltid en god følelse (av lettelse?) når man ser at flettingen går gjennom. Det skjer ikke alltid — jeg har pull requests som har ligget i årevis og samlet en tynn strøm av triste «+1»-kommentarer. Som pragmatisk bidragsyter er det ikke så farlig, for det betyr som regel at koden utvikler seg sakte, og da er det ikke så mye arbeid å vedlikeholde din egen fork.

**Takk vedlikeholderne som gransket koden din.** Å være vedlikeholder er ofte en utakknemlig jobb, så jeg erfarer at en oppriktig takk når langt. Jeg lærer ofte mye av kodegransking med vedlikeholdere av åpen kildekode og ser det som en gave. Du kan legge igjen en takk i samtalen om endringen eller ta direkte kontakt, alt etter hva som passer ut fra tidligere kommunikasjon.

**Reduser sårbarheten for at du blir borte.** Har du begynt på et lengre sett beslektede funksjoner? Sørg da for å dokumentere tydelig et sted hva neste steg i arbeidet er. Mye kan skje. Du kan få andre oppgaver som tar all oppmerksomhet, du kan bli oppsagt, selskapet kan slutte å bruke programvaren du endret. Likevel kan noen senere ville fullføre det du begynte på. Det bør være mulig uten at du er med.

**Hent endringene hjem igjen.** Har du arbeidet på en privat fork av koden, så arbeid for å få endringene tilbake inn i den. Kanskje har du til og med gjort det mulig å slutte å bruke forken helt!
