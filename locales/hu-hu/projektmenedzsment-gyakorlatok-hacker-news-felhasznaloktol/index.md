# Projektmenedzsment-gyakorlatok - Hacker News-felhasználóktól

https://news.ycombinator.com/item?id=16377523

Hozzászólás-összefoglalók:

* Végigcsináltam a vízesés-modellt, az agilis módszert, a Scrumot, az "agilis"-t, a "scrum"-ot, a Kanbant és a teendőlistákat. Mégsem tudok egyetlen projektmenedzsment-stílusra sem rámutatni mint csodaszerre. Viszont arra jöttem rá, hogy a következő feltételek javítják a siker esélyét: kis csapatok, amelyek ijesztően okos, felelősségteljes emberekből állnak, jól megfogalmazott célt (nem megoldást) kapnak, és zavaró tényezők nélkül magukra hagyják őket. Ennél kevesebb esetén szinte mindig a mikromenedzsment csapdájába esünk.

* Az agilis módszer még mindig a követendő út, és bár sok szervezet kezdett agilisabbá válni, még mindig messze vannak attól, hogy agilisak legyenek. Véleményem szerint a Scrum a probléma része, és az összes agilis módszer közül a legrosszabb. Erőssége kétségkívül az, hogy nagyon jól meghatározott, mit kell megvalósítani a Scrum "csinálásához", de ahogy az agilis kiáltvány kimondja, agilisnak lenni azt jelenti, hogy "az egyéneket és a közöttük lévő interakciókat többre értékeljük a folyamatoknál és az eszközöknél".

* Egyáltalán ne csináljunk "projekteket". Ehelyett minden vagy "fejlesztés", vagy "hiba", a lehető legkisebb telepíthető egységekre bontva. Ezeknek lehetnek témáik (epikek), címkéik és függőségeik. A prioritásokat az üzlettel egyeztetve állapítsuk meg, de ne tervezzünk néhány hónapnál tovább előre.

* A SAFe közvetlenül beépíti a folyamat értékelését és fejlesztését, *és* felismeri, hogy a megfelelő kiindulási folyamat különböző szervezeteknél és különböző feladatoknál más és más, és még a keretrendszerén belül sem írja elő az alacsony szintű csapatfolyamatot, bár leírja, milyen folyamatkombinációk gyakoriak, így úgy tűnik, amennyire egy előre elkészített kiindulási folyamat lehet, meglehetősen robusztus, konkrét megvalósítása az agilis kiáltvány értékeinek.

* Tetszik a WhatsApp megközelítése. Vegyünk fel okos embereket. Ha hibát találnak, vizsgálják meg és javítsák ki azonnal, ott helyben. Legyen 0 hibás hibalista. Minimális szoftverlábnyom: ne tegyünk a rendszerünkbe olyan szoftvert, amelyre nincs szükségünk. Nincs QA-csapat, nincs vízesés, nincsenek kanbanok, nincsenek scrumok. Sok kicsi, egyszerű telepítés.

* Én Kanban-szerű megközelítést alkalmazok, kiegészítve egy olyan eszközzel, amely többet nyújt a Trellónál. A személyes kedvencem a Clubhouse. Emellett egy olyan irányzat és szemlélet, amelynek már régen el kellett volna terjednie (de még nem tette), az http://asyncmanifesto.org/ . Általában kötelező, ha a fejlesztői csapat bármekkora része távmunkában dolgozik.

* Egy nagyvállalati ügyfélnél, például banknál, vagy vegyes hardver- és szoftverkörnyezetben a kis részcsapatoknál Kanbant/agilis módszert láthatunk, de maga a projekt Prince2 szerint fut. A Prince2 meglehetősen rugalmas abban, hogy az egyes feladatokat úgy futtathatjuk, ahogy akarjuk, csak ne várjuk, hogy menet közben átalakíthatjuk a követelményeket anélkül, hogy indokolnunk kellene, ez hogyan hat az "üzleti tervre".

* Elkezdtem a Getting Things Done (GTD) gyakorlását, és eddig remek. Javaslom, hogy szerezzék be David Allen két könyvét. Egy hétvégébe telik, hogy rendesen átolvassuk őket, és még néhány napba, hogy átálljunk az új megközelítésre.

* Kanban. Helyesen alkalmazva lehetővé teszi a termékfelelősnek vagy a menedzsernek, hogy dinamikusan átrendezze a prioritásokat, amíg azok nincsenek folyamatban, megmutatja, hol okoznak szűk keresztmetszetet erőforrás- vagy folyamatproblémák, és nincs benne annyi szertartás. ... A Kanban határozottan sokkal jobb, mint a Scrum. ... A Kanban-folyamat egyik lépése, mielőtt a szoftver élesbe kerül, az UAT (felhasználói elfogadási teszt). Ha az UAT WIP-korlátja egy meghatározott küszöb fölé kerül, ideje bemutatót tartani, és zaklatni azokat, akiknek a végső jóváhagyást kell adniuk.

* Az Agile és a Scrum (nagy A/S) agilis és scrum (kis a/s) lett. Az "Egyetlen Igaz és Szent Folyamat" olyan folyamatok összességévé halványodott, amelyeket a szervezet iterál. A folyamatnak kell illeszkednie a csapathoz/szervezethez. A csapatnak/szervezetnek nem szabad illeszkednie a folyamathoz. Személy szerint jó tapasztalataim vannak a kanban, a többrészes becslés és a Monte-Carlo-szimulációk keverékével a befejezési időpontok előrejelzésére. Eddig jól működött, és a változások kezelése mellett meg tudjuk jósolni a befejezési időket.

* Nézzék meg az OKR-eket, amelyek a hosszabb távú tervezést kötik vissza a rövidebb távú eredményekhez: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Nagy erőfeszítéseknél mindig a "definiálj vízesés szerint, építs agilisan" elvet vallottam. Ha nem dolgozunk át alaposan előre minden lehetséges irányt, amelyet az érdekelt felek egy végtermékben vizsgálni szeretnének, és nem listázzuk és ellenőrizzük ezeket teljesen még az első kódsor megírása előtt, akkor az "agilis" részben egyszerűen azt kell megváltoztatni, hogy ezek közül melyek számítanak a legkritikusabbnak egy minimálisan életképes termék szállításához, attól függően, hogy az átfogó erőfeszítésben éppen hol tartunk.

* Szolgáltatásként nyújtott projektekhez (például tanácsadás) használjunk kanbant, de építsünk be epikeket és sprinteket úgy, hogy az epikeket az ügyfél felé egyszerűen "fázisokként" kommunikáljuk, a sprintek pedig a fejlesztői csapaton belüliek. A projektmenedzsernek (PM) legalább némi megoldástervezésre is képesnek kell lennie. A legjobb projektek, amelyeken dolgoztam, azok voltak, ahol a PM egyben megoldás-architekt (SA) is volt. Minden projekthez tartozik egy műszaki vezető (TL). Ő a PM/SA jobbkeze, a bizalmi embere. A TL kezeli az SA víziójának tervezését és megvalósítását. A feladatok kiosztását is ő irányítja a fejlesztői csapat felé, és ő a csapat eszkalációs pontja. A TL-nek képesnek kell lennie kiállni az ügyfél elé, és úgy elmagyarázni a műszaki zsargont, hogy az ügyfél megértse. Láttam, hogy a fentiek nagyon jól működnek tanácsadásban 2-3 millió dolláros költségvetésű projekteknél.

* A fontos kérdések: Elosztott vagy egy helyen dolgozó csapataik vannak? Milyen érettek a csapattagok, hány éves informatikai tapasztalattal rendelkeznek, mióta dolgoznak együtt? Milyen jelenlegi együttműködési és kommunikációs kihívások vannak a csapattagok között, a csapatokon belül, valamint a csapatok és a vezetés között? Ha időt szánunk ezeknek a kérdéseknek az elemzésére, jó esélyünk van a sikerre.
