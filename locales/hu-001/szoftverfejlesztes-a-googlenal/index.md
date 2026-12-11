# Szoftverfejlesztés a Googlenél

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Összegyűjtjük és bemutatjuk a Google legfontosabb szoftverfejlesztési gyakorlatait.

A forráskódtár:

* A Google kódjának nagy része egyetlen egységes forráskódtárban található, és minden mérnök számára elérhető.

* Szinte minden fejlesztés a tároló „fején” (head) zajlik, nem külön ágakon.

* Automatizált rendszerek gyakran futtatnak teszteket.

* A kódfáknak vannak felelőseik, és a fa kódjának minden módosítását jóvá kell hagynia egy felelősnek.

A buildrendszer:

* Az egyes buildlépéseknek „hermetikusnak” kell lenniük: csak a deklarált bemeneteiktől függhetnek.

* Az egyes buildlépések determinisztikusak, ezért az eredmények a felhőben gyorsítótárazhatók, az újraépítés pedig gyors.

* Minden részfának lehetnek beküldés előtti ellenőrzései.

Kódellenőrzés:

* A Google kiváló, webalapú kódellenőrző eszközöket épített.

* A fő forráskódtár minden módosítását legalább egy másik mérnöknek felül KELL vizsgálnia.

* Az egyes projektek kódellenőrzési megbeszélései automatikusan a projekt levelezőlistájára is bekerülnek.

* A tárolónak van egy „kísérleti” szakasza, ahol a szokásos kódellenőrzési követelményeket nem érvényesítik.

* A mérnököket arra ösztönzik, hogy az egyes módosításokat tartsák kicsinek.

* A nagyobb feladatokat célszerű kisebb módosításokra bontani, amelyeket egy menetben könnyen át lehet tekinteni.

Tesztelés:

* Az egységtesztelést erősen ösztönzik, és széles körben alkalmazzák.

* Az integrációs tesztelést és a regressziós tesztelést is széles körben alkalmazzák.

* A beküldés előtti ellenőrzések automatikusan kikényszeríthetők a kódellenőrzési és véglegesítési folyamat részeként.

* A telepítés előtti terheléses tesztelés is kötelező gyakorlat a Googlenél.

* A Google automatizált eszközökkel méri a tesztlefedettséget.

Hibakövetés:

* Nyomon követjük a hibákat, a funkciókéréseket, az ügyfélproblémákat és a folyamatokat (például kiadásokat vagy takarítási munkákat).
