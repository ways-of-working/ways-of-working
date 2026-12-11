# Den pragmatiske open source-bidragyder

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Uddraget og redigeret for fokus.

Indhold:

* Trin 0: Tal med jurister
* Trin 1: Få overblik over terrænet
* Trin 2: Få opbakning fra vedligeholderne
* Trin 3: Udfør arbejdet
* Trin 4: Udfør det andet arbejde
* Trin 5: Målstregen
* Trin 6: Luk det af

Jeg har indimellem en fornemmelse af, at fastansatte programmører viger tilbage for at rette eller udvide open source-kode på grund af en kombination af følgende:

* De mener ikke, at det er en del af deres job.

* Deres arbejdsgiver mener ikke, at det er en del af deres job, og/eller har ikke den nødvendige juridiske infrastruktur og vilje.

* De har tidligere været frustrerede over afviste eller ignorerede patch-anmodninger.

* De er bekymrede for tidsforbruget i hele processen.

Det er forståelige barrierer, som jeg gerne vil nedbryde. Mere overordnet har jeg to mål med denne vejledning.

For det første håber jeg at fremme den fælles viden, som open source-software repræsenterer. Især hvis du arbejder i større miljøer eller er tidlig bruger af lovende nye teknologier, har du en god mulighed for at få øje på problemer og forbedringsområder, som kan gavne alle.

For det andet vil jeg give en spillebog for, hvordan man udfører denne slags arbejde med succes, og skabe forventningsafstemning om, hvad du kan forvente, og hvad der forventes af dig. Jeg har ydet bidrag til mange projekter gennem årene, som regel efter et mønster, hvor jeg finder kode, der løser 95 % af mit problem, og bidrager med de resterende 5 % tilbage. Jeg har også arbejdet mere omfattende i ét enkelt open source-fællesskab, OpenStack, hvor offentlige bidrag og distribueret koordinering er det normale.


## Trin 0: Tal med jurister

**Før du gør noget andet, skal du have godkendelse fra din juridiske afdeling.** Selv hvis du bidrager til et projekt uden en Contributor License Agreement (CLA), har du pligt til at sikre, at du ikke øger risikoen for din virksomhed eller dig selv. Ideelt set munder denne samtale ud i godkendelse til at underskrive gennemgåede CLA'er; virksomheds-CLA'er (CCLA), hvis projektet understøtter dem, kan give nye teammedlemmer selvbetjening med hensyn til licenser og er langt mere fremtidssikrede end individuelle CLA'er knyttet til én medarbejder.

Det kan være lidt af en op ad bakke-kamp, men efter min erfaring er det mest en kamp om tid. Du kan få brug for tålmodighed til at gennemgå business casen for at bidrage tilbage til open source og eventuelle risici med alle interessenter. Jeg støtter mig normalt til følgende argument:

* Vi bruger i dag open source-systemet X, og det skaber forretningsværdi gennem funktionalitet og omkostningseffektivitet, dvs. det er som regel gratis — “som i gratis øl.”

* Men det kan ikke håndtere et nyt forretningsbehov uden ændringer.

* Ændringsindsatsen er lille i forhold til at arbejde uden om begrænsningen.

* Vi behøver ikke og vil ikke afsløre proprietær kode.

* At tilpasse koden privat (forke den) medfører en langsigtet vedligeholdelsesbyrde og øger risikoen. Det er sandsynligt, at X i fremtiden vil blive ændret på en måde, der kræver betydeligt omarbejde af vores tilpasninger og dermed forhindrer os i at udføre sikkerhedsopgraderinger.

* At tilpasse koden offentligt mindsker denne risiko og kan (især hvis X er velkendt i branchen) endda tiltrække nye talenter ved at øge virksomhedens synlighed.

* At bidrage til X er således i virksomhedens interesse.

**Jeg har aldrig set dette argument fejle, når motivationen var tilstrækkelig.** Men jeg er sikker på, at der er undtagelser. Man skal huske, at du ikke argumenterer for selve udførelsen af arbejdet eller for at estimere tidsforbrug eller investeringsafkast; du argumenterer for muligheden. Du bør dog være forberedt på at give konkrete eksempler på de typer bidrag, du kan komme til at yde.

## Trin 1: Få overblik over terrænet

**Jeg ser ofte udviklere springe dette trin over og gå direkte til at indsende en patch.** Det kan føre til frustration for både dig og vedligeholderne. Et hurtigt tjek af en eventuel defineret bidragsproces og at sætte sig i vedligeholdernes sted forebygger ofte disse problemer.

**Hvad er bidragsprocessen?** Skal du først underskrive en CLA? Er pull requests velkomne i repositoriet? Kan du finde eksempler på bidrag udefra? Hvordan reagerede vedligeholderne på bidragsanmodningen? Er der noget, du kan lære af det?

**Hvor aktive er vedligeholderne?** Gennemgår de patches dagligt, eller virker det mere sporadisk? Kan du se mønstre i, hvordan og hvornår de svarer på henvendelser? Er der en delt vedligeholdermodel, eller er der én enkelt ejer? Hvis den er delt, hvem synes så at have været mest aktiv på det seneste?

**Hvor lang tid vil det realistisk tage?** Hvad er forsinkelsen mellem, at en pull request åbnes, og at den flettes? Hvor meget af det er ventetid på patchens forfatter, og hvor meget er ventetid på feedback fra vedligeholderne? Hvor mange patches tror du, du får brug for, og skal de udføres efter hinanden? Ud fra dette kan du som regel få et groft overslag, men jeg har også en tommelfingerregel: forvent to uger til en måned, før en fejlrettelse er landet, og tre måneder til et år for større funktionsarbejde. Meget af det afhænger af, hvor meget opmærksomhed du giver processen.

## Trin 2: Få opbakning fra vedligeholderne

**Ved små ændringer kan du som regel springe dette trin over.** Men hvis du overvejer at foretage væsentlige ændringer i kodebasen, vil tid investeret her gøre hele processen langt smidigere. Dit mål er at finde mindst én vedligeholder, der vil hjælpe med at gå i brechen for din ændring.

**Mød vedligeholderne dér, hvor de er.** Har de en Slack-kanal, de bruger til at koordinere ændringer og dele information? Et særligt interessegruppemøde (SIG) hver anden uge? En mailingliste? Find ud af, hvilken kommunikationsform de foretrækker, og præsenter dig derefter. Fortæl lidt om, hvem du er, og hvorfor du er interesseret i at bidrage til projektet, og hvilket problem du forsøger at løse.

**Følg den formelle forslagsproces.** Hvis projektet bruger et forslagssystem (f.eks. Kubernetes Enhancement Proposal [KEP]), så lær, hvordan man indsender et forslag. Du kan enten tale med vedligeholderne, før du fremsætter et forslag, eller give dem besked, efter du har indsendt det. Jeg mener stadig, at en “varm overdragelse” er vigtig her, altså at kontakte vedligeholderne personligt for at fortælle dem, at du er åben for drøftelse og mener det alvorligt med at gå i gang med at yde et væsentligt bidrag.

**Aftal omfanget, og før en papirsti.** Hvis du i samtalerne med vedligeholderne når til enighed om, hvad dit bidrags omfang skal være, og, vigtigt, hvad der kan betragtes som uden for omfanget, så sørg for at skrive det ned et sted, der er offentligt. Det kan hjælpe med at give kontekst til andre vedligeholdere, der måske senere gennemgår arbejdet. Generelt bør denne information også stå i et forslagsdokument, hvis en sådan proces findes, men det er stadig nyttigt at have andre optegnelser.

## Trin 3: Udfør arbejdet

**Vær ikke bange for at forke.** Nogle mennesker viger tilbage for ordet “fork”. Personligt forker jeg altid projektet, når jeg arbejder på open source-bidrag, laver patches dér og bruger forken internt et stykke tid. Du foretager en afvejning mellem leveringshastighed (at udnytte din patch med det samme) og vedligeholdelsesbyrde (at føre din fork med gennem opgraderinger); på mine arbejdspladser vejer det første som regel tungere end det sidste, afhængigt af hvor ofte du forventer at hente ændringer fra upstream. At forke internt lader dig også afprøve dine ændringer i et reelt miljø, før du indsender patches upstream. Jeg finder ofte fejl på denne måde eller kan rette fejlagtige antagelser om, hvordan noget fungerer i praksis.

**Arbejd baglæns fra dit specifikke ønskede resultat.** Arbejd på at finde en generisk mekanisme, der hjælper med at opnå dette resultat (og måske andre.) I denne gamle webpack-patch ønskede jeg for eksempel en måde at sætte en Git commit-SHA ind i navnene på filer bygget af webpack. I stedet for at kode netop dette tilfælde eksplicit foreslog jeg en måde, hvorpå plugins kan understøtte nye pladsholdere i filnavnemønstre. Det gjorde det muligt for mig at dække mit behov i et separat plugin, og det ser ud til at have været nyttigt for andre gennem årene.

**Tilføj tests.** Hvis du har fundet en fejl i noget kode, betyder det sandsynligvis, at der ikke fandtes en god nok test for den adfærd. Tilføj en test, der fejler uden din patch og består med din patch. Hvis du tilføjer ny funktionalitet, så sørg for god dækning. Vedligeholderne har i sidste ende ansvaret for fejl i din kode, og dit job er at mindske den byrde mest muligt. Det sker nogle gange, at der ikke findes passende testinfrastruktur til at udtrykke de tests, du har brug for. I så fald skal du kontakte vedligeholderne og spørge, hvordan du bør gribe det an; ofte er de indforståede med mindre testdækning, da de arbejder på at finde en generisk løsning til at teste netop den del af koden.

**Hold hver patch til én atomar ændring.** Definitionen af “ændring” er åben for fortolkning. Hvis du arbejder omfattende i et open source-projekt og implementerer en stor funktion, der berører mange dele af koden, bør du sandsynligvis opdele hver del af implementeringen i en enkelt patch, der retter sig mod en delmængde af kodebasen. Det fungerer bedst, hvis den bredere kontekst for dit arbejde er kendt og formelt sporet; ikke alle projekter har denne infrastruktur. Jeg kan lide at holde mine patches afgrænsede for at minimere kontekstbyrden for den, der gennemgår dem. Da jeg for eksempel arbejdede på en større funktion, fandt jeg først en (ret stor) refaktorering, som ville gøre det lettere at implementere funktionen. Jeg indsendte én patch for den ændring og derefter én patch for den minimale implementering af funktionen.

**Hvis din atomare ændring stadig er stor, så opdel den i iterative commits.** I sidstnævnte eksempel på en patch opdelte jeg den i flere commits for at gøre den lettere at gennemgå og for at vise tankegangen. Jeg kunne have opdelt disse commits i separate pull requests, men det forekom mig at mindske den kognitive byrde (for dem, der gennemgår) at have det hele i én pull request, der kunne henvises til og itereres på. Du kan altid opdele den i separate anmodninger senere, hvis du har struktureret commits på denne måde.

**Hold refaktorering på et minimum.** Du kan blive fristet til at “rydde op” i andre dele af koden, som ikke specifikt har med din kode at gøre. Det kan være svært, men du bør forsøge ikke at give efter for disse impulser. Enhver unødvendig refaktorering, især når den vedrører kodens læsbarhed eller stil, øger det arbejde, som den, der gennemgår, skal udføre, og forstyrrer budskabet om, hvad du egentlig forsøger at opnå med din patch. Begræns refaktoreringen til kun det, der er nødvendigt for at gøre din ændring mulig. Senere kan du vende tilbage og lave refaktoreringen, hvis du vil. Patch-anmodninger er også en god anledning til at spørge vedligeholderne, hvordan de ville stille sig til en sådan refaktorering i fremtiden, så du kan få tidlig opbakning.

**Bevar bagudkompatibilitet.** Open source-projekter bruges bredt, og du kan ikke kende alle de måder, de bruges på i dag. Du er sandsynligvis på et tidspunkt blevet brændt af, at et bibliotek ændrede standardadfærd eller sin API-overflade uden en ny hovedversion. Hovedversioner er store skridt for en open source-kodebase, og hvis du knytter din ændring til en udgivelse med brydende ændringer, vil det øge forsinkelsen, før din ændring er tilgængelig, drastisk. Arbejd derfor på at sikre, at det, du gør, ikke bryder eksisterende adfærd.

## Trin 4: Udfør det andet arbejde

**Skriv god dokumentation.** Du bør skrive dokumentation for alle nye funktioner, du tilføjer til projektet. Nogle gange skal du tilføje et helt nyt afsnit af dokumentationen! Jeg behøver vist ikke argumentere for dokumentationens fordele og for, hvor frustrerende det kan være, når dokumentationen er stærkt mangelfuld. Hvis denne opgave er særligt svær for dig, gætter jeg på, at LLM'er i dag er ret gode til at skrive dokumentation og kan være et godt værktøj til at opsummere, hvordan en funktion virker, i et mere letforståeligt format. Jeg har ikke prøvet det selv endnu og skriver stadig al dokumentation i hånden.

**Eksempler er også dokumentation.** Teknisk dokumentation til open source-kode er som regel af typen “teknisk reference”. Det er dog kun én type dokumentation. Eksempler giver mere af en “sådan gør du”-karakter, og nogle gange er det virkelig bedre at vise end at fortælle. Hvis du tilføjer endnu en funktion til koden, bør du give nogle eksempler på, hvordan den bruges.

## Trin 5: Målstregen

**Kontakt proaktivt vedligeholderne.** Brug de kanaler og forbindelser, du etablerede i trin 2, hvis det er en større ændring. Vedligeholderne vil måske gerne drøfte din ændring formelt som en del af deres egne processer, og at give dem et praj om, at din patch er klar til gennemgang, kan hjælpe dem med at prioritere den. Ved mindre ændringer gør jeg det normalt ikke, da jeg synes, det er lidt irriterende bare at pinge vedligeholdere om noget, de i bund og grund allerede er blevet underrettet om via selve patch-anmodningen.

**Spørg høfligt til status med jævne mellemrum for at øge synligheden.** Hvis jeg har svært ved at få øjne på en patch-anmodning, venter jeg normalt en uge eller to og pinger så venligt nogle vedligeholdere og beder dem tage et kig på patchen, eller om der er noget andet, jeg bør gøre. Hvis det ikke virker første gang, gør jeg det igen om en uges tid. Hvis der går omkring en måned, begynder jeg at blive mere kreativ og ser, om jeg kan nå dem på en anden passende offentlig social kanal. Vær altid høflig, og vær aldrig påtrængende; selvom du tror, du hjælper projektet, tager du også vedligeholdernes tid og opmærksomhed.

**Så snart du får vedligeholdernes opmærksomhed, så gå straks i gang.** Især ved større anmodninger: hvis du får en første gennemgang af din kode, så prøv at svare på feedback inden for omkring en dag. Det holder patch-samtalen frisk for alle. Vedligeholderen har lige brugt tid på at opbygge kontekst om dit arbejde ved at gennemgå din kode, og det er min erfaring, at de sætter pris på hurtig opfølgning på kommentarer. Det kan være svært at balancere afhængigt af dine egne forpligtelser i jobbet. Jeg forsøger at skabe forventning om, at jeg, når en patch er i de sidste faser, bør have noget arbejdstid afsat som buffer.

## Trin 6: Luk det af

**Hvis du er nået hertil, blev din patch accepteret!** Det er altid en stor følelse (af lettelse?), når man ser, at flettningen gennemføres. Det sker ikke altid — jeg har nogle pull requests, der har ligget i årevis og samlet en tynd strøm af triste “+1”-kommentarer. For en pragmatisk bidragyder er det ikke så stort et problem, da det som regel indikerer, at koden udvikler sig langsomt, og at det derfor ikke er så meget arbejde at vedligeholde sin egen fork.

**Tak de vedligeholdere, der gennemgik din kode.** At være vedligeholder er ofte en utaknemmelig opgave, så jeg oplever, at et oprigtigt tak rækker langt. Jeg lærer ofte meget af kodegennemgange med open source-vedligeholdere og ser det som en gave. Du kan blot efterlade en tak i din patch-samtale eller kontakte dem direkte, alt efter hvad der virker mest passende i lyset af jeres tidligere kommunikation.

**Reducer din buskvotient.** Er du begyndt på et længere sæt af relaterede funktioner? Hvis ja, så sørg for tydeligt at dokumentere, hvad de næste skridt i arbejdet er, et sted. Der kan ske mange ting. Du kan blive involveret i andre arbejdsforpligtelser, der optager al din opmærksomhed, du kan blive afskediget, eller din virksomhed kan helt holde op med at bruge den software, du har patchet. Alligevel kan en anden på et tidspunkt ønske at færdiggøre det, du begyndte på. Det bør være muligt uden din medvirken.

**Før dine patches tilbage internt.** Hvis du har arbejdet på en privat fork af koden, så arbejd på at få dine ændringer ført tilbage til din fork. Måske har du endda gjort det muligt helt at holde op med at bruge din fork!
