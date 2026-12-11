# Postupy riadenia projektov - od účastníkov Hacker News

https://news.ycombinator.com/item?id=16377523

Zhrnutia komentárov:

* Prešiel som vodopádom, agile, scrumom, „agile“, „scrumom“, kanbanom, zoznamami úloh. Napriek tomu nedokážem poukázať na jediný štýl riadenia projektov ako na zázračné riešenie. Uvedomil som si však, že pravdepodobnosť úspechu zvyšujú tieto podmienky: malé tímy zložené z desivo šikovných a zodpovedných ľudí, ktorým je daný dobre formulovaný cieľ (nie riešenie) a ktorých necháte na pokoji bez rozptyľovania. Ak to chýba, takmer vždy sa dostanete do pasce mikromanažmentu.

* Agile je stále správna cesta a hoci mnohé organizácie začali byť agilnejšie, stále sú od skutočnej agility ďaleko. Podľa môjho názoru je Scrum súčasťou problému a najhoršou zo všetkých agilných metód. Jeho silnou stránkou je určite to, že je veľmi dobre definované, čo musíte zaviesť, aby ste „robili“ Scrum, ale ako uvádza agilný manifest, byť agilný znamená vážiť si „Jednotlivcov a interakcie viac než procesy a nástroje“.

* Nerobte vôbec „projekty“. Namiesto toho je všetko buď „vylepšenie“, alebo „chyba“, rozdelené na najmenší nasaditeľný kúsok. Tieto môžu mať témy (epiky), štítky a závislosti. Prioritizujte v konzultácii s biznisom, ale neplánujte viac než pár mesiacov dopredu.

* SAFe priamo zahŕňa hodnotenie a zlepšovanie procesu *a zároveň* uznáva, že východiskový proces vhodný pre rôzne organizácie a rôzne úlohy je odlišný, a ani vo svojom rámci nenariaďuje nízkoúrovňový proces tímu, hoci opisuje, aké kombinácie procesov sú bežné, takže sa zdá, že je – nakoľko to hotový východiskový proces vôbec môže byť – pomerne robustnou konkrétnou implementáciou hodnôt agilného manifestu.

* Páči sa mi prístup WhatsAppu. Najímajte šikovných ľudí. Ak sa nájde chyba, preskúmajte ju a opravte priamo na mieste. Majte backlog s 0 chybami. Minimálna softvérová stopa: nedávajte do svojho stacku softvér, ktorý nepotrebujete. Žiadny QA tím, žiadny vodopád, žiadne kanbany, žiadne scrumy. Veľa malých, jednoduchých nasadení.

* Idem na prístup podobný Kanbanu, doplnený nástrojom, ktorý je viac než Trello. Mojím osobným favoritom je Clubhouse. Trendom a spôsobom myslenia, ktorý mal zvíťaziť (ale zatiaľ nezvíťazil), je aj http://asyncmanifesto.org/ . Vo všeobecnosti je to nevyhnutnosť, ak je akékoľvek percento vášho vývojárskeho tímu na diaľku.

* Pri podnikovom zákazníkovi, ako je banka, alebo v zmiešanom hardvérovo-softvérovom prostredí môžete vidieť Kanban/Agile pre malé podtímy, ale samotný projekt sa bude riadiť podľa Prince2. Prince2 je dosť flexibilný v tom, že vám nechá riadiť jednotlivé úlohy tak, ako chcete, len nečakajte, že budete môcť meniť požiadavky za pochodu bez toho, aby ste museli zdôvodniť, ako to ovplyvní „business case“.

* Začal som praktizovať Getting Things Done (GTD) a zatiaľ sa mi to veľmi páči. Odporúčam vám zohnať dve knihy Davida Allena. Poriadne prejsť ich zaberie víkend a ďalších pár dní trvá, kým sa zmení prístup.

* Kanban. Ak sa robí správne, umožňuje vlastníkovi produktu alebo manažérovi dynamicky meniť priority, pokiaľ nie sú rozpracované, odhaľuje, kde zdroje alebo problémy v procese spôsobujú zúženie, a nie je tam toľko ceremónií. ... Kanban je určite oveľa lepší ako Scrum. ... Jedným z krokov v procese Kanban pred nasadením softvéru do produkcie je UAT. Ak limit WIP pre UAT presiahne definovaný prah, je čas na demo a na pripomenutie sa ľuďom, ktorí musia dať konečné schválenie.

* Agile a Scrum (veľké A/S) sa zmenili na agile a scrum (malé a/s). „Jediný pravý a svätý proces“ sa zmenil na súbor procesov, ktoré organizácia iteratívne upravuje. Proces by sa mal prispôsobiť tímu/organizácii. Tím/organizácia by sa nemal prispôsobovať procesu. Osobne mám dobré skúsenosti so zmesou kanbanu, viacdielneho odhadovania a Monte Carlo simulácií na projekciu dátumov dokončenia. Zatiaľ to funguje dobre a umožňuje to riadiť zmeny a zároveň predpovedať časy dokončenia.

* Pozrite sa na OKR, ktoré prepájajú dlhodobejšie plánovanie s krátkodobejšími výstupmi: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Pri veľkých úsilí som vždy zastával „definuj vodopád, buduj agilne“. Ak si dopredu poriadne nepreberiete všetky možné smery, ktoré chcú zainteresované strany v koncovom produkte skúmať, a nezapíšete ich a neoveríte ešte pred napísaním prvého riadku kódu, potom by „agilná“ časť mala spočívať len v zmene smeru, ktoré z týchto vecí sa považujú za najkritickejšie pre dodanie minimálneho životaschopného produktu podľa toho, kde sa v celkovom úsilí práve nachádzate.

* Pri projektoch ako službe (napríklad poradenstvo) použite kanban, ale zahrňte epiky a šprinty, pričom epiky sa klientovi komunikujú len ako „fázy“ a šprinty sú interné pre vývojársky tím. Váš projektový manažér (PM) by mal byť schopný aspoň sčasti navrhovať riešenia. Najlepšie projekty, na ktorých som pracoval, boli tie, kde bol PM zároveň architektom riešenia (SA). Každý projekt dostane technického lídra (TL). To je pravá ruka a prvá kontaktná osoba PM/SA. TL rieši návrh a implementáciu vízie SA. Riadi tiež delegovanie úloh vývojárskemu tímu a je ich eskalačným bodom. TL musí byť schopný postaviť sa pred klienta a vysvetliť technický žargón spôsobom, ktorému klient rozumie. Videl som, že vyššie uvedené funguje veľmi dobre v poradenstve pri projektoch s rozpočtom v rozsahu 2 – 3 mil. USD.

* Dôležité otázky sú: Máte distribuované tímy alebo tímy na jednom mieste? Aká je zrelosť členov tímu, roky skúseností v IT, spoločnej práce? Aké sú aktuálne výzvy v spolupráci a komunikácii medzi členmi tímu, v rámci tímov a medzi tímami a vedením? Ak strávite čas analýzou týchto otázok, máte dobrú šancu na úspech.
