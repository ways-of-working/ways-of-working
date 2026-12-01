# A Stedinél érvényes mérnöki íratlan törvények

Ez a dokumentum a Stedi mérnöki kultúrájának sarokköveit rögzíti. A keretrendszer követésének eredményeként a termékfejlesztés időnként csikorogva leállhat. Maga a munka fárasztó és frusztráló lehet. Az előrehaladás más módszerekhez képest akár sokszoros időt is igénybe vehet.

Ez a hatás rövid távú, jelentéktelen és végső soron lényegtelen. A keretrendszer összhangban van a hosszú távú törekvéseinkkel; semmi sem fontosabb, mint hogy ezeken a területeken magasan tartsuk a mércét.

Ez a különbség az alapelvek és a preferenciák között: az alapelvek azok, amelyeket a költségektől függetlenül megteszünk - minden más csak preferencia.

### Fő alapelvek

* Minimalizáljuk a hosszú távú üzemeltetési gürcölést.

* Szüntessük meg a pazarlást.

### Gyakorlatok

A következő gyakorlatok minden csapattal szemben a minimális elvárást jelentik:

* A biztonság a nulladik feladat.

  * Semmi sem fontosabb a rendszereink védelménél.

* Helyezzük előtérbe az ügyeletet.

  * Vezessünk be alapos, pragmatikus riasztást és figyelmeztetést.

  * A riasztások és figyelmeztetések kiindulási szintje elvárás szerint nulla.

  * A biztonság kivételével mindennél előbbre valóak azok a munkák, amelyek a lapozásokat (pages) kiváltó okokat enyhítik.

* Minden infrastruktúrát kódként definiáljunk.

  * Minden éles infrastruktúrát kódként definiáljunk, az építési és telepítési csővezetékektől az üzemeltetési műszerfalakig.

  * Automatizáljuk a függőségfrissítéseket és az élesbe telepítéseket.

  * Tartsuk naprakészen az összes függőséget az összes nem archivált tárolóban.

  * A függőségeket lehet egyenként vagy kötegekben, valós időben vagy valamilyen késleltetéssel (biztonsági vagy kényelmi okból) frissíteni, de a folyamatnak automatizáltnak kell lennie.

* Vizsgáljuk a szolgáltatásmutatókat, az építési időket és az infrastruktúra költségeit.

  * Tekintsük át a szolgáltatásmutatókat, az építési időket és az infrastruktúra költségeit (mind kérésenként, mind a teljes kiadás tekintetében).

  * A cél nem az, hogy ezeket a mutatókat szigorúan minimalizáljuk korlátlan, csökkenő hozadékú befektetéssel, hanem az, hogy felszínre hozzuk a konfigurációban vagy a megvalósításban lévő hibákat, amelyek felesleges pazarlást okoznak.

* Hozzuk előre a fájdalmat.

  * Ha egy szolgáltatás jövője biztosított (vagyis eléri vagy hamarosan eléri a GA-t), hozzuk előre azokat a műszaki problémákat, amelyek idővel egyre nehezebbé válnak (például visszafelé nem kompatibilis változtatások, jelentős architekturális hiányosságok).

### Gyakorlatok a gyakorlatokhoz

A "legjobb igyekezet" hatástalan - ha a "legjobb igyekezet" elég lenne, minden már a helyén lenne!

Ehelyett vezessünk be mechanizmusokat a folyamatos fejlesztéshez - általában: megelőző és/vagy felderítő kontrollokat, ahol csak lehetséges, a kivételekhez pedig kiváltó ok elemzési folyamatot.

## Komponensek kiválasztása

Az entrópia elleni küzdelemben a komponenstípusokhoz a következő rangsorolási keretrendszert használjuk:

* Menedzselt, "szerver nélküli" építőelemek.

  * Ahol csak lehetséges, használjunk menedzselt, szerver nélküli (azaz "használatalapú árazású, alig vagy egyáltalán nem igényel kapacitástervezést") építőelemeket, még a funkcionalitás rovására is.

  * Ezeken a menedzselt szolgáltatási lehetőségeken belül az adott felhasználási esethez illeszkedő legmagasabb rendű építőelemet használjuk.

* Nyílt forráskódú könyvtárak és nyílt szabványok.

  * Ahol nem található megfelelő menedzselt szolgáltatás, használjunk nyílt forráskódú könyvtárakat, és ahol csak lehetséges, alkalmazzunk nyílt szabványokat.

* Saját kód és formátumok.

  * Amikor minden más lehetőség kimerült, építsük meg magunk.

### Kiválasztási keretrendszer a komponensforrásokhoz

* Az egymással összhangban lévő komponenskészletre optimalizáljunk, ne a kategóriájukban legjobb elemek kiválasztására, még akkor sem, ha vannak meggyőzőbb vagy népszerűbb alternatívák.

* Komponenskészlet kiválasztásakor fektessünk be folyamatosan növekvő ökoszisztémákba, amelyeket nagy sebességű, a Stedivel filozófiailag összhangban lévő szervezetek építettek. A jelenlegi ökoszisztémák: az AWS (infrastruktúra) és a GitHub (forráskezelés, építés és telepítés).

* Új ökoszisztémákat világos határon vezessünk be (például GitHub a kód forráskezeléséhez, építéséhez és telepítéséhez; AWS a kód futtatásához), ne egy rendszer közepén. Például nem használnánk a PlanetScale-nél üzemeltetett adatbázist egy egyébként teljesen AWS-alapú háttérrendszerben.

## Átalakítások

Gyakran azután találunk megfelelőbb módot valaminek az elkészítésére (vagyis a fent felsorolt keretrendszer szerint megfelelőbbet), hogy már elkezdtük, vagy már be is fejeztük. Például elkezdhetjük a saját kódunk megírásával, hogy később rájöjjünk, amit írtunk, hasonló egy nyílt forráskódú könyvtárhoz.

Ha az átalakítás:

* idővel könnyebb lesz, megvárjuk, amíg könnyebb lesz.

* idővel nehezebb lesz, haladéktalanul elvégezzük.

Általában az átalakítás mérlegelésekor a keretrendszer az, hogy feltesszük a kérdést: ha ma kezdenénk újra, mindazt tudva, amit most tudunk, így építenénk-e meg, ahogy most fontolgatjuk? Ha igen, idővel könnyebb vagy nehezebb lesz? Ha az új módon építenénk meg, és idővel nehezebb lesz, tegyük meg most.

Ez azt jelenti, hogy a nagyléptékű oldalirányú migrációk (olyan áthelyezések, amelyek funkcionálisan egyenértékű ügyfélélményt eredményeznek) rendkívül költségesek. Igyekszünk elkerülni ezeket, amikor csak lehetséges.


## Kommunikáció


### A kompromisszumok megvitatása

Mint a szoftverépítés minden megközelítése, a Stedi megközelítése is sok kompromisszummal jár - többek között, de nem kizárólag:

* A menedzselt szolgáltatások, a nyílt forráskódú könyvtárak és a nyílt szabványok gyakran meredek tanulási görbével és gyenge dokumentációval rendelkeznek; gyakran rugalmatlanok, és hiányzik belőlük funkcionalitás.

* A menedzselt szolgáltatásokat nehezebb tesztelni, lassabb velük iterálni, és nehezebb diagnosztizálni őket; drágák, és kiszámíthatatlan a fejlesztési ütemtervük.

* Az infrastruktúra kódként való fenntartása fárasztó és fájdalmas.

* Az automatizált függőségfrissítések zavaróak és hibaérzékenyek.

Ezek a kompromisszumok újra és újra elő fognak kerülni; ha minden elágazásnál felsoroljuk őket, az zavaró és demoralizáló. Ehelyett a megbeszéléseket a mérséklésre összpontosítsuk. Például:

* "Mivel ezt a menedzselt szolgáltatást nehéz egységtesztelni, találjunk ki egy tervet arra, hogyan szállíthatunk magabiztosan."

* "Mivel a felhőalapú telepítés visszacsatolási köre lassabb a helyi fejlesztésnél, érdemes eszközökbe fektetni ennek felgyorsítására."

* "Az AWS-könyvtár dokumentációja gyér és elavult, ezért gondoskodjunk róla, hogy korán és gyakran hozzájáruljunk, mielőtt elveszítjük a kontextust."

* "Ez az AWS-szolgáltatás nem támogat egy olyan funkciót, amelyre később szükségünk lesz, ezért egyeztessünk az AWS PM-mel, hogy szerepel-e az ütemtervükben, mielőtt magunk építenénk meg."

### Az akadályok megvitatása

A technológia gyorsan fejlődik. Minden funkció, amelyet ma használunk, egy időben nem létezett; a ma nem létező funkciók holnap létezhetnek. A legfontosabb: azok a funkciók, amelyekről azt hisszük, hogy ma nem léteznek, lehet, hogy már léteznek.

Ha akadályba vagy látszólagos zsákutcába ütközünk - például ha úgy tűnik, hogy egy bizonyos menedzselt szolgáltatás vagy könyvtár nem képes valamire -, tegyünk különbséget aközött, amikor határozottan megállapítottuk, hogy valami nem támogatott, és aközött, amikor kimerítettük a saját ötleteinket, de nem bizonyítottuk határozottan, hogy lehetetlen.

Más szóval: a "bizonyíték hiánya" nem a "hiány bizonyítéka". A lehetetlenségre vonatkozó téves megállapítások rendkívül költségesek számunkra, különösen azért, mert a Stedi egyik sarkában megfogalmazott téves megállapítás az egész Stedire átterjed.

Valami akkor határozott, ha meg tudunk adni egy hivatkozást a forrásdokumentációra, amely megerősíti, hogy nem lehetséges.

* Elfogadható: "Egy Lambda nem futhat 15 percnél tovább - lásd a dokumentációt: Function timeout - 900 seconds (15 minutes)."

* Elfogadhatatlan: "Az X-ray nem támogatja a fiókok közötti nyomkövetést [nincs hivatkozás]."

Ha több mindent kipróbáltunk, de nem sikerült működésre bírni, az nem határozott.

* Elfogadható: "Nem sikerült lezárnom ezt az AWS-erőforrást bérlőre szabott szerepkörrel. Ezt próbáltam ki..."

* Elfogadhatatlan: "A bérlőre szabott IAM-hozzáférés ehhez nem fog működni."

Ha több mindent kipróbáltunk, de nem sikerült valamit működésre bírni, tegyünk közzé valahol egy üzenetet: "Nem sikerült működésre bírnom ezt, és fogynak az ötleteim/az időm. Ezt próbáltam ki..." A hitelesség elvesztésének leggyorsabb módja az, ha valótlanul és tekintélyt sugallva azt állítjuk, hogy valami nem lehetséges, anélkül hogy elvégeztük volna az ezt alátámasztó munkát.

Másrészt, ha azt látjuk, hogy valamit alátámasztó dokumentáció nélkül lehetetlennek nyilvánítanak, kérjük el a dokumentációt. Ha látjuk, hogy ez történik, és elmulasztjuk elkérni az alátámasztó munkát, akkor csökkentettük a műszaki alaposság mércéjét.

### Írásbeli kommunikáció

Az "Írjuk le a fontos dolgokat" mércénk nem azt jelenti, hogy "rögzítsük a már megtett lépéseket".

Az írás legfontosabb funkciója, hogy a gondolkodás eszköze. Ebből következik, hogy az írásnak szinte mindig meg kell előznie a cselekvést, különösen a szoftverfejlesztésben.

Paul Graham ezt szépen elmagyarázta egy esszében, amelyből az alábbiakban kiemeltem részleteket:

"Ha írunk valamiről, még olyanról is, amit jól ismerünk, az általában megmutatja, hogy nem ismertük olyan jól, mint gondoltuk. Az ötletek szavakba öntése szigorú próba.

Amint közzéteszünk valamit, az a konvenció, hogy amit leírtunk, azt gondoltuk az írás előtt. Ezek voltak az ötleteink, és most kifejeztük őket. De tudjuk, hogy ez nem igaz.

Nem csupán az teszi az írást ennyire megterhelővé, hogy ötleteinket konkrét szavakhoz kell kötnünk. Az igazi próba az, amikor elolvassuk, amit írtunk. Úgy kell tennünk, mintha semleges olvasók lennénk, akik semmit sem tudnak arról, mi van a fejünkben, csak azt, amit leírtunk.

Lehetnek olyan emberek, akiknek a gondolatai annyira tökéletesen kialakultak, hogy egyenesen szavakká áradnak. De én soha nem ismertem senkit, aki ezt meg tudta volna tenni, és ha találkoznék valakivel, aki azt mondja, hogy képes rá, az inkább a korlátai bizonyítékának tűnne, mint a képességének. Valóban, ez egy közhely a filmekben: a fickó, aki azt állítja, hogy van terve valami nehéz dolog megtételére, és aki további kérdezgetésre a fejére bök, és azt mondja: "Minden itt van fent." Mindenki, aki a filmet nézi, tudja, mit jelent ez. A legjobb esetben a terv homályos és hiányos. Nagyon valószínű, hogy van valami fel nem fedezett hiba, amely teljesen érvénytelenné teszi.

Pontosan meghatározott területeken lehetséges teljes ötleteket kialakítani a fejünkben. Az emberek például fejben is tudnak sakkozni. A matematikusok pedig bizonyos mennyiségű matematikát fejben is el tudnak végezni, bár úgy tűnik, egy bizonyos hosszúságú bizonyításban nem érzik magukat biztosnak, amíg le nem írják. De ez csak olyan ötletekkel tűnik lehetségesnek, amelyeket formális nyelven ki lehet fejezni.

Azért töltöttem ilyen sok időt ennek a meglehetősen nyilvánvaló pontnak a megalapozásával, mert egy másikhoz vezet, amelyet sokan megdöbbentőnek találnak majd. Ha az ötleteink leírása mindig pontosabbá és teljesebbé teszi őket, akkor senkinek, aki nem írt egy témáról, nincsenek teljesen kialakult ötletei róla. És akinek soha nem ír, annak nincsenek teljesen kialakult ötletei semmiről, ami nem triviális.

Nekik úgy tűnik, hogy vannak, különösen, ha nem szokták kritikusan vizsgálni a saját gondolkodásukat. Az ötletek teljesnek érződhetnek. Csak amikor megpróbáljuk szavakba önteni őket, akkor fedezzük fel, hogy nem azok. Tehát ha soha nem tesszük ki az ötleteinket ennek a próbának, nemcsak soha nem lesznek teljesen kialakult ötleteink, hanem ezt soha nem is fogjuk felismerni.

Az ötletek szavakba öntése természetesen nem garancia arra, hogy helyesek lesznek. Távolról sem. De bár nem elégséges feltétel, szükséges."

Egy dokumentum megírása nem formális gesztus, és ha valakitől dokumentumot kérünk valamiről, az nem büntetés vagy irányítási mechanizmus. A dokumentum írása a következők módja:

* a követelmények és a feltevések felszínre hozása, és

* az ezekből a követelményekből és feltevésekből fakadó érvelés tisztázása.

E lépés nélkül a szoftverünknek kevés reménye van arra, hogy hosszú távon a kívánt eredményeket hozza.

Vegyük figyelembe, hogy a dokumentumnak nem feltétlenül kell próza formájában lennie - egyes esetekben a megfelelő formátum egy javasolt API-specifikáció lehet, korlátozások, alapelvek vagy követelmények felsorolásával. A dokumentum célja, hogy megtestesítse a gondolkodásunkat, és megossza másokkal.

Végső gondolatként: nem mindenkinek kell itt dokumentumokat írnia. Vannak, akik egyszerűen végre akarják hajtani a dolgokat, és erre is bőven van hely - de ha csak végre akarjuk hajtani, akkor valaki más dokumentumában leírt terv, architektúra vagy megvalósítás szerint fogunk dolgozni. A területünk túl összetett, a törekvéseink pedig túl nagyok ahhoz, hogy összevissza építsünk szoftvert.
