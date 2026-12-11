# A pragmatikus nyílt forráskódú hozzájáruló

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Részletek, a fókusz érdekében szerkesztve.

Tartalom:

* 0. lépés: Beszéljünk a jogi osztállyal
* 1. lépés: Tájékozódjunk
* 2. lépés: Szerezzük meg a karbantartók támogatását
* 3. lépés: Végezzük el a munkát
* 4. lépés: Végezzük el a többi munkát
* 5. lépés: A célegyenes
* 6. lépés: Zárjuk le

Néha az az érzésem, hogy a fizetett programozók a következők valamilyen kombinációja miatt kerülik a nyílt forráskódú kód javítását vagy bővítését:

* Nem gondolják, hogy ez a munkájuk része.

* A munkáltatójuk nem gondolja, hogy ez a munkájuk része, és/vagy nem rendelkezik a szükséges jogi háttérrel és akarattal.

* Korábban csalódtak az elutasított vagy figyelmen kívül hagyott javítási kérésekben.

* Aggódnak a teljes folyamat időigénye miatt.

Ezek érthető akadályok, és szeretném lebontani őket. Tágabban nézve két célom van ezzel az útmutatóval.

Először is, szeretném ösztönözni a nyílt forráskódú szoftverek által megtestesített közös tudás ápolását. Különösen, ha nagyobb léptékű környezetben dolgozunk, vagy ígéretes új technológiák korai alkalmazói vagyunk, remek lehetőségünk van olyan problémák és fejlesztési területek felismerésére, amelyek mindenkinek hasznára válhatnak.

Másodszor, egy forgatókönyvet szeretnék adni ahhoz, hogyan lehet sikeresen végezni ezt a munkát, és tisztázni, mire számíthatunk, illetve mit várnak el tőlünk. Az évek során számos projekthez járultam hozzá, általában úgy, hogy találtam egy kódot, amely a problémám 95%-át megoldja, a hiányzó 5%-ot pedig visszaadtam a projektnek. Emellett behatóbban dolgoztam egyetlen nyílt forráskódú közösségben, az OpenStackben, ahol a nyilvános hozzájárulás és az elosztott együttműködés a megszokott működés.


## 0. lépés: Beszéljünk a jogi osztállyal

**Mielőtt bármi mást tennénk, kérjük a jogi osztály jóváhagyását.** Még ha olyan projekthez járulunk is hozzá, amelynek nincs Hozzájárulói Licencszerződése (CLA), kötelességünk gondoskodni arról, hogy ne növeljük a cégünk vagy a saját kockázatunkat. Ideális esetben ez a beszélgetés azzal végződik, hogy jóváhagyják az átnézett CLA-k aláírását; a vállalati CLA-k (CCLA), ha a projekt támogatja őket, lehetővé teszik, hogy a csapat új tagjai maguk intézzék a licenceket, és sokkal jövőállóbbak, mint az egyetlen munkatárshoz kötött egyéni CLA-k.

Ez kissé nehézkes lehet, de tapasztalatom szerint főként idő kérdése. Szükség lehet némi türelemre, hogy az összes érintettet végigvezessük a nyílt forráskódhoz való visszajuttatás üzleti indokain és az esetleges kockázatokon. Általában a következő érvelésre támaszkodom:

* Jelenleg használjuk az X nyílt forráskódú rendszert, amely képességei és költséghatékonysága révén üzleti értéket nyújt, azaz általában ingyenes, „mint a sör”.

* Ugyanakkor módosítás nélkül nem tud kezelni egy új üzleti felhasználási esetet.

* A módosítás ráfordítása csekély a korlátozás megkerüléséhez képest.

* Nem kell, és nem is fogunk szabadalmaztatott kódot nyilvánosságra hozni.

* A kód privát átalakítása (forkolás) hosszú távú karbantartási terhet jelent, és kockázatot növel. Valószínű, hogy az X-et a jövőben úgy módosítják, hogy az átalakításaink jelentős átdolgozást igényelnek, és ezzel akadályozzák a biztonsági frissítéseket.

* A kód nyilvános átalakítása csökkenti ezt a kockázatot, és (különösen, ha az X ismert az iparágban) a cég láthatóságának növelésével új tehetségek vonzására is szolgálhat.

* Az X-hez való hozzájárulás tehát az üzlet legjobb érdekét szolgálja.

**Megfelelő motiváció mellett még soha nem láttam elbukni ezt az érvelést.** De biztos vagyok benne, hogy vannak kivételek. Egy dolgot érdemes észben tartani: nem azért érvelünk, hogy ténylegesen elvégezzük a munkát, és nem is az időráfordítást vagy a megtérülést becsüljük; a lehetőség mellett érvelünk. Mindazonáltal készüljünk fel arra, hogy konkrét példákat mondjunk azokra a hozzájárulásokra, amelyeket tehetünk.

## 1. lépés: Tájékozódjunk

**Gyakran látom, hogy a fejlesztők kihagyják ezt a lépést, és rögtön beküldenek egy javítást.** Ez frusztrációhoz vezethet mind nekünk, mind a karbantartóknak. Ha gyorsan átnézzük az esetleges hozzájárulási folyamatot, és beleképzeljük magunkat a karbantartók helyébe, azzal gyakran megelőzhetők ezek a problémák.

**Mi a hozzájárulási folyamat?** Kell-e előbb CLA-t aláírni? Szívesen fogadnak pull requesteket a tárolóban? Találunk példákat külső hozzájárulásokra? Hogyan reagáltak a karbantartók a hozzájárulási kérésre? Tanulhatunk ebből valamit?

**Mennyire aktívak a karbantartók?** Naponta átnézik a javításokat, vagy inkább szórványosan? Észreveszünk mintázatokat abban, hogyan és mikor válaszolnak a megkeresésekre? Közös karbantartói modell van, vagy egyetlen tulajdonos? Ha közös, ki tűnik a legaktívabbnak az utóbbi időben?

**Mennyi ideig fog ez reálisan tartani?** Mekkora a késés egy pull request megnyitása és beolvasztása között? Ennek mekkora része a javítás szerzőjére várakozás, és mekkora a karbantartók visszajelzése? Hány javítást kell majd készítenünk, és sorrendben kell-e őket elkészíteni? Ezekből általában durva becslést kaphatunk, de van egy ökölszabályom is: számítsunk két hétre–egy hónapra egy hibajavítás beolvasztásához, és három hónapra–egy évre jelentős új funkciók esetén. Ennek nagy része azon múlik, mennyi figyelmet fordítunk a folyamat gondozására.

## 2. lépés: Szerezzük meg a karbantartók támogatását

**Kisebb változtatásoknál ez a lépés általában kihagyható.** De ha a kódbázis bármilyen jelentős módosítására gondolunk, az itt eltöltött idő befektetés, amely az egész folyamatot simábbá teszi. A célunk, hogy legalább egy karbantartót találjunk, aki támogatja a változtatásunkat.

**Találkozzunk a karbantartókkal ott, ahol vannak.** Van Slack-csatornájuk, amelyen a változtatásokat egyeztetik és az információkat megosztják? Kéthetente tartott szakmai érdekcsoport (SIG) megbeszélésük? Levelezőlistájuk? Derítsük ki, melyik a kedvelt kommunikációs módjuk, majd mutatkozzunk be. Mondjunk néhány szót arról, kik vagyunk, miért érdekel minket a projekthez való hozzájárulás, és milyen problémát szeretnénk megoldani.

**Kövessük a hivatalos javaslati folyamatot.** Ha a projekt javaslati rendszert használ (például a Kubernetes Enhancement Proposal [KEP]), ismerjük meg, hogyan kell javaslatot benyújtani. Beszélhetünk a karbantartókkal a javaslat előtt, vagy értesíthetjük őket a benyújtás után. Úgy gondolom, hogy itt is fontos a „meleg átadás”: személyesen keressük meg a karbantartókat, hogy tudják, nyitottak vagyunk a megbeszélésre, és komolyan vesszük egy jelentős hozzájárulás folyamatának megkezdését.

**Állapodjunk meg a hatókörben, és vezessünk írásos nyomot.** Ha a karbantartókkal folytatott beszélgetések során megegyezésre jutunk a hozzájárulásunk hatókörében, és ami fontos, abban, hogy mi tekinthető hatókörön kívülinek, ezt írjuk le valahol nyilvánosan. Ez segíthet kontextust adni más karbantartóknak, akik később átnézhetik a munkát. Általában ennek a javaslati dokumentumban is szerepelnie kell, ha van ilyen folyamat, de így is hasznos, ha más feljegyzések is vannak.

## 3. lépés: Végezzük el a munkát

**Ne féljünk forkolni.** Vannak, akik összerezzennek a „fork” szótól. Én személy szerint, amikor nyílt forráskódú hozzájáruláson dolgozom, mindig forkolom a projektet, ott készítem el a javításokat, és egy ideig belsőleg a forkot használom. Kompromisszumot kötünk a szállítás sebessége (a javítás azonnali kihasználása) és a karbantartási teher (a fork hordozása a frissítéseken át) között; a munkahelyeimen az előbbi általában erősebb, attól függően, milyen gyakran számítunk upstream változtatások átvételére. A belső forkolás azt is lehetővé teszi, hogy valós környezetben kipróbáljuk a változtatásainkat, mielőtt az upstreambe küldjük a javításokat. Így gyakran találok hibákat, vagy kijavíthatom a valami működéséről alkotott téves feltevéseimet.

**Dolgozzunk visszafelé a konkrét kívánt eredménytől.** Törekedjünk olyan általános mechanizmus megtalálására, amely ezt az eredményt (és esetleg másokat is) segít elérni. Például ebben a régi webpack-javításban azt akartam, hogy a webpack által készített fájlok nevében szerepeljen egy Git commit SHA. Ahelyett, hogy ezt az esetet közvetlenül kódoltam volna, azt javasoltam, hogy a bővítmények új fájlnévminta-helyőrzőket tudjanak biztosítani. Ez lehetővé tette, hogy az igényemet egy különálló bővítményben oldjam meg, és úgy tűnik, az évek során másoknak is hasznos volt.

**Adjunk hozzá teszteket.** Ha hibát találtunk valamilyen kódban, az valószínűleg azt jelenti, hogy nem volt elég jó teszt arra a viselkedésre. Adjunk hozzá egy tesztet, amely a javításunk nélkül elbukik, a javítással pedig sikeres. Ha új funkcionalitást adunk hozzá, gondoskodjunk a jó lefedettségről. A karbantartók végső soron felelnek a kódunk hibáiért, a mi dolgunk pedig az, hogy ezt a terhet a lehető legnagyobb mértékben csökkentsük. Előfordul, hogy nincs megfelelő tesztinfrastruktúra a szükséges tesztek kifejezéséhez. Ilyenkor keressük meg a karbantartókat, és kérdezzük meg a véleményüket a továbblépésről; gyakran beérik kisebb tesztlefedettséggel, mert éppen azon dolgoznak, hogy általános megoldást találjanak a kód adott részének tesztelésére.

**Minden javítás egyetlen atomi változtatás legyen.** A „változtatás” fogalmának meghatározása értelmezés kérdése. Ha sokat dolgozunk egy nyílt forráskódú projektben, és egy nagy funkciót valósítunk meg, amely a kód sok területét érinti, valószínűleg érdemes a megvalósítás minden részét külön javításra bontani, amely a kódbázis egy részhalmazát célozza. Ez akkor működik a legjobban, ha a munkánk tágabb kontextusa ismert és formálisan nyomon követett; nem minden projektben van ilyen infrastruktúra. Szeretem szűk körűre szabni a javításaimat, hogy minimalizáljam az átnézők kontextusterhét. Például egy nagyobb funkción dolgozva először azonosítottam egy (meglehetősen nagy) refaktorálást, amely megkönnyíti a funkció megvalósítását. Erre egy javítást küldtem be, majd egy másikat a funkció minimális megvalósításával.

**Ha az atomi változtatás is nagy, bontsuk iteratív commitokra.** Az utóbbi példajavításban több commitra bontottam, hogy könnyebb legyen átnézni, és látszódjon a gondolatmenet. Szétszedhettem volna ezeket külön pull requestekre is, de úgy láttam, hogy (az átnézők) kognitív terhét csökkenti, ha minden egyetlen pull requestben van, amelyre hivatkozni lehet és amelyet iterálni lehet. Ha a commitokat így struktúráljuk, később bármikor szétbonthatjuk külön kérésekre.

**Tartsuk minimumon a refaktorálást.** Csábító lehet „rendbe tenni” a kód más, a mi kódunkhoz közvetlenül nem kapcsolódó részeit. Nehéz lehet, de próbáljunk ellenállni ezeknek a késztetéseknek. Minden szükségtelen refaktorálás, különösen ha a kód olvashatóságát vagy stílusát érinti, növeli az átnéző munkáját, és elvonja a figyelmet arról, mit szeretnénk valójában elérni a javítással. A refaktorálást csak arra korlátozzuk, ami a változtatásunk lehetővé tételéhez szükséges. Később visszatérhetünk, és elvégezhetjük a refaktorálást, ha szeretnénk. A javítási kérések jó alkalmat adnak arra is, hogy megkérdezzük a karbantartókat, mit szólnának egy ilyen jövőbeli refaktoráláshoz, így korai támogatást szerezhetünk.

**Őrizzük meg a visszafelé kompatibilitást.** A nyílt forráskódú projekteket sokan használják, és nem tudhatjuk, milyen módokon használják ma. Valószínűleg minket is megégetett már, hogy egy könyvtár főverzió-emelés nélkül változtatta meg az alapértelmezett viselkedését vagy az API felületét. A főverziók nagy lépések egy nyílt forráskódú kódbázis életében, és ha a változtatásunkat egy törést okozó kiadáshoz kötjük, drasztikusan megnő a késés, amíg elérhetővé válik. Ezért törekedjünk arra, hogy bármit teszünk, az ne törje meg a meglévő viselkedést.

## 4. lépés: Végezzük el a többi munkát

**Írjunk jó dokumentációt.** A projekthez hozzáadott minden új képességhez írjunk dokumentációt. Néha egy teljesen új dokumentációs szakaszt kell létrehozni! Nem hiszem, hogy érvelnem kellene a dokumentáció előnyei mellett, és azt sem, mennyire frusztráló, ha a dokumentáció kifejezetten hiányos. Ha ez a feladat különösen nehéz nekünk, úgy sejtem, hogy a nagy nyelvi modellek manapság elég jók a dokumentáció írásában, és jó eszközök lehetnek egy funkció működésének fogyaszthatóbb formában való összefoglalásához. Ezt magam még nem próbáltam ki, és minden dokumentációt továbbra is kézzel írok.

**A példák is dokumentációnak számítanak.** A nyílt forráskódú kód műszaki dokumentációja általában „műszaki referencia” jellegű. Ez azonban a dokumentáció csak egyik fajtája. A példák inkább „hogyan csináljuk” jelleget adnak, és néha a megmutatás tényleg jobb, mint az elmondás. Ha újabb funkciót adunk a kódhoz, mutassunk néhány példát a használatára.

## 5. lépés: A célegyenes

**Keressük meg proaktívan a karbantartókat.** Nagyobb változtatásnál használjuk a 2. lépésben kialakított csatornákat és kapcsolatokat. A karbantartók akár a saját folyamataik részeként is szeretnék formálisan megvitatni a változtatásunkat, és ha előre szólunk, hogy a javításunk készen áll az átnézésre, az segít nekik eldönteni a priorizálást. Kisebb változtatásoknál ezt általában nem teszem, mert kissé zavarónak találom, hogy a karbantartókat olyasmiért pingeljük, amiről a javítási kérés révén már amúgy is értesültek.

**Időnként udvariasan érdeklődjünk, hogy növeljük a láthatóságot.** Ha nehezen találok szemeket egy javítási kérésre, általában várok egy-két hetet, majd kedvesen megpingelek néhány karbantartót, és megkérem őket, hogy nézzék meg a javítást, vagy jelezzék, ha még bármit tennem kell. Ha ez elsőre nem hat, egy hét múlva újra megteszem. Ha eltelik nagyjából egy hónap, kezdek kreatívabb lenni, és megpróbálom elérni őket valamilyen más megfelelő nyilvános közösségi csatornán. Mindig legyünk udvariasak, és semmiképp se legyünk erőszakosak; még ha úgy is gondoljuk, hogy segítünk a projektnek, a karbantartók idejét és figyelmét is igénybe vesszük.

**Amint megkapjuk a karbantartók figyelmét, lépjünk azonnal.** Főleg nagyobb kéréseknél, ha megkapjuk a kódunk első körös átnézését, igyekezzünk egy napon belül reagálni a visszajelzésre. Ez frissen tartja a javításról szóló beszélgetést mindenki számára. A karbantartó éppen időt fordított arra, hogy a kódunk átnézésével kontextust építsen a munkánkról, és tapasztalatom szerint értékelik a megjegyzésekre adott gyors választ. Ezt nehéz lehet egyensúlyba hozni a saját munkahelyi kötelezettségeinkkel. Igyekszem előre jelezni, hogy amikor egy javítás a végső szakaszban van, szükségem lesz némi tartalék munkaidőre.

## 6. lépés: Zárjuk le

**Ha idáig eljutottunk, a javításunkat elfogadták!** Mindig nagyszerű érzés (megkönnyebbülés?) látni, hogy a beolvasztás sikeresen lezajlik. Ez nem mindig történik meg: van néhány pull requestem, amely évek óta áll, és csak szomorú „+1” megjegyzések csordogálnak rajta. Pragmatikus hozzájáruló számára ez nem nagy probléma, mert általában azt jelzi, hogy a kód lassan fejlődik, így nem jelent túl sok munkát a saját fork karbantartása.

**Köszönjük meg azoknak a karbantartóknak, akik átnézték a kódunkat.** A karbantartónak lenni gyakran hálátlan feladat, ezért úgy találom, hogy egy őszinte köszönet sokat számít. Sokat tanulok a nyílt forráskódú karbantartókkal folytatott kódátnézésekből, és ezt ajándéknak tekintem. Hagyhatunk egy köszönetet a javításról szóló beszélgetésben, vagy megkereshetjük őket közvetlenül, attól függően, melyik tűnik megfelelőbbnek a korábbi kommunikációnk alapján.

**Csökkentsük a buszfaktorunkat.** Elkezdtünk egy hosszabb, összefüggő funkciósorozatot? Ha igen, gondoskodjunk róla, hogy valahol világosan dokumentálva legyenek a munka következő lépései. Sok minden megtörténhet. Más munkahelyi kötelezettségek foglalhatják le teljes figyelmünket, elbocsáthatnak minket, vagy a cégünk egyáltalán abbahagyhatja a javított szoftver használatát. Mégis előfordulhat, hogy valaki később be akarja fejezni, amit elkezdtünk. Ennek lehetségesnek kell lennie a mi közreműködésünk nélkül is.

**Hozzuk vissza a javításainkat belsőleg.** Ha a kód privát forkján dolgoztunk, törekedjünk arra, hogy a változtatásainkat visszahozzuk a forkunkba. Talán még azt is lehetővé tettük, hogy egyáltalán ne kelljen többé a forkot használnunk!
