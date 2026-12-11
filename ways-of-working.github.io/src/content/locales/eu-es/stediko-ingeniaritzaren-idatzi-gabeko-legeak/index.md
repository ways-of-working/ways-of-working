# Stediko ingeniaritzaren idatzi gabeko legeak

Dokumentu honek Stediko ingeniaritza-kulturaren oinarriak jasotzen ditu. Esparru
horri jarraitzearen ondorioz, produktuaren garapena batzuetan bat-batean geldi
daiteke. Lana bera nekagarria eta frustragarria izan daiteke. Aurrerapenak beste
metodo batzuk erabilita baino hainbat aldiz denbora gehiago har dezake.

Eragin hori epe laburrekoa, garrantzirik gabea eta azken batean hutsala da.
Esparrua gure epe luzeko asmoekin bat dator; ezer ez da garrantzitsuagoa
dimentsio horietan maila altuari eustea baino.

Hori da printzipioen eta lehentasunen arteko aldea: printzipioak kostua kostu
egiten dituzunak dira; gainerako guztia lehentasun bat besterik ez da.

### Oinarri nagusiak

* Murriztu epe luzeko eragiketa-lan errepikakorra.

* Ezabatu xahutzea.

### Praktikak

Ondorengo praktikak dira talde guztiengandik espero den gutxienekoa:

* Segurtasuna da zero lana.

  * Ez dago ezer gure sistemak babestea baino garrantzitsuagorik.

* Lehenetsi zaintza (on-call).

  * Ezarri alerta eta alarma sakon eta pragmatikoak.

  * Alerten eta alarmen oinarri-lerroa zero izatea espero da.

  * Lehenetsi deien arrazoiak arintzeko lana beste guztiaren gainetik,
    segurtasunaren salbuespenarekin.

* Definitu azpiegitura guztia kode gisa.

  * Definitu produkzioko azpiegitura guztia kode gisa, konpilazio- eta
    hedapen-hodietatik hasi eta eragiketa-panelak arte.

  * Automatizatu mendekotasunen eguneraketak eta produkziorako hedapenak.

  * Mantendu mendekotasun guztiak eguneratuta artxibatu gabeko biltegi guztietan.

  * Mendekotasunak banaka edo multzoka egunera daitezke, denbora errealean edo
    atzerapen batekin (segurtasunagatik edo erosotasunagatik), baina prozesuak
    automatizatuta egon behar du.

* Ikertu zerbitzu-metrikak, konpilazio-denborak eta azpiegituraren kostuak.

  * Berrikusi zerbitzu-metrikak, konpilazio-denborak eta azpiegituraren kostuak
    (bai eskaera bakoitzeko, bai gastu osoa).

  * Helburua ez da metrika horiek zorrotz minimizatzea etekin gero eta
    txikiagoak dituen inbertsio mugagabearen bidez, baizik eta alferrikako
    xahutzea eragiten duten konfigurazio- edo inplementazio-akatsak azaleratzea.

* Ekarri mina aurrera.

  * Zerbitzu baten etorkizuna ziurtatuta dagoenean (hau da, GA —erabilgarritasun
    orokorra— lortzen duenean edo laster lortuko duenean), aurreratu denborarekin
    zailagoak bihurtzen diren arazo teknikoak (adib., atzerako bateraezinak diren
    aldaketak; arkitektura-gabezia handiak).

### Praktiketarako praktikak

«Ahalik eta ondoen» ez da eraginkorra: «ahalik eta ondoen» nahikoa balitz, dena
lehendik ere martxan egongo litzateke!

Horren ordez, ezarri etengabeko hobekuntzarako mekanismoak: oro har,
prebentzio-kontrolak eta/edo detekzio-kontrolak ahal den guztietan, salbuespen
guztietarako oinarrizko arrazoiaren analisi-prozesu batekin.

## Osagaien hautaketa

Entropiaren aurkako borrokan, lehentasunak ezartzeko esparru hau erabiltzen dugu
osagai motetarako:

* Kudeatutako primitibo «zerbitzaririk gabeak» (serverless).

  * Erabili kudeatutako eta zerbitzaririk gabeko primitiboak («erabileraren
    araberako prezioa, gaitasun-plangintza gutxirekin edo batere gabe» gisa
    definituak) ahal den guztietan, baita funtzionalitatearen kontura ere.

  * Kudeatutako zerbitzu aukera horien artean, erabili erabilera-kasu jakin bati
    egokitzen zaion maila gorenekoa.

* Kode irekiko liburutegiak eta estandar irekiak.

  * Kudeatutako zerbitzu egokirik aurkitu ezin denean, erabili kode irekiko
    liburutegiak eta hartu estandar irekiak ahal den guztietan.

* Gure kodea eta formatuak.

  * Beste aukera guztiak agortu direnean, eraiki guk geuk.

### Osagai-iturriak aukeratzeko esparrua

* Optimizatu osagai-multzo kohesionatu bat, klaseko onenak aukeratu beharrean,
  alternatiba erakargarriagoak edo ezagunagoak egon arren.

* Osagai-multzo bat aukeratzean, inbertitu filosofikoki Stedirekin bat datozen
  abiadura handiko erakundeek eraikitako ekosistema etengabe metatzaileetan.
  Gaur egungo ekosistemak AWS (azpiegitura) eta GitHub (iturburu-kontrola,
  konpilazioa eta hedapena) dira.

* Sartu ekosistema berriak muga argi batean (adib., GitHub kodearen
  iturburu-kontrol, konpilazio eta hedapenerako; AWS kodea exekutatzeko),
  sistema baten erdian egin beharrean. Adibidez, ez genuke PlanetScale-n
  ostatatutako datu-base bat erabiliko bestela erabat AWS den backend batean.

## Birfaktorizazioak

Askotan zerbait eraikitzeko modu egokiagoak aurkitzen ditugu (hau da, goian
zerrendatutako esparruaren arabera egokiagoak) hasi ondoren, edo amaitu ondoren.
Adibidez, gure kodea idazten has gaitezke, eta geroago konturatu idatzi dugunak
kode irekiko liburutegiren baten antza duela.

Birfaktorizazioa:

* denborarekin errazagoa izango denean, errazagoa izan arte itxarongo dugu.

* denborarekin zailagoa izango denean, berandu gabe egingo dugu.

Oro har, birfaktorizazio bat aztertzean erabiltzen dugun esparrua galdera hau
da: gaur berriz hasiko bagina orain dakigun guztia jakinda, pentsatzen ari garen
modu berri honetan eraikiko genuke? Baietz bada, denborarekin errazagoa edo
zailagoa izango da? Modu berrian eraikiko bazenu eta denborarekin zailagoa
izango bada, egin orain.

Hala ere, eskala handiko alboko migrazioak (bezeroarentzat funtzionalki baliokide
den esperientzia ematen duten «lift-and-shift» motakoak) oso garestiak dira. Ahal
denean saihesten saiatzen gara.


## Komunikazioa


### Trukeak eztabaidatzea

Softwarea eraikitzeko ikuspegi guztiek bezala, Stediren ikuspegiak truke asko
dakartza, besteak beste, baina ez horietara mugatuta:

* Kudeatutako zerbitzuek, kode irekiko liburutegiek eta estandar irekiek sarritan
  ikasketa-kurba aldapatsua eta dokumentazio eskasa dute; askotan malgutasunik
  gabeak dira eta funtzionalitatea falta zaie.

* Kudeatutako zerbitzuak probatzen zailagoak dira, iteratzen motelagoak eta
  diagnostikatzen zailagoak; garestiak dira eta bide-orri aurreikusezinak dituzte.

* Azpiegitura kode gisa mantentzea nekagarria eta mingarria da.

* Mendekotasunen eguneraketa automatizatuak distraigarriak eta akats-joera
  handikoak dira.

Truke berberak behin eta berriz agertuko dira; elkargune bakoitzean zerrendatzea
distraigarria eta etsigarria da. Horren ordez, zentratu eztabaidak arintzean.
Adibidez:

* «Kudeatutako zerbitzu honek unitate-probak egitea zaila izango du. Pentsa
  dezagun plan bat konfiantzaz entregatzeko».

* «Hodeiko hedapenaren feedback-begizta tokiko garapena baino motelagoa denez,
  inbertitu beharko genuke hori azkartzeko tresnetan».

* «AWS liburutegi honen dokumentazioa urria eta zaharkitua da; beraz, ziurta
  dezagun goiz eta maiz egiten diogula ekarpena, testuingurua galdu aurretik».

* «AWS zerbitzu honek ez du onartzen etorkizunean nahiko dugun funtzio hau;
  beraz, antola dezagun bilera bat AWSko produktu-kudeatzailearekin, ikusteko
  bide-orrian dagoen guk geuk eraiki aurretik».

### Oztopoak eztabaidatzea

Teknologiak azkar eboluzionatzen du. Gaur erabiltzen ditugun ezaugarri eta
funtzionalitate guztiak ez ziren existitzen une batean; gaur existitzen ez diren
ezaugarriak eta funtzionalitateak bihar existi daitezke. Garrantzitsuena, gaur
existitzen ez direla uste duzun ezaugarriak eta funtzionalitateak agian dagoeneko
existitzen dira.

Oztopo batekin edo itxurazko kale itsu batekin topo egitean —adibidez, badirudi
kudeatutako zerbitzu edo liburutegi jakin batek ezin duela zerbait egin—,
bereizi noiz zehaztu duzun behin betiko zerbait ez dela onartzen, eta noiz agortu
dituzun bururatu zaizkizun ideiak, baina ez duzun behin betiko frogatu
ezinezkoa dela.

Beste hitz batzuetan: «ebidentziarik eza» ez da «ezaren ebidentzia». Ezintasun-
erabaki faltsuak izugarri garestiak dira guretzat, bereziki Stediren txoko bateko
erabaki faltsua Stedi osora zabaltzen delako.

Zerbait behin betikoa da iturburu-dokumentaziorako esteka bat eman dezakezunean,
posible ez dela berresten duena.

* Onargarria: «Lambda bat ezin da 15 minutu baino gehiago exekutatu — ikus
  dokumentazioa: Function timeout – 900 seconds (15 minutes)».

* Onartezina: «X-ray-k ez du kontuen arteko arrastoen jarraipena onartzen
  [aipamenik gabe]».

Gauza batzuk probatu dituzunean baina funtzionaraztea lortu ez duzunean, hori ez
da behin betikoa.

* Onargarria: «Ez dut lortu AWS baliabide hau tenant mailako rol baten bidez
  blokeatzea. Hona hemen probatu dudana…».

* Onartezina: «Tenant mailako IAM sarbideak ez du honetarako balio».

Gauza batzuk probatu badituzu eta zerbait funtzionaraztea lortu ez baduzu,
argitaratu nonbait: «Ez dut lortu hau funtzionaraztea, eta ideiak/denbora amaitzen
ari zaizkit. Hona hemen probatu dudana…». Hemen sinesgarritasuna galtzeko modurik
azkarrena zerbait posible ez dela faltsuki eta autoritatez aldarrikatzea da,
hori babesteko lanik egin gabe.

Beste alde batetik, zerbait ezinezko gisa aldarrikatzen ikusten baduzu
dokumentazio babeslerik gabe, eskatu dokumentazioa. Hori gertatzen ikusten baduzu
eta ez baduzu hura babesteko lana eskatzen, gure zorroztasun teknikoaren maila
jaitsi duzu.

###     Idatzizko komunikazioa

«Idatzi gauza garrantzitsuak» gure estandarrak ez du esan nahi «erregistratu
dagoeneko egindako ekintzak».

Idaztearen funtziorik garrantzitsuena pentsatzeko tresna izatea da. Horren
ondorioz, idaztea ia beti ekintzaren aurretik joan behar da, bereziki
software-garapenean.

Paul Graham-ek ederki azaldu zuen hori saiakera batean, eta handik hartu ditut
beheko pasarteak:

«Zerbaiti buruz idazteak, ondo dakizun zerbaiti buruz ere, normalean erakusten
dizu ez zenekiela uste bezain ondo. Ideiak hitzetan jartzea proba gogorra da.

Zerbait argitaratzen duzunean, ohitura da idatzi zenuena idatzi aurretik
pentsatzen zenuena zela. Zure ideiak ziren, eta orain adierazi dituzu. Baina
badakizu hori ez dela egia.

Ez da bakarrik ideiak hitz jakinetara lotu behar izatea idaztea hain zorrotz
egiten duena. Benetako proba idatzi duzuna irakurtzea da. Zure buruan dagoenaz
ezer ez dakien eta zuk idatzitakoa bakarrik ezagutzen duen irakurle neutrala
zarela egin behar duzu.

Baliteke pentsamenduak hain perfektuki eratuta dituzten pertsonak existitzea,
zuzenean hitzetara isurtzen direnak. Baina inoiz ez dut ezagutu horretarako gai
den inor, eta norbait ezagutuko banu gai dela esaten duena, haren mugen froga
irudituko litzaidake, haren gaitasunarena baino. Izan ere, filmetako topikoa da:
zerbait zaila egiteko plana duela esaten duen tipoa, eta gehiago galdetzean burua
kolpatu eta «Dena hemen goian dago» esaten duena. Filma ikusten ari diren guztiek
badakite horrek zer esan nahi duen. Onenean plana lausoa eta osatugabea da. Oso
litekeena da erabat baliogabetzen duen akats ezezagunen bat egotea.

Zehatz definitutako arloetan posible da ideia osoak buruan eratzea. Adibidez,
jendeak xakean joka dezake buruan. Eta matematikariek matematika apur bat egin
dezakete buruan, nahiz eta badirudien ez direla ziur sentitzen luzera jakin
batetik gorako frogak idatzi arte. Baina hori posible dirudi soilik hizkuntza
formal batean adieraz daitezkeen ideiekin.

Puntu nahiko ageriko hau hain luze finkatzearen arrazoia da askorentzat
harrigarria izango den beste batera daramala. Zure ideiak idazteak beti
zehatzago eta osoago egiten baditu, gai bati buruz idatzi ez duen inork ez du
hartaz ideia guztiz eraturik. Eta inoiz idazten ez duen norbaitek ez du hutsala
ez den ezertaz ideia guztiz eraturik.

Haiei iruditzen zaie baietz, batez ere beren pentsamendua kritikoki aztertzeko
ohiturarik ez badute. Ideiak osoak senti daitezke. Hitzetan jartzen saiatzen
zarenean bakarrik deskubritzen duzu ez direla. Beraz, zure ideiak inoiz proba
horren mende jartzen ez badituzu, ez dituzu inoiz ideia guztiz eratuak izango,
eta gainera ez zara inoiz konturatuko.

Ideiak hitzetan jartzea, noski, ez da bermea zuzenak izango direnik. Ezta
hurrik eman ere. Baina baldintza nahikoa ez bada ere, beharrezkoa da».

Dokumentu bat idaztea ez da keinu hutsala, eta norbaiti zerbaiti buruzko
dokumentu bat eskatzea ez da zigor bat edo kontrol-mekanismo bat. Dokumentu bat
idaztea modu bat da:

* eskakizunak eta ustekizunak azaleratzeko, eta

* eskakizun eta ustekizun horietatik datorren arrazoiketa argitzeko.

Urrats hori gabe, gure softwareak itxaropen gutxi du epe luzera nahi ditugun
emaitzak emateko.

Kontuan izan dokumentu batek ez duela zertan prosa izan: kasu batzuetan,
dokumentuaren formatu egokia proposatutako API-zehaztapen bat izan daiteke,
muga, printzipio edo eskakizunen buletdun zerrendekin. Dokumentu baten helburua
zure pentsamendua gauzatzea eta besteekin partekatzea da.

Azken gogoeta gisa, hemen ez du denek dokumentuak idatzi behar. Batzuek gauzatu
besterik ez dute nahi, eta horretarako ere leku asko dago; baina gauzatu besterik
nahi ez baduzu, beste norbaiten dokumentuan deskribatutako plana, arkitektura edo
inplementazioa gauzatzen arituko zara. Gure domeinua konplexuegia da, eta gure
asmoak handiegiak, softwarea nolanahi eraikitzeko.
