# Nepísané zákony inžinierstva v Stedi

Tento dokument zachytáva základné piliere inžinierskej kultúry v Stedi. Dôsledkom dodržiavania tohto rámca sa môže vývoj produktu občas úplne zastaviť. Samotná práca môže byť únavná a frustrujúca. Pokrok môže trvať mnohonásobne dlhšie, než by trval pri použití iných metód.

Tento vplyv je krátkodobý, nepodstatný a nakoniec irelevantný. Rámec je v súlade s našimi dlhodobými ambíciami; nič nie je dôležitejšie než udržiavanie vysokej laťky v týchto dimenziách.

To je rozdiel medzi zásadami a preferenciami: zásady sú to, čo robíte bez ohľadu na cenu – všetko ostatné je len preferencia.

### Kľúčové zásady

* Minimalizujte dlhodobú prevádzkovú drinu.

* Eliminujte plytvanie.

### Postupy

Nasledujúce postupy predstavujú absolútne minimálne očakávanie voči všetkým tímom:

* Bezpečnosť je úloha číslo nula.

  * Nič nie je dôležitejšie než zabezpečenie našich systémov.

* Uprednostnite pohotovosť (on-call).

  * Zaveďte dôkladné a pragmatické upozornenia a alarmy.

  * Východisková hodnota upozornení a alarmov sa očakáva nulová.

  * Uprednostnite prácu na odstraňovaní príčin výziev (pages) pred všetkým ostatným okrem bezpečnosti.

* Definujte celú infraštruktúru ako kód.

  * Definujte celú produkčnú infraštruktúru ako kód, od zostavovacích a nasadzovacích potrubí až po prevádzkové dashboardy.

  * Automatizujte aktualizácie závislostí a nasadenia do produkcie.

  * Udržiavajte všetky závislosti aktuálne vo všetkých nearchivovaných repozitároch.

  * Závislosti sa môžu aktualizovať jednotlivo alebo v dávkach, v reálnom čase alebo s určitým oneskorením (z dôvodu bezpečnosti alebo pohodlia), ale proces musí byť automatizovaný.

* Skúmajte metriky služieb, časy zostavenia a náklady na infraštruktúru.

  * Prehodnocujte metriky služieb, časy zostavenia a náklady na infraštruktúru (na požiadavku aj celkové výdavky).

  * Cieľom nie je prísne minimalizovať tieto metriky neobmedzenými investíciami s klesajúcou návratnosťou, ale odhaľovať chyby v konfigurácii alebo implementácii, ktoré spôsobujú zbytočné plytvanie.

* Pritiahnite bolesť dopredu.

  * Keď je budúcnosť služby zaistená (teda keď dosiahne alebo čoskoro dosiahne GA), pritiahnite dopredu technické problémy, ktoré sa s časom zhoršujú (napr. zmeny nekompatibilné so staršími verziami; zásadné architektonické nedostatky).

### Postupy pre postupy

„Najlepšia snaha“ je neúčinná – keby stačila „najlepšia snaha“, všetko by už bolo na svojom mieste!

Namiesto toho zaveďte mechanizmy kontinuálneho zlepšovania – vo všeobecnosti: preventívne kontroly a/alebo detekčné kontroly všade, kde je to možné, s procesom analýzy hlavnej príčiny pre akékoľvek výnimky.

## Výber komponentov

V boji proti entropii používame na typy komponentov nasledujúci rámec priorít:

* Spravované „serverless“ primitíva.

  * Používajte spravované, serverless primitíva (definované ako „cenotvorba podľa využitia s minimálnym alebo žiadnym plánovaním kapacity“) všade, kde je to možné, aj za cenu funkcionality.

  * V rámci týchto možností spravovaných služieb použite primitívum najvyššieho rádu, ktoré vyhovuje danému prípadu použitia.

* Open source knižnice a otvorené štandardy.

  * Tam, kde sa nedá nájsť vhodná spravovaná služba, používajte open source knižnice a prijímajte otvorené štandardy všade, kde je to možné.

* Náš vlastný kód a formáty.

  * Keď sú vyčerpané všetky ostatné možnosti, vybudujeme si to sami.

### Rámec výberu zdrojov komponentov

* Optimalizujte pre súdržnú sadu komponentov namiesto výberu najlepších v svojej triede, aj keď existujú pútavejšie alebo populárnejšie alternatívy.

* Pri výbere sady komponentov investujte do neustále sa znásobujúcich ekosystémov budovaných vysokorýchlostnými organizáciami, ktoré sú filozoficky zosúladené so Stedi. Súčasné ekosystémy zahŕňajú AWS (infraštruktúra) a GitHub (správa zdrojového kódu, zostavovanie a nasadzovanie).

* Nové ekosystémy zavádzajte na jasnej hranici (napr. GitHub na správu zdrojového kódu, zostavovanie a nasadzovanie kódu; AWS na spúšťanie kódu), nie uprostred systému. Napríklad by sme nepoužili databázu hostovanú v PlanetScale v inak čisto AWS backende.

## Refaktorovanie

Často zistíme vhodnejšie spôsoby budovania niečoho (teda vhodnejšie podľa vyššie uvedeného rámca) až po tom, čo sme začali, alebo po tom, čo sme skončili. Napríklad môžeme začať písaním vlastného kódu a až neskôr si uvedomiť, že to, čo sme napísali, je podobné nejakej open source knižnici.

Keď refaktorovanie:

* bude s časom jednoduchšie, počkáme, kým bude jednoduchšie.

* bude s časom ťažšie, urobíme ho bez odkladu.

Vo všeobecnosti je rámcom pri zvažovaní refaktorovania otázka: ak by sme dnes začínali odznova a vedeli všetko, čo vieme teraz, vybudovali by sme to novým spôsobom, ktorý zvažujeme? Ak áno, bude to s časom jednoduchšie alebo ťažšie? Ak by ste to vybudovali novým spôsobom a bude to s časom ťažšie, urobte to hneď.

To však neplatí pre rozsiahle laterálne migrácie (lift-and-shift, ktorý vedie k funkčne rovnocennej zákazníckej skúsenosti) – tie sú mimoriadne nákladné. Snažíme sa im podľa možnosti vyhnúť.


## Komunikácia


### Diskusia o kompromisoch

Ako všetky prístupy k tvorbe softvéru, aj prístup Stedi prináša mnoho kompromisov – vrátane, ale určite nie len:

* Spravované služby, open source knižnice a otvorené štandardy majú často strmú krivku učenia a slabú dokumentáciu; často sú nepružné a chýba im funkcionalita.

* Spravované služby sa ťažšie testujú, pomalšie sa na nich iteruje a ťažšie sa diagnostikujú; sú drahé a majú nepredvídateľné plány vývoja.

* Udržiavanie infraštruktúry ako kódu je únavné a bolestivé.

* Automatizované aktualizácie závislostí rozptyľujú a sú náchylné na chyby.

Tieto isté kompromisy sa budú objavovať znova a znova; ich vymenúvanie pri každej príležitosti rozptyľuje a demoralizuje. Namiesto toho zamerajte diskusie na zmierňovanie. Napríklad:

* „Keďže túto spravovanú službu bude ťažké testovať jednotkovými testami, vymyslime plán, ako môžeme nasadzovať s istotou.“

* „Keďže spätná väzba pri nasadzovaní v cloude je pomalšia než pri lokálnom vývoji, mali by sme investovať do nástrojov, ktoré to urýchlia.“

* „Dokumentácia v tejto knižnici AWS je skromná a zastaraná, preto sa uistime, že k nej prispejeme skoro a často, kým stratíme kontext.“

* „Táto služba AWS nepodporuje funkciu, ktorú budeme neskôr chcieť, preto si naplánujme stretnutie s PM z AWS, aby sme zistili, či je v ich pláne vývoja, skôr než si ju vybudujeme sami.“

### Diskusia o prekážkach

Technológie sa rýchlo vyvíjajú. Všetky funkcie a funkcionalita, ktoré dnes používame, v jednom okamihu neexistovali; funkcie a funkcionalita, ktoré dnes neexistujú, môžu zajtra existovať. A čo je najdôležitejšie, funkcie a funkcionalita, o ktorých si myslíte, že dnes neexistujú, už môžu existovať.

Keď narazíte na prekážku alebo zdanlivú slepú uličku – napríklad keď sa zdá, že určitá spravovaná služba alebo knižnica niečo nedokáže – rozlišujte medzi prípadom, keď ste jednoznačne zistili, že niečo nie je podporované, a prípadom, keď ste vyčerpali nápady, ktoré vás napadli, ale jednoznačne ste nepreukázali, že to nie je možné.

Inými slovami: „Absencia dôkazu“ nie je „dôkaz absencie“. Nesprávne závery o nemožnosti sú pre nás mimoriadne nákladné, najmä preto, že nesprávny záver v jednom kúte Stedi sa rozšíri do celého Stedi.

Niečo je jednoznačné vtedy, keď môžete poskytnúť odkaz na zdrojovú dokumentáciu potvrdzujúcu, že to nie je možné.

* Prijateľné: „Lambda nemôže bežať dlhšie ako 15 minút – pozri dokumentáciu: Function timeout – 900 seconds (15 minutes).“

* Neprijateľné: „X-ray nepodporuje trasovanie medzi účtami [bez citácie].“

Keď ste vyskúšali viacero vecí, ale nepodarilo sa vám to sfunkčniť, nie je to jednoznačné.

* Prijateľné: „Nepodarilo sa mi zabezpečiť tento zdroj AWS cez rolu obmedzenú na nájomcu. Tu je, čo som skúšal…“

* Neprijateľné: „IAM prístup obmedzený na nájomcu na toto nebude fungovať.“

Ak ste vyskúšali viacero vecí a nepodarilo sa vám niečo sfunkčniť, napíšte niekam: „Nepodarilo sa mi to sfunkčniť a dochádzajú mi nápady/čas. Tu je, čo som skúšal…“ Najrýchlejší spôsob, ako tu stratiť dôveryhodnosť, je nesprávne a autoritatívne vyhlásiť, že niečo nie je možné, bez toho, aby ste na to odviedli prácu.

Na druhej strane, ak vidíte, že sa niečo vyhlasuje za nemožné bez podpornej dokumentácie, požiadajte o dokumentáciu. Ak to vidíte a nepožiadate o podklady, znížili ste našu latku technickej dôslednosti.

### Písomná komunikácia

Náš štandard „Dôležité veci zapisujte“ neznamená „zaznamenávajte už vykonané kroky“.

Najdôležitejšou funkciou písania je nástroj na premýšľanie. Z toho vyplýva, že písanie by takmer vždy malo predchádzať konaniu, najmä pri vývoji softvéru.

Paul Graham to pekne vysvetlil v eseji, z ktorej som nižšie prevzal pasáže:

„Písanie o niečom, dokonca aj o niečom, čo dobre poznáte, vám zvyčajne ukáže, že ste to nepoznali tak dobre, ako ste si mysleli. Vyjadrenie myšlienok slovami je prísna skúška.

Keď niečo zverejníte, platí konvencia, že to, čo ste napísali, bolo to, čo ste si mysleli predtým, než ste to napísali. Boli to vaše myšlienky a teraz ste ich vyjadrili. Ale viete, že to nie je pravda.

Nie je to len nutnosť zaviazať svoje myšlienky ku konkrétnym slovám, čo robí písanie takým náročným. Skutočnou skúškou je čítanie toho, čo ste napísali. Musíte predstierať, že ste neutrálny čitateľ, ktorý nevie nič o tom, čo máte v hlave, iba to, čo ste napísali.

Možno existujú ľudia, ktorých myšlienky sú také dokonale sformované, že plynú rovno do slov. Ale nepoznal som nikoho, kto by to dokázal, a keby som stretol niekoho, kto tvrdí, že to dokáže, zdalo by sa mi to dôkazom jeho obmedzení, nie schopností. Veď je to dokonca filmový trop: chlapík, ktorý tvrdí, že má plán na vykonanie niečoho ťažkého, a keď sa ho ďalej vypytujú, poklepe si na hlavu a povie: ‚Všetko je to tu hore.‘ Každý, kto film sleduje, vie, čo to znamená. V najlepšom prípade je plán nejasný a neúplný. Veľmi pravdepodobne v ňom je nejaká neobjavená chyba, ktorá ho úplne znehodnocuje.

V presne vymedzených oblastiach je možné formovať kompletné myšlienky v hlave. Ľudia napríklad dokážu hrať šach v hlave. A matematici dokážu určitý objem matematiky robiť v hlave, hoci sa zdá, že si nie sú istí dôkazom nad určitú dĺžku, kým ho nenapíšu. Ale zdá sa, že to je možné len s myšlienkami, ktoré viete vyjadriť vo formálnom jazyku.

Dôvod, prečo som strávil toľko času budovaním tohto dosť zrejmého bodu, je, že vedie k ďalšiemu, ktorý mnohých ľudí šokuje. Ak zapísanie vašich myšlienok ich vždy robí presnejšími a úplnejšími, potom nikto, kto o téme nepísal, nemá o nej plne sformované myšlienky. A ten, kto nikdy nepíše, nemá plne sformované myšlienky o ničom netriviálnom.

Pripadá im to tak, najmä ak nemajú vo zvyku kriticky skúmať vlastné myslenie. Myšlienky sa môžu zdať úplné. Až keď sa ich pokúsite vyjadriť slovami, zistíte, že nie sú. Takže ak svoje myšlienky nikdy nepodrobíte tejto skúške, nielenže nikdy nebudete mať plne sformované myšlienky, ale ani si to nikdy neuvedomíte.

Vyjadrenie myšlienok slovami rozhodne nie je zárukou, že budú správne. Ani zďaleka. Ale hoci to nie je postačujúca podmienka, je to podmienka nevyhnutná.“

Napísať dokument nie je formálne gesto a požiadať niekoho o dokument k niečomu nie je trest ani mechanizmus kontroly. Písanie dokumentu je spôsob, ako:

* odhaliť požiadavky a predpoklady a

* dosiahnuť jasnosť uvažovania vychádzajúceho z týchto požiadaviek a predpokladov.

Bez tohto kroku má náš softvér len malú nádej, že dlhodobo prinesie výsledky, ktoré chceme.

Upozorňujeme, že dokument nemusí nevyhnutne mať podobu prózy – v niektorých prípadoch môže byť správnym formátom dokumentu navrhovaná špecifikácia API s odrážkovými zoznamami obmedzení, zásad alebo požiadaviek. Cieľom dokumentu je zhmotniť vaše myslenie a zdieľať ho s ostatnými.

Na záver: nie každý tu musí písať dokumenty. Niektorí ľudia chcú len vykonávať a aj pre to je dosť priestoru – ale ak chcete len vykonávať, budete vykonávať plán, architektúru alebo implementáciu opísanú v dokumente niekoho iného. Naša oblasť je príliš zložitá a naše ambície príliš veľké na to, aby sme budovali softvér len tak bezhlavo.
