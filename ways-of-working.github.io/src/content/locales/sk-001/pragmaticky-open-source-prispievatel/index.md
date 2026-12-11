# Pragmatický prispievateľ do open source

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Úryvky upravené so zameraním na hlavné body.

Obsah:

* Krok 0: Porozprávajte sa s právnikmi
* Krok 1: Zistite, ako veci fungujú
* Krok 2: Získajte podporu správcov
* Krok 3: Urobte prácu
* Krok 4: Urobte ďalšiu prácu
* Krok 5: Cieľová rovinka
* Krok 6: Uzavrite to

Občas mám pocit, že programátori v zamestnaneckom pomere sa vyhýbajú oprave alebo rozšíreniu open source kódu kvôli nejakej kombinácii nasledujúcich dôvodov:

* Nemyslia si, že je to súčasť ich práce.

* Ich zamestnávateľ si nemyslí, že je to súčasť ich práce, a/alebo nemá potrebnú právnu infraštruktúru a vôľu.

* V minulosti ich frustrovali zamietnuté alebo ignorované žiadosti o začlenenie zmien.

* Obávajú sa časovej náročnosti celého procesu.

Sú to pochopiteľné bariéry, ktoré by som chcel odstrániť. Všeobecnejšie povedané, mám s týmto sprievodcom dva ciele.

Po prvé, dúfam, že podporím budovanie spoločných znalostí, ktoré open source softvér predstavuje. Najmä ak pracujete vo väčších prostrediach alebo patríte medzi prvých používateľov sľubných nových technológií, máte skvelú príležitosť všimnúť si problémy a oblasti na zlepšenie, ktoré môžu prospieť všetkým.

Po druhé, chcem poskytnúť príručku, ako takúto prácu úspešne robiť, a stanoviť očakávania, čo môžete očakávať vy a čo sa bude očakávať od vás. Za roky som prispel do mnohých projektov, zvyčajne podľa vzoru: nájdem kód, ktorý rieši 95 % môjho problému, a zvyšných 5 % prispejem späť. Pracoval som aj rozsiahlejšie v jedinej open source komunite, OpenStack, kde sú verejné príspevky a distribuovaná koordinácia normou.


## Krok 0: Porozprávajte sa s právnikmi

**Skôr než urobíte čokoľvek iné, získajte súhlas svojho právneho oddelenia.** Aj keď prispievate do projektu, ktorý nemá Zmluvu o licencii prispievateľa (CLA), máte povinnosť zabezpečiť, že nepridávate riziko svojej spoločnosti ani sebe. V ideálnom prípade tento rozhovor vyústi do súhlasu s podpisom preskúmaných CLA; firemné CLA (CCLA), ak ich projekt podporuje, môžu umožniť samoobslužné udeľovanie licencií novým členom vášho tímu a sú oveľa odolnejšie voči budúcim zmenám než individuálne CLA viazané na jedného zamestnanca.

Môže to byť trochu boj do kopca, ale podľa mojich skúseností je to väčšinou boj o čas. Možno budete potrebovať trpezlivosť, aby ste všetkým zainteresovaným stranám prešli obchodný prípad pre prispievanie späť do open source a všetky možné riziká. Zvyčajne sa opieram o nasledujúci argument:

* Momentálne používame open source systém X a ten poskytuje obchodnú hodnotu prostredníctvom možností a nákladovej efektívnosti, t. j. zvyčajne je zadarmo — „ako pivo“.

* Napriek tomu nezvláda nejaký nový obchodný prípad použitia bez úprav.

* Úsilie na úpravu je malé v porovnaní s obchádzaním obmedzenia.

* Nepotrebujeme a nebudeme odhaľovať proprietárny kód.

* Súkromné prispôsobenie kódu (forkovanie) prináša dlhodobé náklady na údržbu a pridáva riziko. Je pravdepodobné, že X sa v budúcnosti zmení spôsobom, ktorý bude vyžadovať významné prepracovanie našich úprav, a tak nám zablokuje bezpečnostné aktualizácie.

* Verejné prispôsobenie kódu toto riziko znižuje a (najmä ak je X v odvetví dobre známe) môže dokonca pritiahnuť nové talenty tým, že zvýši viditeľnosť spoločnosti.

* Prispievanie do X je teda v najlepšom záujme firmy.

**Nikdy som nevidel, že by tento argument zlyhal, ak bola dostatočná motivácia.** Som si však istý, že existujú výnimky. Treba pamätať na to, že nepresadzujete samotné vykonanie práce ani neodhadujete časovú náročnosť či návratnosť investície; obhajujete možnosť. Mali by ste však byť pripravení uviesť konkrétne príklady typov príspevkov, ktoré by ste mohli robiť.

## Krok 1: Zistite, ako veci fungujú

**Často vidím vývojárov, ako tento krok preskočia a idú rovno odoslať záplatu.** To môže viesť k frustrácii vás aj správcov. Rýchla kontrola prípadného definovaného procesu prispievania a vcítenie sa do role správcov takýmto problémom často predchádza.

**Aký je proces prispievania?** Musíte najprv podpísať CLA? Sú v repozitári vítané pull requesty? Nájdete príklady príspevkov zvonka? Ako správcovia na žiadosť o príspevok reagovali? Môžete sa z toho niečo naučiť?

**Aktívni sú správcovia?** Posudzujú záplaty denne, alebo skôr sporadicky? Všimli ste si nejaké vzory v tom, ako a kedy odpovedajú na otázky? Existuje model zdieľanej správy, alebo je jediný vlastník? Ak je zdieľaná, kto sa v poslednom čase zdá byť najaktívnejší?

**Ako dlho to realisticky bude trvať?** Aká je latencia medzi otvorením pull requestu a jeho zlúčením? Koľko z toho je čakanie na autora záplaty a koľko na spätnú väzbu od správcov? Koľko záplat podľa vás budete potrebovať a musia sa robiť sériovo? Z toho zvyčajne získate hrubý odhad, ale mám aj heuristiku: počítajte s dvoma týždňami až mesiacom, kým sa dostane oprava chyby, a s tromi mesiacmi až rokom pri väčšej práci na novej funkcii. Veľa z toho závisí od toho, koľko pozornosti procesu venujete.

## Krok 2: Získajte podporu správcov

**Pri malých zmenách môžete tento krok zvyčajne preskočiť.** Ak však uvažujete o akýchkoľvek významných zmenách v kódovej základni, investovanie času sem celý proces výrazne zjednoduší. Vaším cieľom je nájsť aspoň jedného správcu, ktorý bude vašu zmenu podporovať.

**Stretnite sa so správcami tam, kde sú.** Majú kanál na Slacku, ktorý používajú na koordináciu zmien a zdieľanie informácií? Dvojtýždenné stretnutie skupiny so spoločným záujmom (SIG)? Mailing list? Zistite, aký komunikačný spôsob preferujú, a potom sa predstavte. Povedzte niečo o sebe, prečo máte záujem prispievať do projektu a aký problém sa snažíte vyriešiť.

**Dodržte formálny proces návrhov.** Ak projekt používa systém návrhov (napr. Kubernetes Enhancement Proposal [KEP]), naučte sa, ako návrh predložiť. So správcami sa môžete porozprávať pred podaním návrhu, alebo ich informovať po jeho podaní. Stále si myslím, že „teplé odovzdanie“ je tu dôležité: osobne sa správcom ozvať a dať im vedieť, že ste otvorení diskusii a beriete vážne začiatok procesu významného príspevku.

**Dohodnite sa na rozsahu a uchovávajte záznam.** Ak sa v rozhovoroch so správcami zhodnete na rozsahu vášho príspevku a, čo je dôležité, aj na tom, čo sa považuje za mimo rozsahu, uistite sa, že to niekde verejne zapíšete. Môže to pomôcť poskytnúť kontext iným správcom, ktorí budú prácu neskôr posudzovať. Vo všeobecnosti by tieto informácie mali byť aj v dokumente návrhu, ak takýto proces existuje, no ďalšie záznamy sú stále užitočné.

## Krok 3: Urobte prácu

**Nebojte sa forkovať.** Niektorí ľudia sa pri slove „fork“ zdráhajú. Osobne vždy, keď pracujem na open source príspevkoch, projekt forknem, záplaty urobím tam a fork nejaký čas interne používam. Robíte kompromis medzi rýchlosťou dodania (okamžité využitie vašej záplaty) a záťažou údržby (nosenie vášho forku cez aktualizácie); na mojich pracoviskách prvé zvyčajne prevážilo nad druhým, podľa toho, ako často očakávate preberanie zmien z upstreamu. Interné forkovanie vám tiež umožňuje otestovať zmeny v reálnom prostredí skôr, než záplaty odošlete upstreamu. Takto často nájdem chyby alebo môžem opraviť mylné predpoklady o tom, ako niečo funguje v praxi.

**Pracujte spätne od svojho konkrétneho požadovaného výsledku.** Snažte sa nájsť všeobecný mechanizmus, ktorý pomáha dosiahnuť tento výsledok (a možno aj iné). Napríklad v tejto starej záplate pre webpack som chcel spôsob, ako vložiť SHA gitového commitu do názvu súborov zostavených webpackom. Namiesto toho, aby som tento prípad kódoval explicitne, navrhol som spôsob, ako umožniť pluginom poskytovať podporu pre nové zástupné symboly vzorov názvov súborov. To mi umožnilo vyriešiť moju potrebu v samostatnom plugine a zdá sa, že to za roky pomohlo aj iným.

**Pridajte testy.** Ak ste našli chybu v nejakom kóde, pravdepodobne to znamená, že pre dané správanie neexistoval dostatočne dobrý test. Pridajte test, ktorý bez vašej záplaty zlyhá a s vašou záplatou prejde. Ak pridávate novú funkcionalitu, zabezpečte dobré pokrytie. Správcovia budú nakoniec zodpovední za chyby vo vašom kóde a vašou úlohou je túto záťaž čo najviac znížiť. Niekedy sa stane, že neexistuje vhodná testovacia infraštruktúra na vyjadrenie testov, ktoré potrebujete. V takom prípade sa obráťte na správcov a opýtajte sa na ich názor, ako postupovať; často budú súhlasiť s menším pokrytím testami, pretože pracujú na všeobecnom riešení testovania tejto časti kódu.

**Každá záplata nech je jednou atomickou zmenou.** Definícia „zmeny“ je tu otvorená výkladu. Ak intenzívne pracujete na open source projekte a implementujete veľkú funkciu, ktorá zasahuje do mnohých častí kódu, mali by ste pravdepodobne rozdeliť každú časť implementácie do samostatnej záplaty zameranej na podmnožinu kódovej základne. Funguje to najlepšie, ak je širší kontext vašej práce známy a formálne sledovaný; nie každý projekt má takúto infraštruktúru. Rád udržiavam rozsah záplat malý, aby som minimalizoval kontextovú záťaž recenzenta. Napríklad pri práci na väčšej funkcii som najprv identifikoval jeden (pomerne veľký) refaktoring, ktorý by implementáciu funkcie uľahčil. Odoslal som jednu záplatu pre túto zmenu a potom jednu záplatu pre minimálnu implementáciu funkcie.

**Ak je vaša atomická zmena stále veľká, rozdeľte ju na iteratívne commity.** V poslednom spomínanom príklade som záplatu rozdelil na niekoľko commitov, aby sa ľahšie posudzovala a bolo vidno myšlienkový postup. Mohol som commity rozdeliť do samostatných pull requestov, ale zdalo sa mi, že kognitívnu záťaž (pre recenzentov) znižuje, keď je všetko v jednom pull requeste, na ktorý sa dá odkazovať a opakovane ho upravovať. Ak máte commity takto štruktúrované, vždy ich môžete neskôr rozdeliť do samostatných žiadostí.

**Refaktoring obmedzte na minimum.** Môžete mať pokušenie „upratať“ iné časti kódu, ktoré nesúvisia špecificky s vaším kódom. Môže to byť ťažké, ale mali by ste sa týmto impulzom pokúsiť nepodľahnúť. Akýkoľvek zbytočný refaktoring, najmä ak ide o čitateľnosť alebo štýl kódu, zvyšuje prácu recenzenta a narúša posolstvo toho, čo sa vlastne svojou záplatou snažíte dosiahnuť. Obmedzte refaktoring len na to, čo je nevyhnutné, aby bola vaša zmena možná. Neskôr sa môžete vrátiť a refaktoring urobiť, ak chcete. Žiadosti o záplatu sú tiež dobrou príležitosťou opýtať sa správcov, ako by sa pozerali na takýto refaktoring v budúcnosti, a získať tak skorú podporu.

**Zachovajte spätnú kompatibilitu.** Open source projekty sa široko využívajú a nemôžete poznať všetky spôsoby, ako sa dnes používajú. Pravdepodobne ste sa už niekedy popálili, keď knižnica zmenila predvolené správanie alebo svoje API bez zvýšenia hlavnej verzie. Hlavné verzie sú pre open source kódovú základňu veľké kroky a ak svoju zmenu viažete na vydanie s prelomovými zmenami, drasticky to predĺži čas, kým bude vaša zmena dostupná. Preto sa snažte zabezpečiť, aby to, čo urobíte, nenarušilo existujúce správanie.

## Krok 4: Urobte ďalšiu prácu

**Napíšte dobrú dokumentáciu.** Pre každú novú schopnosť, ktorú do projektu pridávate, by ste mali napísať dokumentáciu. Niekedy treba pridať úplne novú sekciu dokumentácie! Nemyslím si, že je potrebné argumentovať prínosmi dokumentácie a tým, aké frustrujúce je, keď dokumentácia mimoriadne chýba. Ak je to pre vás obzvlášť ťažká úloha, tipujem, že LLM sú dnes pri písaní dokumentácie dosť dobré a mohli by byť dobrým nástrojom na zhrnutie, ako funkcia funguje, v ľahšie stráviteľnej podobe. Sám som to ešte nevyskúšal a stále píšem všetku dokumentáciu ručne.

**Príklady sú tiež dokumentácia.** Technická dokumentácia open source kódu je zvyčajne typu „technická referencia“. To je však len jeden druh dokumentácie. Príklady pridávajú viac príchuť „návodu“ a niekedy je ukázať skutočne lepšie než povedať. Ak pridávate do kódu ďalšiu funkciu, mali by ste poskytnúť niekoľko príkladov jej použitia.

## Krok 5: Cieľová rovinka

**Aktívne kontaktujte správcov.** Ak ide o väčšiu zmenu, využite kanály a kontakty, ktoré ste vytvorili v kroku 2. Správcovia môžu chcieť vašu zmenu formálne prediskutovať ako súčasť vlastných procesov a upozornenie, že vaša záplata je pripravená na posúdenie, im môže pomôcť určiť, ako ju uprednostniť. Pri menších zmenách to zvyčajne nerobím, pretože mi príde trochu otravné pingať správcov kvôli niečomu, o čom už boli v podstate informovaní samotnou žiadosťou o záplatu.

**Slušne sa pravidelne pripomínajte, aby ste zvýšili viditeľnosť.** Ak mám problém dostať na žiadosť o záplatu akékoľvek oči, zvyčajne počkám týždeň alebo dva a potom milo oslovím niekoľko správcov s prosbou, aby sa na záplatu prosím pozreli, alebo či môžem urobiť ešte niečo iné. Ak to nezaberie na prvý raz, urobím to znova približne o týždeň. Ak uplynie zhruba mesiac, začnem byť kreatívnejší a skúsim ich zastihnúť na inom vhodnom verejnom sociálnom kanáli. Vždy buďte zdvorilí a v žiadnom prípade nie dotieraví; aj keď si myslíte, že projektu pomáhate, berete aj čas a pozornosť správcov.

**Hneď ako získate pozornosť správcov, konajte.** Najmä pri väčších žiadostiach, ak dostanete prvú recenziu svojho kódu, snažte sa odpovedať na spätnú väzbu do jedného dňa. Vďaka tomu zostane konverzácia o záplate pre všetkých čerstvá. Správca práve strávil čas budovaním kontextu o vašej práci recenziou vášho kódu a podľa mojej skúsenosti oceňujú rýchle nadviazanie na komentáre. Môže byť ťažké to vyvážiť podľa vlastných pracovných záväzkov. Snažím sa nastaviť očakávania tak, že keď je záplata v záverečných fázach, mal by som mať vyhradený pracovný čas ako rezervu.

## Krok 6: Uzavrite to

**Ak ste sa dostali až sem, vaša záplata bola prijatá!** Vždy je skvelý pocit (úľavy?), keď vidíte úspešné dokončenie zlúčenia. Nie vždy sa to stane — mám niekoľko pull requestov, ktoré roky ležia a zbierajú pramienok smutných komentárov „+1“. Pre pragmatického prispievateľa to nie je veľký problém, pretože to zvyčajne naznačuje, že kód sa vyvíja pomaly, a preto nie je príliš náročné udržiavať si vlastný fork.

**Poďakujte správcom, ktorí váš kód posúdili.** Byť správcom je často nevďačná úloha, preto zisťujem, že úprimné poďakovanie zaváži. Z recenzií kódu s open source správcami sa často veľa naučím a vnímam to ako dar. Môžete jednoducho zanechať poďakovanie v konverzácii pri záplate, alebo ich osloviť priamo, podľa toho, čo sa zdá vhodnejšie vzhľadom na vašu doterajšiu komunikáciu.

**Znížte svoj bus factor.** Začali ste pracovať na dlhšej sade súvisiacich funkcií? Ak áno, zabezpečte, aby boli ďalšie kroky práce niekde jasne zdokumentované. Môže sa stať veľa vecí. Môžete sa zapojiť do iných pracovných záväzkov, ktoré zaberú všetku vašu pozornosť, môžete prísť o prácu, vaša spoločnosť môže prestať softvér, ktorý ste záplatovali, úplne používať. Napriek tomu môže niekto neskôr prísť a dokončiť, čo ste začali. Malo by to byť možné aj bez vašej účasti.

**Vráťte svoje záplaty interne.** Ak ste pracovali na súkromnom forku kódu, snažte sa zmeny vrátiť do svojho forku. Možno ste dokonca umožnili fork prestať úplne používať!
