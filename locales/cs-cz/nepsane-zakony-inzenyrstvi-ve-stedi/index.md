# Nepsané zákony inženýrství ve Stedi

Tento dokument zachycuje základní kameny inženýrské kultury ve Stedi. V důsledku dodržování tohoto rámce se vývoj produktu může občas úplně zastavit. Samotná práce může být zdlouhavá a frustrující. Pokrok může trvat mnohonásobně déle, než by trval jinými metodami.

Tento dopad je krátkodobý, nepodstatný a nakonec bezvýznamný. Rámec je v souladu s našimi dlouhodobými ambicemi; nic není důležitější než udržet vysokou laťku v těchto oblastech.

V tom je rozdíl mezi zásadami a preferencemi: zásady jsou to, co děláte bez ohledu na cenu - všechno ostatní jsou jen preference.

### Klíčové zásady

* Minimalizovat dlouhodobou provozní dřinu.

* Odstraňovat plýtvání.

### Postupy

Následující postupy představují absolutní minimum, které se očekává od všech týmů:

* Bezpečnost je úkol číslo nula.

  * Nic není důležitější než zabezpečení našich systémů.

* Upřednostňujte pohotovost (on-call).

  * Zaveďte důkladné, pragmatické upozorňování a alarmy.

  * Základní stav upozornění a alarmů má být nula.

  * Práci na odstranění příčin pagerových upozornění upřednostněte před vším ostatním kromě bezpečnosti.

* Veškerou infrastrukturu definujte jako kód.

  * Definujte veškerou produkční infrastrukturu jako kód, od build a nasazovacích pipeline až po provozní dashboardy.

  * Automatizujte aktualizace závislostí a nasazení do produkce.

  * Udržujte všechny závislosti aktuální ve všech nearchivovaných repozitářích.

  * Závislosti lze aktualizovat jednotlivě nebo dávkově, v reálném čase nebo s určitým zpožděním (z důvodu bezpečnosti nebo pohodlí), ale proces musí být automatizovaný.

* Zkoumejte metriky služeb, doby buildů a náklady na infrastrukturu.

  * Kontrolujte metriky služeb, doby buildů a náklady na infrastrukturu (jak na jeden požadavek, tak celkové výdaje).

  * Cílem není tyto metriky přísně minimalizovat neomezenými investicemi s klesajícími výnosy, ale odhalovat chyby v konfiguraci nebo implementaci, které způsobují zbytečné plýtvání.

* Řešte bolest dopředu.

  * Když je budoucnost služby zajištěna (tedy když dosáhne nebo brzy dosáhne GA), řešte dopředu technické problémy, které se časem zhoršují (např. zpětně nekompatibilní změny; zásadní architektonické nedostatky).

### Postupy pro postupy

"Nejlepší snaha" je neúčinná - kdyby stačila "nejlepší snaha", už by všechno bylo na svém místě!

Místo toho zaveďte mechanismy průběžného zlepšování - obecně: preventivní kontroly a/nebo detekční kontroly všude, kde je to možné, a proces analýzy základní příčiny pro jakékoli výjimky.

## Výběr komponent

V boji proti entropii používáme pro typy komponent následující prioritní rámec:

* Spravované, "serverless" primitivy.

  * Používejte spravované, serverless (definované jako "cena podle využití s minimálním nebo žádným plánováním kapacity") primitivy všude, kde je to možné, a to i za cenu funkcionality.

  * V rámci těchto spravovaných služeb používejte primitivum nejvyššího řádu, které se pro daný případ použití hodí.

* Open source knihovny a otevřené standardy.

  * Tam, kde nelze najít vhodnou spravovanou službu, používejte open source knihovny a přijímejte otevřené standardy všude, kde je to možné.

* Náš vlastní kód a formáty.

  * Když jsou všechny ostatní možnosti vyčerpány, postavíme si to sami.

### Rámec výběru zdrojů komponent

* Optimalizujte pro ucelenou sadu komponent, spíše než abyste vybírali to nejlepší v každé kategorii, i když existují přesvědčivější nebo populárnější alternativy.

* Při výběru sady komponent investujte do neustále se násobících ekosystémů budovaných vysokorychlostními organizacemi, které jsou filozoficky v souladu se Stedi. Současné ekosystémy zahrnují AWS (infrastruktura) a GitHub (správa zdrojového kódu, build a nasazení).

* Nové ekosystémy zaveďte na jasné hranici (např. GitHub pro správu zdrojového kódu, build a nasazení kódu; AWS pro běh kódu), nikoli uprostřed systému. Například bychom nepoužili databázi hostovanou u PlanetScale v jinak čistě AWS backendu.

## Refaktoringy

Často zjistíme vhodnější způsoby, jak něco postavit (tedy vhodnější podle výše uvedeného rámce), poté, co jsme začali nebo dokonce dokončili. Například můžeme začít psaním vlastního kódu, jen abychom později zjistili, že to, co jsme napsali, se podobá nějaké open source knihovně.

Když refaktoring:

* bude časem snazší, počkáme, až bude snazší.

* bude časem těžší, uděláme ho bez prodlení.

Obecně je rámcem při zvažování refaktoringu otázka: kdybychom dnes začínali znovu s vědomím všeho, co nyní víme, postavili bychom to tímto novým způsobem, který zvažujeme? Pokud ano, bude to časem snazší, nebo těžší? Pokud byste to postavili novým způsobem a bude to časem těžší, udělejte to hned.

Přesto jsou rozsáhlé laterální migrace (přenesení bez změn, které vede k funkčně ekvivalentní zkušenosti zákazníka) nesmírně nákladné. Snažíme se jim, když je to možné, vyhnout.


## Komunikace


### Diskuse o kompromisech

Jako všechny přístupy k tvorbě softwaru přináší i přístup Stedi mnoho kompromisů - mimo jiné například:

* Spravované služby, open source knihovny a otevřené standardy mají často strmou křivku učení a špatnou dokumentaci; jsou často nepružné a chybí jim funkcionalita.

* Spravované služby se hůře testují, pomaleji se s nimi iteruje a hůře se diagnostikují; jsou drahé a mají nepředvídatelné plány vývoje.

* Udržovat infrastrukturu jako kód je zdlouhavé a bolestivé.

* Automatické aktualizace závislostí vyrušují a jsou náchylné k chybám.

Tyto stejné kompromisy se budou objevovat znovu a znovu; vyjmenovávat je při každé příležitosti vyrušuje a demoralizuje. Místo toho zaměřte diskuse na zmírnění. Například:

* "Vzhledem k tomu, že se tato spravovaná služba bude těžko jednotkově testovat, vymysleme plán, jak můžeme dodávat s jistotou."

* "Protože zpětnovazební smyčka nasazení do cloudu je pomalejší než lokální vývoj, měli bychom investovat do nástrojů, které ji zrychlí."

* "Dokumentace v této knihovně AWS je řídká a zastaralá, takže se ujistěme, že do ní budeme přispívat brzy a často, dokud se nám neztratí kontext."

* "Tato služba AWS nepodporuje funkci, kterou budeme později chtít, takže si domluvme schůzku s PM z AWS, abychom zjistili, zda je v jejich plánu, než si ji postavíme sami."

### Diskuse o překážkách

Technologie se rychle vyvíjejí. Všechny funkce a funkcionalita, které dnes používáme, kdysi neexistovaly; funkce a funkcionalita, které dnes neexistují, mohou existovat zítra. A hlavně, funkce a funkcionalita, o kterých si myslíte, že dnes neexistují, už mohou existovat.

Když narazíte na překážku nebo zdánlivou slepou uličku - například když se zdá, že určitá spravovaná služba nebo knihovna něco neumí - rozlišujte mezi tím, kdy jste definitivně zjistili, že něco není podporováno, a kdy jste vyčerpali nápady, které vás napadly, ale neprokázali jste definitivně, že to možné není.

Jinými slovy: "Absence důkazu" není "důkaz absence". Chybná zjištění nemožnosti jsou pro nás nesmírně nákladná, zejména proto, že se chybné zjištění z jednoho koutu Stedi rozšíří do celého Stedi.

Něco je definitivní, když můžete poskytnout odkaz na zdrojovou dokumentaci potvrzující, že to není možné.

* Přijatelné: "Lambda nemůže běžet déle než 15 minut - viz dokumentace: Function timeout - 900 seconds (15 minutes)."

* Nepřijatelné: "X-ray nepodporuje trasování napříč účty [bez citace]."

Když jste vyzkoušeli řadu věcí, ale nepodařilo se vám to rozchodit, není to definitivní.

* Přijatelné: "Nepodařilo se mi uzamknout tento zdroj AWS pomocí role omezené na tenanta. Zde je, co jsem zkoušel..."

* Nepřijatelné: "Přístup IAM omezený na tenanta tady nebude fungovat."

Pokud jste vyzkoušeli řadu věcí a nepodařilo se vám něco rozchodit, napište někam: "Nepodařilo se mi to rozchodit a docházejí mi nápady/čas. Zde je, co jsem zkoušel..." Nejrychlejší způsob, jak zde ztratit důvěryhodnost, je nepravdivě a autoritativně prohlásit, že něco není možné, aniž byste odvedli práci, která to podloží.

Naopak, pokud vidíte, že je něco prohlášeno za nemožné bez podpůrné dokumentace, požádejte o dokumentaci. Pokud to vidíte a nepožádáte o práci, která to podloží, snižujete naši laťku technické důslednosti.

### Písemná komunikace

Náš standard "Důležité věci pište" neznamená "zaznamenávejte již provedené kroky".

Nejdůležitější funkcí psaní je být nástrojem myšlení. Z toho plyne, že psaní by mělo téměř vždy předcházet jednání, zejména při vývoji softwaru.

Paul Graham to pěkně vysvětlil v eseji, ze které jsem níže převzal pasáže:

"Psaní o něčem, i o něčem, co dobře znáte, vám obvykle ukáže, že jste to neznali tak dobře, jak jste si mysleli. Vyjádřit myšlenky slovy je přísná zkouška.

Jakmile něco zveřejníte, platí konvence, že to, co jste napsali, bylo to, co jste si myslili před napsáním. Byly to vaše myšlenky a teď jste je vyjádřili. Ale víte, že to tak není.

Není to jen nutnost svázat své myšlenky s konkrétními slovy, co činí psaní tak náročným. Skutečnou zkouškou je čtení toho, co jste napsali. Musíte předstírat, že jste neutrální čtenář, který neví nic o tom, co máte v hlavě, jen to, co jste napsali.

Možná existují lidé, jejichž myšlenky jsou tak dokonale utvářeny, že plynou přímo do slov. Ale nikdy jsem nepoznal nikoho, kdo by to dokázal, a kdybych potkal někoho, kdo tvrdí, že to umí, zdálo by se mi to důkazem jeho omezení spíše než schopností. Ostatně je to trop z filmů: chlápek, který tvrdí, že má plán, jak udělat nějakou obtížnou věc, a když se ho člověk dál vyptává, poklepe si na hlavu a řekne "Všechno je to tady nahoře." Každý, kdo film sleduje, ví, co to znamená. V nejlepším případě je plán vágní a neúplný. Velmi pravděpodobně v něm je nějaká neodhalená chyba, která ho zcela znehodnocuje.

V přesně definovaných oblastech je možné vytvořit úplné myšlenky v hlavě. Lidé například umějí hrát šachy z hlavy. A matematici umějí část matematiky počítat z hlavy, i když se nezdá, že by si byli jisti důkazem nad určitou délku, dokud ho nezapíšou. Ale zdá se, že to jde jen u myšlenek, které lze vyjádřit ve formálním jazyce.

Důvod, proč jsem strávil tolik času ustanovením tohoto poměrně zřejmého bodu, je ten, že vede k dalšímu, který mnoho lidí bude šokovat. Pokud zapsání myšlenek vždy činí tyto myšlenky přesnějšími a úplnějšími, pak nikdo, kdo o tématu nepsal, nemá o něm plně utvořené myšlenky. A kdo nikdy nepíše, nemá plně utvořené myšlenky o ničem netriviálním.

Jim to tak připadá, zejména pokud nemají ve zvyku kriticky zkoumat vlastní myšlení. Myšlenky mohou působit úplně. Teprve když se je pokusíte vyjádřit slovy, zjistíte, že úplné nejsou. Takže pokud své myšlenky nikdy nepodrobíte této zkoušce, nejenže nikdy nebudete mít plně utvořené myšlenky, ale ani si toho nikdy nevšimnete.

Vyjádření myšlenek slovy rozhodně nezaručuje, že budou správné. Zdaleka ne. Ale i když to není podmínka postačující, je to podmínka nutná."

Psaní dokumentu není povinná formalita a žádat někoho o dokument k něčemu není trest ani prostředek kontroly. Psaní dokumentu je způsob, jak:

* odhalit požadavky a předpoklady, a

* dosáhnout jasnosti úvahy vycházející z těchto požadavků a předpokladů.

Bez tohoto kroku má náš software jen malou naději, že z dlouhodobého hlediska dodá výsledky, které chceme.

Všimněte si, že dokument nemusí nutně mít podobu prózy - v některých případech může být správným formátem dokumentu navrhovaná specifikace API s odrážkovými seznamy omezení, zásad nebo požadavků. Cílem dokumentu je zhmotnit vaše myšlení a sdílet je s ostatními.

Na závěr: ne každý zde musí psát dokumenty. Někteří lidé chtějí prostě vykonávat a i pro to je dost místa - ale pokud chcete jen vykonávat, budete vykonávat plán, architekturu nebo implementaci popsanou v cizím dokumentu. Naše oblast je příliš složitá a naše ambice příliš velké na to, abychom software tvořili bezhlavě.
