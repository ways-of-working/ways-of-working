# Pragmatični prispevkar odprtokodne programske opreme

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Izvleček, urejen za večjo osredotočenost.

Vsebina:

* Korak 0: Pogovor s pravno službo
* Korak 1: Spoznavanje terena
* Korak 2: Pridobitev podpore vzdrževalcev
* Korak 3: Opravljanje dela
* Korak 4: Drugo delo
* Korak 5: Ciljna ravnina
* Korak 6: Zaključek

Včasih imam občutek, da se zaposleni programerji izogibajo popravljanju ali razširjanju odprtokodne kode zaradi kombinacije naslednjih razlogov:

* Ne mislijo, da je to del njihovega dela.

* Njihov delodajalec ne misli, da je to del njihovega dela, in/ali nima potrebne pravne infrastrukture in volje.

* V preteklosti so bili razočarani zaradi zavrnjenih ali prezrtih predlogov popravkov.

* Skrbi jih časovna obveznost celotnega postopka.

To so razumljive ovire, ki bi jih rad odpravil. Na splošno imam s tem vodnikom dva cilja.

Prvič, upam, da bom spodbudil gojenje skupnega znanja, ki ga predstavlja odprtokodna programska oprema. Še posebej, če delate v okoljih večjega obsega ali ste zgodnji uporabniki obetavnih novih tehnologij, imate odlično priložnost za odkrivanje težav in področij izboljšav, ki lahko koristijo vsem.

Drugič, želim ponuditi navodila za uspešno opravljanje tovrstnega dela ter določiti pričakovanja glede tega, kaj lahko pričakujete vi in kaj se pričakuje od vas. Skozi leta sem prispeval k številnim projektom, običajno po vzorcu: poiščem kodo, ki reši 95 % mojega problema, preostalih 5 % razlike pa prispevam nazaj. Obsežneje sem delal tudi v eni sami odprtokodni skupnosti, OpenStack, kjer so javni prispevki in porazdeljeno usklajevanje običajna praksa.


## Korak 0: Pogovor s pravno službo

**Preden storite karkoli drugega, pridobite odobritev svoje pravne službe.** Tudi če prispevate k projektu, ki nima pogodbe o licenci za prispevalca (CLA), ste dolžni poskrbeti, da svojemu podjetju ali sebi ne povečujete tveganja. V idealnem primeru ta pogovor privede do odobritve za podpis pregledanih pogodb CLA; podjetniške pogodbe CLA (CCLA), če jih projekt podpira, omogočajo samostojno urejanje licenc za nove člane vaše ekipe in so veliko bolj prihodnje-varne kot posamezne pogodbe CLA, vezane na enega zaposlenega.

To je lahko nekoliko naporen boj, a po mojih izkušnjah je predvsem boj s časom. Morda boste potrebovali nekaj potrpežljivosti, da vse deležnike popeljete skozi poslovni primer za vračanje prispevkov odprti kodi in morebitna tveganja. Običajno se opiram na naslednjo argumentacijo:

* Trenutno uporabljamo odprtokodni sistem X, ki prinaša poslovno vrednost z zmožnostmi in stroškovno učinkovitostjo, tj. običajno je brezplačen, »kot pivo«.

* Vendar pa brez spremembe ne more obvladati nekega novega poslovnega primera uporabe.

* Trud za spremembo je majhen v primerjavi z obhodom omejitve.

* Lastniške kode nam ni treba razkriti in je ne bomo razkrili.

* Zasebno prilagajanje kode (razcepitev, fork) prinaša dolgoročno breme vzdrževanja in povečuje tveganje. Verjetno bo X v prihodnosti spremenjen tako, da bo zahteval obsežno predelavo naših prilagoditev in nam s tem onemogočil varnostne posodobitve.

* Javno prilagajanje kode to tveganje zmanjša in (še posebej, če je X v panogi dobro znan) lahko celo pritegne nove talente, saj poveča prepoznavnost podjetja.

* Prispevanje k X je torej v poslovnem interesu podjetja.

**Še nikoli nisem videl, da bi ta argument odpovedal, če je bilo dovolj motivacije.** Vendar sem prepričan, da obstajajo izjeme. Pomembno si je zapomniti, da ne zagovarjate dejanskega izvajanja dela ali ocene časovne obveznosti oziroma donosnosti naložbe; zagovarjate možnost. Pripravljeni pa bi morali biti navesti konkretne primere vrste prispevkov, ki bi jih lahko dali.

## Korak 1: Spoznavanje terena

**Pogosto vidim, da razvijalci ta korak preskočijo in takoj oddajo popravek.** To lahko privede do frustracij za vas in za vzdrževalce. Hiter pregled morebitnega opredeljenega postopka prispevanja in postavitev v kožo vzdrževalcev pogosto prepreči takšne težave.

**Kakšen je postopek prispevanja?** Ali morate najprej podpisati CLA? Ali so zahtevki za združitev (pull requests) v repozitoriju dobrodošli? Ali najdete primere prispevkov od zunaj? Kako so se vzdrževalci odzvali na zahtevek za prispevek? Se lahko iz tega kaj naučite?

**Kako dejavni so vzdrževalci?** Ali pregledujejo popravke vsak dan ali se zdi, da je to bolj občasno? Ali opazite kakšne vzorce v tem, kako in kdaj odgovarjajo na vprašanja? Ali obstaja model skupnega vzdrževanja ali en sam lastnik? Če je skupno, kdo se zdi v zadnjem času najdejavnejši?

**Koliko časa bo to realno trajalo?** Kakšna je zakasnitev med odprtjem zahtevka za združitev in njegovo združitvijo? Kolikšen del tega je čakanje na avtorja popravka in kolikšen na povratne informacije vzdrževalcev? Koliko popravkov boste po vaši oceni potrebovali in ali jih je treba izvesti zaporedno? Iz tega običajno dobite okvirno oceno, imam pa tudi hevristiko: za popravek napake računajte od dveh tednov do enega meseca, za večje delo na novih funkcionalnostih pa od treh mesecev do enega leta. Veliko je odvisno od tega, koliko pozornosti namenite spremljanju postopka.

## Korak 2: Pridobitev podpore vzdrževalcev

**Pri majhnih spremembah lahko ta korak običajno preskočite.** Če pa razmišljate o kakršnih koli pomembnih spremembah kodne baze, bo čas, vložen tu, celoten postopek bistveno olajšal. Vaš cilj je najti vsaj enega vzdrževalca, ki bo zagovornik vaše spremembe.

**Srečajte vzdrževalce tam, kjer so.** Ali imajo kanal na Slacku, v katerem usklajujejo spremembe in delijo informacije? Dvotedenski sestanek posebne interesne skupine (SIG)? Poštni seznam? Ugotovite, kateri način komunikacije jim je ljubši, in se nato predstavite. Povejte nekaj o sebi, zakaj vas zanima prispevanje k projektu in katero težavo poskušate rešiti.

**Sledite formalnemu postopku predlogov.** Če projekt uporablja sistem predlogov (npr. Kubernetes Enhancement Proposal [KEP]), se pozanimajte, kako oddati predlog. Z vzdrževalci se lahko pogovorite pred oddajo predloga ali pa jih obvestite po oddaji. Še vedno menim, da je tu pomembna »topla predaja«, torej da vzdrževalce osebno kontaktirate in jim sporočite, da ste odprti za pogovor in resno nameravate začeti postopek pomembnejšega prispevka.

**Dogovorite se o obsegu in vodite sled dokumentov.** Če se v pogovorih z vzdrževalci dogovorite o obsegu svojega prispevka in, kar je pomembno, o tem, kaj velja za izven obsega, poskrbite, da to nekje javno zapišete. To lahko pomaga zagotoviti kontekst drugim vzdrževalcem, ki bodo delo morda pregledovali pozneje. Običajno bi te informacije morale biti tudi v dokumentu predloga, če tak postopek obstaja, vendar so dodatni zapisi vseeno koristni.

## Korak 3: Opravljanje dela

**Ne bojte se razcepitve (fork).** Nekateri ob besedi »fork« zdrznejo. Osebno, kadar delam na odprtokodnih prispevkih, vedno razcepim projekt, popravke naredim v razcepu in ta razcep nekaj časa uporabljam interno. Tehtate med hitrostjo dostave (takojšnja uporaba vašega popravka) in bremenom vzdrževanja (vzdrževanje vašega razcepa skozi posodobitve); v mojih delovnih okoljih je prvo običajno pretehtalo drugo, odvisno od tega, kako pogosto pričakujete prevzem sprememb iz izvornega projekta. Interna razcepitev vam omogoča tudi, da svoje spremembe preizkusite v resničnem okolju, preden popravke oddate izvornemu projektu. Tako pogosto odkrijem napake ali popravim napačne predpostavke o tem, kako nekaj deluje v praksi.

**Delajte nazaj od svojega konkretnega želenega izida.** Poiščite splošen mehanizem, ki pomaga doseči ta izid (in morda tudi druge). Na primer, v tem starem popravku za webpack sem želel način, kako v imena datotek, ki jih zgradi webpack, vstaviti SHA Git commita. Namesto da bi ta primer kodiral izrecno, sem predlagal način, kako vtičnikom omogočiti podporo za nove označevalce mest v vzorcih imen datotek. To mi je omogočilo, da svoje potrebe rešim v ločenem vtičniku, in zdi se, da je bilo to skozi leta koristno tudi drugim.

**Dodajte teste.** Če ste v kodi našli napako, to verjetno pomeni, da za tisto obnašanje ni bilo dovolj dobrega testa. Dodajte test, ki brez vašega popravka odpove, z njim pa uspe. Če dodajate novo funkcionalnost, poskrbite za dobro pokritost. Vzdrževalci bodo na koncu odgovorni za napake v vaši kodi, vaša naloga pa je to breme čim bolj zmanjšati. Včasih ni ustrezne testne infrastrukture za izražanje testov, ki jih potrebujete. V tem primeru vprašajte vzdrževalce za mnenje, kako naprej; pogosto bodo sprejeli manjšo pokritost s testi, saj sami iščejo splošno rešitev za testiranje tega dela kode.

**Vsak popravek naj bo ena atomarna sprememba.** Opredelitev »spremembe« je tu odprta za razlago. Če obsežno delate v odprtokodnem projektu in izvajate veliko funkcionalnost, ki posega na številna področja kode, bi verjetno morali vsak del izvedbe razdeliti na samostojen popravek, ki cilja na podmnožico kodne baze. To deluje najbolje, kadar je širši kontekst vašega dela znan in formalno spremljan; vsi projekti nimajo take infrastrukture. Svoje popravke rad omejim na ozek obseg, da zmanjšam kontekstno breme za pregledovalca. Na primer, ko sem delal na večji funkcionalnosti, sem najprej prepoznal en (precej velik) preoblikovalni poseg, ki bi izvedbo funkcionalnosti olajšal. Za to spremembo sem oddal en popravek, nato pa še en popravek za minimalno izvedbo funkcionalnosti.

**Če je vaša atomarna sprememba še vedno velika, jo razdelite na iterativne commite.** V zadnjem primeru popravka sem ga razdelil na več commitov, da je pregled lažji in da se vidi miselni proces. Commite bi lahko razdelil na ločene zahtevke za združitev, vendar se mi je zdelo, da zmanjšam kognitivno breme (za pregledovalce), če je vse v enem zahtevku, na katerega se je mogoče sklicevati in ga iterativno izboljševati. Če imate commite tako strukturirane, jih lahko pozneje vedno razdelite na ločene zahtevke.

**Preoblikovanje (refactoring) naj bo čim manjše.** Morda vas bo mikalo, da »počistite« druge dele kode, ki niso neposredno povezani z vašo kodo. Morda je težko, a poskusite tem impulzom ne popustiti. Vsako nepotrebno preoblikovanje, še posebej glede berljivosti ali sloga kode, poveča delo pregledovalca in zamegli sporočilo o tem, kaj z vašim popravkom dejansko želite doseči. Preoblikovanje omejite le na to, kar je nujno za izvedbo vaše spremembe. Pozneje se lahko vrnete in preoblikovanje opravite, če želite. Zahtevki za popravke so tudi dobra priložnost, da vzdrževalce vprašate, kako bi gledali na tako preoblikovanje v prihodnosti, s čimer dobite zgodnjo podporo.

**Ohranite združljivost za nazaj.** Odprtokodni projekti se zelo široko uporabljajo in ne morete poznati vseh načinov, na katere se uporabljajo danes. Verjetno ste se že kdaj opekli, ker je knjižnica spremenila privzeto obnašanje ali površino API-ja brez dviga glavne različice. Glavne različice so za odprtokodno kodno bazo veliki koraki, in če svojo spremembo vežete na izdajo z lomljivimi spremembami, se bo čas, do katerega bo vaša sprememba na voljo, drastično podaljšal. Zato si prizadevajte, da vse, kar storite, ne bo pokvarilo obstoječega obnašanja.

## Korak 4: Drugo delo

**Napišite dobro dokumentacijo.** Dokumentacijo morate napisati za vse nove zmožnosti, ki jih dodajate projektu. Včasih je treba dodati povsem nov razdelek dokumentacije! Mislim, da mi ni treba dokazovati koristi dokumentacije in kako frustrirajoče je, kadar je močno primanjkuje. Če vam je ta naloga posebej težka, sklepam, da so veliki jezikovni modeli (LLM) dandanes precej dobri v pisanju dokumentacije in bi lahko bili dobro orodje za povzemanje delovanja funkcionalnosti v bolj užitni obliki. Tega sam še nisem preizkusil in vso dokumentacijo še vedno pišem ročno.

**Primeri so prav tako dokumentacija.** Tehnična dokumentacija odprtokodne kode je običajno vrste »tehnični priročnik«. A to je le ena vrsta dokumentacije. Primeri dodajo več okusa »kako to storiti« in včasih je pokazati res boljše od razlage. Če kodi dodajate novo funkcionalnost, zagotovite nekaj primerov, kako jo uporabiti.

## Korak 5: Ciljna ravnina

**Proaktivno stopite v stik z vzdrževalci.** Če gre za večjo spremembo, uporabite kanale in povezave, ki ste jih vzpostavili v 2. koraku. Vzdrževalci bodo morda želeli o vaši spremembi formalno razpravljati v okviru svojih postopkov, z opozorilom, da je vaš popravek pripravljen za pregled, pa jim lahko pomagate določiti prednost. Pri manjših spremembah tega običajno ne počnem, saj se mi zdi nekoliko moteče, če vzdrževalce brez potrebe opozarjam na nekaj, o čemer so bili že obveščeni prek samega zahtevka za popravek.

**Vljudno občasno preverite, da povečate vidnost.** Če mi ne uspe pritegniti pozornosti na zahtevek za popravek, običajno počakam teden ali dva in nato prijazno opomnim nekaj vzdrževalcev, naj si popravek, prosim, ogledajo, ali pa vprašam, ali moram storiti še kaj. Če to prvič ne deluje, ponovim čez približno teden. Če mine mesec ali tako, začnem biti bolj ustvarjalen in poskusim doseči vzdrževalce prek drugega primernega javnega družabnega kanala. Vedno bodite vljudni in nikoli vsiljivi; četudi mislite, da pomagate projektu, vzdrževalcem hkrati jemljete čas in pozornost.

**Takoj ko pridobite pozornost vzdrževalcev, stopite v akcijo.** Še posebej pri večjih zahtevkih: če dobite prvi pregled kode, se poskusite na povratne informacije odzvati v enem dnevu ali približno tako. S tem je pogovor o popravku vsem še svež v spominu. Vzdrževalec je pravkar porabil čas za zgraditev konteksta o vašem delu s pregledom vaše kode in po mojih izkušnjah ceni hitro nadaljevanje po komentarjih. To je lahko težko uskladiti z lastnimi delovnimi obveznostmi. Poskušam postaviti pričakovanja, da bi moral imeti, ko je popravek v zaključni fazi, nekaj delovnega časa rezerviranega kot rezervo.

## Korak 6: Zaključek

**Če ste prišli do sem, je bil vaš popravek sprejet!** Ko vidite, da se združitev uspešno zaključi, vedno nastopi odličen občutek (olajšanja?). To se ne zgodi vedno – imam nekaj zahtevkov za združitev, ki že leta čakajo in zbirajo curek žalostnih komentarjev »+1«. Kot pragmatičnemu prispevkarju mi to ni tako pomembno, saj običajno pomeni, da se koda počasi razvija in zato vzdrževanje lastnega razcepa ni preveč dela.

**Zahvalite se vzdrževalcem, ki so pregledali vašo kodo.** Biti vzdrževalec je pogosto nehvaležna naloga, zato mislim, da iskrena zahvala veliko pomeni. Iz pregledov kode z odprtokodnimi vzdrževalci se pogosto veliko naučim in to vidim kot darilo. Zahvalo lahko preprosto pustite v pogovoru ob popravku ali pa jim pišete neposredno, kar se zdi primernejše glede na vašo dosedanjo komunikacijo z njimi.

**Zmanjšajte svoj dejavnik avtobusa (bus factor).** Ste začeli delo na daljšem nizu povezanih funkcionalnosti? Če da, poskrbite, da nekje jasno dokumentirate, kateri so naslednji koraki dela. Zgodi se lahko marsikaj. Lahko vas zaposlijo druge delovne obveznosti, ki zavzamejo vso vašo pozornost, lahko izgubite službo, vaše podjetje lahko sploh preneha uporabljati programsko opremo, ki ste jo popravili. Vseeno pa bo morda nekdo pozneje želel dokončati, kar ste začeli. To bi moralo biti mogoče brez vaše udeležbe.

**Svoje popravke prenesite nazaj v interno okolje.** Če ste delali na zasebnem razcepu kode, poskrbite, da svoje spremembe prenesete nazaj v svoj razcep. Morda vam je celo uspelo, da razcepa sploh ne potrebujete več!
