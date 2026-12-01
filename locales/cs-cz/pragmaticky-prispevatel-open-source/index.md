# Pragmatický přispěvatel do open source

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Výňatek upravený pro lepší zaměření.

Obsah:

* Krok 0: Promluvte si s právním oddělením
* Krok 1: Zjistěte, jak věci stojí
* Krok 2: Získejte podporu správců
* Krok 3: Odveďte práci
* Krok 4: Odveďte ostatní práci
* Krok 5: Cílová rovinka
* Krok 6: Dotáhněte to do konce

Občas mám pocit, že programátoři v zaměstnaneckém poměru se vyhýbají opravování nebo rozšiřování open source kódu kvůli nějaké kombinaci následujících důvodů:

* Nemyslí si, že je to součást jejich práce.

* Jejich zaměstnavatel si nemyslí, že je to součást jejich práce, anebo nemá potřebné právní zázemí a vůli.

* V minulosti je frustrovalo zamítnutí nebo ignorování jejich požadavků na začlenění záplat.

* Obávají se časové náročnosti celého procesu.

Jsou to pochopitelné překážky, které bych rád pomohl odbourat. Obecněji řečeno mám s tímto průvodcem dva cíle.

Zaprvé doufám, že podpořím sdílení znalostí, které open source software představuje. Zvláště pokud pracujete ve velkých prostředích nebo jste prvními uživateli slibných nových technologií, máte skvělou příležitost odhalit problémy a oblasti ke zlepšení, které mohou prospět všem.

Zadruhé chci poskytnout návod, jak tuto práci úspěšně dělat, a nastavit očekávání, co můžete čekat vy a co se bude očekávat od vás. Za ta léta jsem přispěl do mnoha projektů, obvykle podle vzoru: najít kód, který řeší 95 % mého problému, a zbývajících 5 % přispět zpět. Pracoval jsem také obsáhleji v jedné open source komunitě, OpenStack, kde jsou veřejné příspěvky a distribuovaná koordinace běžným stavem.


## Krok 0: Promluvte si s právním oddělením

**Než uděláte cokoli jiného, získejte souhlas svého právního oddělení.** I když přispíváte do projektu, který nemá licenční smlouvu přispěvatele (CLA), máte povinnost zajistit, abyste nepřidávali riziko své firmě ani sobě. V ideálním případě tento rozhovor vyústí v souhlas s podpisem posouzených CLA; firemní CLA (CCLA), pokud je projekt podporuje, mohou umožnit samoobslužné udělování licencí novým členům vašeho týmu a jsou mnohem odolnější do budoucna než individuální CLA vázaná na jednoho zaměstnance.

Může to být trochu boj do kopce, ale podle mých zkušeností je to většinou boj o čas. Možná budete potřebovat trpělivost, abyste všechny zúčastněné provedli obchodním odůvodněním přispívání zpět do open source a případnými riziky. Obvykle se opírám o následující argument:

* Aktuálně používáme open source systém X a přináší nám obchodní hodnotu svými schopnostmi a nákladovou efektivitou, tedy obvykle je zdarma – „jako pivo“.

* Přesto si neporadí s některým novým obchodním případem užití bez úprav.

* Úsilí na úpravu je malé ve srovnání s obcházením omezení.

* Nemusíme a nebudeme zveřejňovat proprietární kód.

* Soukromá úprava kódu (fork) přináší dlouhodobou zátěž údržby a zvyšuje riziko. Je pravděpodobné, že X se v budoucnu změní způsobem, který bude vyžadovat významné přepracování našich úprav, a tím nám zablokuje provádění bezpečnostních aktualizací.

* Veřejná úprava kódu toto riziko snižuje a (zvláště pokud je X v oboru známé) může dokonce pomoci přilákat nové talenty zvýšením viditelnosti firmy.

* Přispívání do X je tedy v nejlepším zájmu podniku.

**Nikdy jsem neviděl, že by tento argument selhal, pokud byla dostatečná motivace.** Jsem si ale jistý, že existují výjimky. Je třeba si pamatovat, že nehájíte skutečné provedení práce ani odhad časové náročnosti či návratnosti investice; obhajujete možnost. Měli byste však být připraveni uvést konkrétní příklady druhu příspěvků, které byste mohli dělat.

## Krok 1: Zjistěte, jak věci stojí

**Často vidím, že vývojáři tento krok přeskočí a rovnou odešlou záplatu.** To může vést k frustraci vás i správců. Rychlá kontrola případného definovaného procesu přispívání a vcítění se do role správců těmto problémům často předchází.

**Jaký je proces přispívání?** Musíte nejdříve podepsat CLA? Jsou na repozitáři vítány pull requesty? Najdete příklady příspěvků zvenčí? Jak správci na žádost o příspěvek reagovali? Můžete se z toho něco naučit?

**Jak aktivní jsou správci?** Kontrolují záplaty denně, nebo spíše sporadicky? Všimnete si nějakých vzorců, jak a kdy odpovídají na dotazy? Existuje model sdílené správy, nebo jediný vlastník? Pokud sdílený, kdo se zdá být v poslední době nejaktivnější?

**Jak dlouho to realisticky potrvá?** Jaká je prodleva mezi otevřením pull requestu a jeho začleněním? Kolik z toho je čekání na autora záplaty a kolik na zpětnou vazbu od správců? Kolik záplat budete podle svého odhadu potřebovat a musí se dělat postupně? Z toho lze obvykle získat hrubý odhad, ale mám také heuristiku: počítejte se dvěma týdny až měsícem, než se opravená chyba dostane dovnitř, a třemi měsíci až rokem u větší práce na funkcích. Hodně záleží na tom, kolik pozornosti procesu věnujete.

## Krok 2: Získejte podporu správců

**U malých změn lze tento krok obvykle přeskočit.** Pokud ale uvažujete o jakýchkoli významných změnách kódové základny, investovaný čas zde celý proces výrazně usnadní. Vaším cílem je najít alespoň jednoho správce, který vaši změnu pomůže prosadit.

**Setkejte se se správci tam, kde jsou.** Mají kanál na Slacku, kde koordinují změny a sdílejí informace? Dvoutýdenní schůzku zvláštní zájmové skupiny (SIG)? Konferenci e-mailem? Zjistěte, jaký způsob komunikace preferují, a pak se představte. Řekněte pár slov o tom, kdo jste, proč máte zájem do projektu přispívat a jaký problém se snažíte vyřešit.

**Dodržte formální proces návrhu.** Pokud projekt používá systém návrhů (např. Kubernetes Enhancement Proposal [KEP]), zjistěte, jak návrh podat. Se správci můžete mluvit před podáním návrhu, nebo je informovat po jeho podání. Stále si myslím, že je zde důležité „vřelé předání“, tedy skutečně se správci osobně spojit a dát jim vědět, že jste otevřeni diskusi a berete vážně zahájení procesu významného příspěvku.

**Dohodněte se na rozsahu a vedte záznam.** Pokud se v rozhovorech se správci shodnete na rozsahu svého příspěvku a, což je důležité, i na tom, co lze považovat za mimo rozsah, zapište to někam veřejně. Může to poskytnout kontext dalším správcům, kteří budou práci později posuzovat. Obecně by tato informace měla být i v návrhovém dokumentu, pokud takový proces existuje, ale jiné záznamy jsou stále užitečné.

## Krok 3: Odveďte práci

**Nebojte se forknout.** Někteří lidé před slovem „fork“ couvnou. Já osobně, když pracuji na příspěvcích do open source, vždy projekt forknu, záplaty udělám tam a fork nějakou dobu používám interně. Děláte kompromis mezi rychlostí dodání (okamžité využití vaší záplaty) a zátěží údržby (udržování forku napříč aktualizacemi); na mých pracovištích obvykle první převáží nad druhým, podle toho, jak často čekáte, že budete přebírat změny z upstreamu. Interní forkování také umožňuje vaše změny prověřit v reálném prostředí, než záplaty odešlete upstreamu. Takto často nacházím chyby nebo mohu opravit mylné předpoklady o tom, jak něco funguje v praxi.

**Pracujte zpětně od svého konkrétního požadovaného výsledku.** Snažte se najít obecný mechanismus, který pomůže dosáhnout tohoto výsledku (a možná i dalších). Například v této staré záplatě webpacku jsem chtěl způsob, jak vložit SHA commitu Gitu do názvu souborů sestavených webpackem. Namísto explicitního kódování tohoto případu jsem navrhl způsob, jak pluginům umožnit podporu nových zástupných symbolů ve vzorech názvů souborů. To mi umožnilo vyřešit mé potřeby v samostatném pluginu a zdá se, že to bylo v průběhu let užitečné i pro další.

**Přidejte testy.** Pokud jste našli chybu v nějakém kódu, pravděpodobně to znamená, že pro dané chování nebyl dost dobrý test. Přidejte test, který bez vaší záplaty selže a s vaší záplatou projde. Pokud přidáváte novou funkcionalitu, zajistěte dobré pokrytí. Správci budou nakonec za chyby ve vašem kódu odpovídat a vaším úkolem je tuto zátěž co nejvíce snížit. Někdy se stane, že neexistuje vhodná testovací infrastruktura pro vyjádření potřebných testů. V tom případě se obraťte na správce a zeptejte se na jejich názor, jak postupovat; často budou souhlasit s menším pokrytím testy, protože pracují na obecném řešení testování této části kódu.

**Každá záplata ať je jedna atomická změna.** Definice „změny“ je zde otevřená výkladu. Pokud intenzivně pracujete na open source projektu a implementujete velkou funkci zasahující mnoho částí kódu, měli byste pravděpodobně rozdělit každou část implementace do samostatné záplaty zaměřené na podmnožinu kódové základny. Nejlépe to funguje, když je širší kontext vaší práce znám a formálně sledován; ne všechny projekty mají takovou infrastrukturu. Své záplaty rád udržuji v malém rozsahu, aby se snížila kontextová zátěž pro posuzovatele. Například při práci na větší funkci jsem nejprve určil jeden (poměrně velký) refaktoring, který by implementaci funkce usnadnil. Odeslal jsem jednu záplatu pro tuto změnu a pak jednu záplatu pro minimální implementaci funkce.

**Pokud je vaše atomická změna stále velká, rozdělte ji do iterativních commitů.** V posledně zmíněné ukázkové záplatě jsem ji rozdělil do několika commitů, aby se snáze posuzovala a bylo vidět myšlenkový postup. Mohl jsem je rozdělit do samostatných pull requestů, ale zdálo se mi, že kognitivní zátěž (pro posuzovatele) je menší, když je vše v jednom pull requestu, na který lze odkazovat a který lze iterovat. Pokud jsou commity takto strukturovány, můžete je později vždy rozdělit do samostatných požadavků.

**Refaktoring omezte na minimum.** Můžete být v pokušení „uklidit“ jiné části kódu, které přímo nesouvisejí s vaším kódem. Může to být těžké, ale snažte se těmto nutkáním nepodlehnout. Jakýkoli zbytečný refaktoring, zvláště pokud se týká čitelnosti nebo stylu kódu, přidává práci posuzovateli a narušuje sdělení toho, čeho svou záplatou skutečně chcete dosáhnout. Omezte refaktoring jen na to, co je nezbytné, aby byla vaše změna možná. Později se můžete vrátit a refaktoring provést, pokud chcete. Požadavky na záplaty jsou také dobrou příležitostí zeptat se správců, jak by na takový refaktoring v budoucnu pohlíželi, a získat tak předběžnou podporu.

**Zachovejte zpětnou kompatibilitu.** Open source projekty jsou široce využívány a nemůžete znát všechny způsoby, jak se dnes používají. Pravděpodobně vás někdy popálilo, když knihovna změnila výchozí chování nebo rozhraní API bez zvýšení hlavní verze. Hlavní verze jsou pro open source kódovou základnu velkým krokem, a pokud svou změnu navážete na vydání s narušující změnou, drasticky se prodlouží doba, než bude vaše změna dostupná. Proto dbejte na to, aby cokoli uděláte, nenarušilo stávající chování.

## Krok 4: Odveďte ostatní práci

**Pište dobrou dokumentaci.** Měli byste napsat dokumentaci ke každé nové schopnosti, kterou do projektu přidáváte. Někdy je třeba přidat zcela novou sekci dokumentace! Myslím, že nemusím obhajovat přínosy dokumentace ani to, jak frustrující může být, když zoufale chybí. Pokud je pro vás tento úkol obzvlášť obtížný, hádám, že LLM jsou dnes v psaní dokumentace docela dobré a mohly by být dobrým nástrojem pro shrnutí fungování funkce ve stravitelnější podobě. Sám jsem to ještě nezkoušel a veškerou dokumentaci stále píšu ručně.

**Příklady jsou také dokumentace.** Technická dokumentace open source kódu je obvykle typu „technická reference“. To je však jen jeden druh dokumentace. Příklady přidávají více příchuť „návodu“ a někdy je ukázat skutečně lepší než vyprávět. Pokud přidáváte další funkci, měli byste poskytnout několik příkladů jejího použití.

## Krok 5: Cílová rovinka

**Aktivně kontaktujte správce.** Pokud jde o větší změnu, využijte kanály a spojení, která jste vytvořili v kroku 2. Správci mohou chtít vaši změnu formálně projednat v rámci vlastních procesů a upozornění, že je vaše záplata připravena k posouzení, jim může pomoci určit její prioritu. U menších změn to obvykle nedělám, protože mi přijde trochu otravné pingat správce kvůli něčemu, o čem už byli v podstatě informováni samotným požadavkem na záplatu.

**Zdvořile se pravidelně připomeňte, abyste zvýšili viditelnost.** Pokud mám potíže získat pro požadavek na záplatu nějakou pozornost, obvykle počkám týden nebo dva a pak správce mile oslovím a požádám je, aby se prosím na záplatu podívali, nebo zda mám udělat ještě něco jiného. Pokud to napoprvé nepomůže, udělám to znovu asi za týden. Pokud uplyne měsíc či tak nějak, začnu být kreativnější a zkusím je zastihnout jiným vhodným veřejným sociálním kanálem. Buďte vždy zdvořilí a rozhodně nikdy dotěrní; i když si myslíte, že projektu pomáháte, zároveň zabíráte čas a pozornost správců.

**Jakmile získáte pozornost správců, okamžitě jednejte.** Zvláště u větších požadavků, pokud dostanete první posouzení svého kódu, zkuste na zpětnou vazbu reagovat do jednoho dne. Konverzace o záplatě tak zůstane pro všechny čerstvá. Správce právě strávil čas budováním kontextu vaší práce posuzováním kódu a podle mé zkušenosti oceňují rychlé navázání na komentáře. Může být těžké to vyvážit s vlastními pracovními závazky. Snažím se nastavit očekávání, že když je záplata v závěrečné fázi, mám mít vyhrazený pracovní čas jako rezervu.

## Krok 6: Dotáhněte to do konce

**Pokud jste došli až sem, vaše záplata byla přijata!** Je vždy skvělý pocit (úlevy?), když vidíte úspěšné dokončení začlenění. Nestává se to vždy – mám některé pull requesty, které leží roky a sbírají pramínek smutných komentářů „+1“. Pro pragmatického přispěvatele to není tak velký problém, protože to obvykle znamená, že kód se vyvíjí pomalu, a tak není příliš práce udržovat si vlastní fork.

**Poděkujte správcům, kteří váš kód posoudili.** Být správcem je často nevděčný úkol, proto si myslím, že upřímné poděkování významně pomůže. Z posuzování kódu s open source správci se často hodně naučím a považuji to za dar. Poděkování můžete nechat přímo v konverzaci o záplatě, nebo se obrátit přímo na správce, podle toho, co se zdá vhodnější vzhledem k vaší dosavadní komunikaci s nimi.

**Snižte svůj bus factor.** Začali jste pracovat na delší sadě souvisejících funkcí? Pokud ano, zajistěte, aby byly další kroky práce někde jasně zdokumentovány. Může se stát spousta věcí. Můžete se zapojit do jiných pracovních závazků, které pohltí veškerou vaši pozornost, můžete dostat výpověď, vaše firma může přestat používat software, který jste záplatovali, úplně. Přesto by později mohl někdo chtít dokončit, co jste začali. Mělo by to být možné bez vaší účasti.

**Přeneste své záplaty zpět dovnitř firmy.** Pokud jste pracovali na soukromém forku kódu, snažte se své změny začlenit zpět do svého forku. Možná jste dokonce umožnili forku přestat používat úplně!
