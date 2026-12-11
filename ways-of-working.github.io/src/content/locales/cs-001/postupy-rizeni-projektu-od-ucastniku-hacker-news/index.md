# Postupy řízení projektů - od účastníků Hacker News

https://news.ycombinator.com/item?id=16377523

Shrnutí komentářů:

* Prošel jsem vodopádem, agilem, scrumem, "agilem", "scrumem", kanbanem, seznamy úkolů. Přesto nemohu ukázat na jediný styl řízení projektů jako na zázračné řešení. Došel jsem však k poznání, že úspěch zvyšují tyto podmínky: malé týmy složené z úžasně chytrých a zodpovědných lidí, kterým je dán dobře formulovaný cíl (ne řešení) a kteří mají klid bez vyrušování. Pokud tohle chybí, téměř vždy se upadne do pasti mikromanagementu.

* Agilní přístup je stále správná cesta a ačkoli mnoho organizací začalo být agilnějších, stále jsou od skutečné agility daleko. Podle mého názoru je Scrum součástí problému a nejhorší ze všech agilních metod. Jeho silnou stránkou je zajisté to, že je velmi přesně definováno, co je třeba zavést, abyste "dělali" Scrum, ale jak uvádí Agilní manifest, být agilní znamená upřednostňovat "Jednotlivce a interakce před procesy a nástroji".

* Neřiďte vůbec žádné "projekty". Místo toho je vše buď "vylepšení", nebo "vada", rozdělené na nejmenší nasaditelné části. Ty mohou mít témata (epiky), štítky a závislosti. Priority stanovujte po konzultaci s byznysem, ale neplánujte více než pár měsíců dopředu.

* SAFe přímo zahrnuje hodnocení a zlepšování procesu *a také* uznává, že vhodný výchozí bod procesu je pro různé organizace a různé úkoly odlišný, a ani ve svém rámci nepředepisuje proces týmů na nízké úrovni, i když popisuje, jaké kombinace procesů jsou běžné. Zdá se tedy, že je, pokud to u hotového výchozího procesu jde, poměrně robustní konkrétní implementací hodnot Agilního manifestu.

* Líbí se mi přístup WhatsAppu. Najímejte chytré lidi. Když se najde chyba, prošetřete ji a opravte ji hned na místě. Mějte nulový backlog chyb. Minimální softwarový otisk: nedávejte do svého stacku software, který nepotřebujete. Žádný QA tým, žádný vodopád, žádné kanbany, žádné scrumy. Spousta malých, jednoduchých nasazení.

* Volím přístup podobný Kanbanu doplněný nástrojem, který je víc než Trello. Můj osobní favorit je Clubhouse. Také trend a způsob myšlení, který se měl prosadit (ale zatím se tak nestalo), je http://asyncmanifesto.org/ . Obecně je nezbytný, pokud je jakékoli procento vašeho vývojového týmu vzdálené.

* U podnikového zákazníka, jako je banka, nebo ve smíšeném prostředí hardwaru a softwaru můžete vidět Kanban/Agile pro malé dílčí týmy, ale skutečný projekt poběží podle Prince2. Prince2 je dost flexibilní, pokud jde o to, jak si vedete jednotlivé úkoly, jen nečekejte, že budete moci za běhu měnit požadavky, aniž byste museli zdůvodnit, jak to ovlivní "business case".

* Začal jsem praktikovat Getting Things Done (GTD) a zatím se mi to moc líbí. Doporučuji pořídit si dvě knihy Davida Allena. Pořádné prostudování zabere víkend a změna přístupu dalších pár dnů.

* Kanban. Při správném provedení umožňuje vlastníkovi produktu nebo manažerovi dynamicky přeskupovat priority, pokud nejsou rozpracované, ukazuje, kde zdroje nebo procesní problémy způsobují zúžené hrdlo, a není s ním tolik ceremonií. ... Kanban je rozhodně mnohem lepší než Scrum. ... Jedním z kroků procesu Kanban před nasazením softwaru do produkce je UAT. Pokud limit WIP v UAT překročí stanovenou hranici, je čas udělat demo a připomenout se lidem, kteří musí dát konečné schválení.

* Velké A/S Agile a Scrum vybledlo na malé a/s agile a scrum. "Jediný pravý a svatý proces" vybledl na sadu procesů, které organizace iteruje. Proces by se měl přizpůsobit týmu a organizaci. Tým a organizace by se neměly přizpůsobovat procesu. Osobně jsem měl dobré zkušenosti se směsí kanbanu, vícedílných odhadů a simulací Monte Carlo pro předpověď termínů dokončení. Zatím to funguje dobře a umožňuje to zvládat změny a přitom předvídat dobu dokončení.

* Podívejte se na OKR, které propojují dlouhodobější plánování s kratšími výstupy: https://blog.realkinetic.com/okr-process-489891e6b6a8

* U velkých úsilí jsem vždy zastával "definuj jako vodopád, stavěj agilně". Pokud si předem důkladně neprojdete všechny možné směry, které chtějí zainteresované strany u konečného produktu zkoumat, a nenecháte je plně sepsat a prověřit ještě před napsáním první řádky kódu, pak by "agilní" část měla spočívat jen ve změně směru podle toho, které z těchto věcí se na základě aktuálního stavu celého úsilí považují za nejkritičtější pro dodání minimálního životaschopného produktu.

* U projektů jako služba (například konzultace) používejte kanban, ale zahrňte epiky a sprinty, kde epiky se klientovi sdělují jen jako "fáze" a sprinty jsou interní záležitostí vývojářského týmu. Váš projektový manažer (PM) by také měl umět alespoň částečně navrhovat řešení. Nejlepší projekty, na kterých jsem pracoval, byly ty, kde PM byl zároveň architektem řešení (SA). Každý projekt dostane technického vedoucího (TL). To je pravá ruka a první kontakt PM/SA. TL řeší návrh a implementaci vize SA. Také řídí přidělování úkolů vývojovému týmu a je jeho bodem eskalace. TL musí být schopen předstoupit před klienta a vysvětlit technický žargon tak, aby mu klient rozuměl. Viděl jsem, že výše uvedené funguje velmi dobře v konzultacích u projektů s rozpočtem 2-3 miliony USD.

* Důležité otázky jsou: Máte distribuované, nebo sdílené týmy? Jaká je vyspělost členů týmu, roky zkušeností v IT, společné práce? Jaké jsou současné problémy se spoluprací a komunikací mezi členy týmu, uvnitř týmů a mezi týmy a vedením? Pokud strávíte čas analýzou těchto otázek, máte dobrou šanci na úspěch.
