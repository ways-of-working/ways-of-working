# Nerašytieji inžinerijos dėsniai Stedi įmonėje

Šiame dokumente užfiksuoti Stedi inžinerinės kultūros pagrindai. Laikantis šios
sistemos, produkto kūrimas kartais gali visiškai sustoti. Pats darbas gali būti
nuobodus ir varginantis. Pažanga gali trukti daug kartų ilgiau nei taikant kitus
metodus.

Šis poveikis yra trumpalaikis, nereikšmingas ir galiausiai neturintis reikšmės.
Sistema atitinka mūsų ilgalaikius siekius; niekas nėra svarbiau nei išlaikyti
aukštą kartelę šiais aspektais.

Tai ir yra principų bei pageidavimų skirtumas: principai yra tai, ką darai
nepaisydamas kainos – visa kita yra tik pageidavimas.

### Pagrindinės nuostatos

* Kuo labiau sumažinti ilgalaikį eksploatacinį varginantį darbą.

* Šalinti švaistymą.

### Praktikos

Šios praktikos yra minimalūs reikalavimai visoms komandoms:

* Saugumas yra nulinis darbas.

  * Nėra nieko svarbiau nei mūsų sistemų apsauga.

* Teikti pirmenybę budėjimui.

  * Įdiegti išsamų, pragmatišką įspėjimų ir pavojaus signalų sistemą.

  * Tikimasi, kad įspėjimų ir pavojaus signalų pradinis lygis bus nulis.

  * Pirmenybę teikti darbui, mažinančiam iškvietimų priežastis, aukščiau už viską,
    išskyrus saugumą.

* Visą infrastruktūrą aprašyti kaip kodą.

  * Visą produkcinę infrastruktūrą aprašyti kaip kodą, pradedant kūrimo ir
    diegimo grandinėmis, baigiant eksploatacijos skydeliais.

  * Automatizuoti priklausomybių atnaujinimą ir diegimą į produkciją.

  * Visose nearchyvuotose saugyklose visas priklausomybes laikyti naujausias.

  * Priklausomybės gali būti atnaujinamos pavieniui arba grupėmis, realiu laiku
    arba su tam tikru vėlavimu (dėl saugumo ar patogumo), tačiau procesas turi
    būti automatizuotas.

* Tirti paslaugų rodiklius, kūrimo trukmę ir infrastruktūros išlaidas.

  * Peržiūrėti paslaugų rodiklius, kūrimo trukmę ir infrastruktūros išlaidas
    (tiek vienai užklausai, tiek bendras).

  * Tikslas nėra griežtai sumažinti šiuos rodiklius neribotomis investicijomis,
    kurių nauda mažėja, o išaiškinti konfigūracijos ar įgyvendinimo trūkumus,
    sukeliančius nereikalingą švaistymą.

* Sunkumus spręsti iš anksto.

  * Kai paslaugos ateitis užtikrinta (tai yra, kai ji pasiekia arba netrukus
    pasieks visuotinį prieinamumą), iš anksto spręsti technines problemas,
    kurios laikui bėgant tampa sunkesnės (pvz., nesuderinami pakeitimai;
    dideli architektūriniai trūkumai).

### Praktikų praktikos

„Geriausios pastangos“ yra neveiksmingos – jei pakaktų „geriausių pastangų“,
viskas jau būtų padaryta!

Vietoj to diegti nuolatinio tobulinimo mechanizmus – paprastai: prevencines
ir (arba) aptikimo kontrolės priemones, kur tik įmanoma, o išimtims taikyti
pagrindinių priežasčių analizės procesą.

## Komponentų pasirinkimas

Kovodami su entropija, komponentų tipams taikome šią prioritetų sistemą:

* Valdomi „beserveriai“ pagrindiniai elementai.

  * Kur tik įmanoma, naudoti valdomus, beserverius (apibrėžiama kaip „kainodara
    pagal naudojimą, beveik nereikalaujanti pajėgumų planavimo“) pagrindinius
    elementus, net jei tai kainuotų funkcionalumo.

  * Tarp tų valdomų paslaugų pasirinkimų naudoti aukščiausio lygio pagrindinį
    elementą, tinkantį konkrečiam naudojimo atvejui.

* Atvirojo kodo bibliotekos ir atvirieji standartai.

  * Kai tinkamos valdomos paslaugos rasti nepavyksta, kur tik įmanoma naudoti
    atvirojo kodo bibliotekas ir taikyti atvirus standartus.

* Mūsų pačių kodas ir formatai.

  * Kai visos kitos galimybės išnaudotos, sukurti patiems.

### Komponentų šaltinių pasirinkimo sistema

* Siekti darnaus komponentų rinkinio, o ne parinkti geriausius kiekvienoje
  srityje, net jei yra patrauklesnių ar populiaresnių alternatyvų.

* Rinkdamiesi komponentų rinkinį, investuoti į nuolat augančias ekosistemas,
  kurias kuria sparčiai veikiančios organizacijos, filosofiškai artimos Stedi.
  Dabartinės ekosistemos: AWS (infrastruktūra) ir GitHub (šaltinio kodo
  valdymas, kūrimas ir diegimas).

* Naujas ekosistemas įvesti aiškioje riboje (pvz., GitHub šaltinio kodo
  valdymui, kūrimui ir diegimui; AWS kodui vykdyti), o ne sistemos viduryje.
  Pavyzdžiui, nenaudotume PlanetScale talpinamos duomenų bazės kitaip visiškai
  AWS pagrįstoje užpakalinėje sistemoje.

## Pertvarkymai

Dažnai randame tinkamesnių būdų kažką sukurti (tai yra tinkamesnių pagal
aukščiau aprašytą sistemą) jau pradėję arba net baigę. Pavyzdžiui, galime
pradėti rašydami savo kodą ir vėliau suprasti, kad tai, ką parašėme, panašu į
kokią atvirojo kodo biblioteką.

Kai pertvarkymas:

* laikui bėgant taps lengvesnis, lauksime, kol taps lengviau.

* laikui bėgant taps sunkesnis, darysime jį nedelsdami.

Apskritai svarstydami pertvarkymą klausiame: jei pradėtume iš naujo šiandien,
žinodami viską, ką žinome dabar, ar kurtume taip, kaip dabar svarstome? Jei
taip, ar laikui bėgant bus lengviau, ar sunkiau? Jei kurtumėte naujuoju būdu ir
laikui bėgant bus sunkiau, darykite tai dabar.

Vis dėlto didelio masto šoninės migracijos (perkėlimai, po kurių klientų patirtis
funkciškai lieka ta pati) yra labai brangios. Stengiamės jų vengti, kai tik
įmanoma.


## Bendravimas


### Kompromisų aptarimas

Kaip ir visi programinės įrangos kūrimo būdai, Stedi požiūris turi daug
kompromisų – įskaitant, bet jais neapsiribojant:

* Valdomos paslaugos, atvirojo kodo bibliotekos ir atvirieji standartai dažnai
  turi stačias mokymosi kreives ir prastą dokumentaciją; jos dažnai yra
  nelanksčios ir joms trūksta funkcionalumo.

* Valdomas paslaugas sunkiau testuoti, jas lėčiau iteruoti ir sunkiau
  diagnozuoti; jos brangios, o jų plėtros planai nenuspėjami.

* Infrastruktūros kaip kodo priežiūra yra nuobodi ir skausminga.

* Automatizuoti priklausomybių atnaujinimai blaško ir yra linkę į klaidas.

Šie patys kompromisai kartosis vėl ir vėl; juos išvardyti kiekvienoje kryžkelėje
yra blaškanti ir demoralizuojanti. Vietoj to aptarimus sutelkti į švelninimą.
Pavyzdžiui:

* „Kadangi šią valdomą paslaugą bus sunku testuoti vienetų testais, sugalvokime
  planą, kaip galėtume išleisti užtikrintai.“

* „Kadangi diegimo į debesį grįžtamojo ryšio ciklas lėtesnis nei vietinio
  kūrimo, turėtume investuoti į įrankius, kurie tai pagreitintų.“

* „Šios AWS bibliotekos dokumentacija skurdi ir pasenusi, tad pasirūpinkime ją
  papildyti anksti ir dažnai, kol neprarasime konteksto.“

* „Ši AWS paslauga nepalaiko funkcijos, kurios mums vėliau prireiks, todėl
  suplanuokime susitikimą su AWS produkto vadovu, kad sužinotume, ar ji yra jų
  plėtros plane, prieš kurdami patys.“

### Kliūčių aptarimas

Technologijos sparčiai vystosi. Visų šiandien naudojamų ypatybių ir
funkcionalumo kadaise nebuvo; ypatybės ir funkcionalumas, kurių šiandien nėra,
rytoj gali atsirasti. Svarbiausia, ypatybės ir funkcionalumas, kurių, jūsų
manymu, šiandien nėra, jau gali egzistuoti.

Susidūrę su kliūtimi ar akivaizdžia aklaviete – pavyzdžiui, kai atrodo, kad
tam tikra valdoma paslauga ar biblioteka kažko negali – skirkite situaciją, kai
galutinai nustatėte, kad kažkas nepalaikoma, nuo situacijos, kai išnaudojote
savo sugalvotas idėjas, bet neįrodėte, kad tai neįmanoma.

Kitaip tariant: „įrodymų nebuvimas“ nėra „nebuvimo įrodymas“. Klaidingos
išvados apie negalimybę mums labai brangiai kainuoja, ypač todėl, kad klaidinga
išvada viename Stedi kampelyje pasklinda po visą Stedi.

Kažkas yra galutinai nustatyta, kai galite pateikti nuorodą į šaltinio
dokumentaciją, patvirtinančią, kad tai neįmanoma.

* Priimtina: „Lambda negali veikti ilgiau nei 15 minučių – žr. dokumentaciją:
  Function timeout – 900 seconds (15 minutes).“

* Nepriimtina: „X-ray nepalaiko tarpsąskaitinių pėdsakų [be nuorodos].“

Kai išbandėte daug dalykų, bet nepavyko priversti veikti, tai nėra galutinė
išvada.

* Priimtina: „Man nepavyko apriboti šio AWS ištekliaus per nuomininkui
  skirtą vaidmenį. Štai ką išbandžiau…“

* Nepriimtina: „Nuomininkui skirta IAM prieiga čia neveiks.“

Jei išbandėte daug dalykų ir nepavyko kažko priversti veikti, parašykite
kur nors: „Man nepavyko to priversti veikti, o idėjų ir (arba) laiko vis
mažiau. Štai ką išbandžiau…“ Greičiausias būdas prarasti patikimumą yra
klaidingai ir autoritetingai paskelbti, kad kažkas neįmanoma, neatlikus darbo,
kuris tai pagrįstų.

Kita vertus, jei matote, kad kažkas paskelbta neįmanomu be patvirtinančios
dokumentacijos, paprašykite dokumentacijos. Jei tai matote ir neprašote
pagrindžiančio darbo, nuleidžiate mūsų techninio kruopštumo kartelę.

### Rašytinis bendravimas

Mūsų standartas „Užrašyk svarbius dalykus“ nereiškia „užfiksuok jau atliktus
veiksmus“.

Svarbiausia rašymo funkcija yra būti mąstymo įrankiu. Iš to išplaukia, kad
rašymas beveik visada turėtų būti prieš veiksmą, ypač kuriant programinę įrangą.

Paul Graham tai gražiai paaiškino esė, iš kurios žemiau pateikiu ištraukas:

„Rašydamas apie kažką, net apie tai, ką gerai išmanai, dažniausiai pamatai, kad
žinojai ne taip gerai, kaip manei. Mintis išreikšti žodžiais yra griežtas
išbandymas.

Kai ką nors paskelbi, įprasta manyti, kad tai, ką parašei, buvo tai, ką galvojai
prieš rašydamas. Tai buvo tavo idėjos, o dabar jas išreiškei. Bet žinai, kad
taip nėra.

Rašymą tokį reiklų daro ne vien būtinybė mintis įspausti į konkrečius žodžius.
Tikrasis išbandymas yra perskaityti tai, ką parašei. Turi apsimesti neutraliu
skaitytoju, kuris nieko nežino apie tai, kas tavo galvoje, tik tai, ką parašei.

Gali būti žmonių, kurių mintys taip tobulai susiformavusios, kad tiesiog
sklandžiai pereina į žodžius. Bet aš nesu sutikęs nė vieno, kuris tai gebėtų, o
jei sutikčiau tokį, kuris sako gebąs, tai atrodytų labiau jo ribotumo, o ne
gebėjimo įrodymas. Iš tiesų tai filmų štampas: vyrukas, kuris tvirtina turįs
planą kaip padaryti kažką sudėtingo, o paklaustas toliau pabeldžia sau į galvą
ir sako: „Viskas čia.“ Visi, žiūrintys filmą, supranta, ką tai reiškia. Geriausiu
atveju planas miglotas ir neišbaigtas. Labai tikėtina, kad yra kažkokia
neatrasta klaida, kuri jį visiškai paverčia nebetinkamu.

Tiksliai apibrėžtose srityse galima susidėlioti išbaigtas idėjas galvoje.
Pavyzdžiui, žmonės gali žaisti šachmatais mintyse. O matematikai tam tikrą
matematikos dalį gali atlikti mintyse, nors atrodo, kad jie nesijaučia tikri dėl
įrodymo, viršijančio tam tikrą ilgį, kol jo neužrašo. Bet tai atrodo įmanoma tik
su idėjomis, kurias gali išreikšti formalia kalba.

Priežastis, kodėl taip ilgai aiškinau šį gana akivaizdų dalyką, yra ta, kad iš
jo seka kitas, kuris daugeliui pasirodys šokiruojantis. Jei idėjų užrašymas
visada daro jas tikslesnes ir išbaigtesnes, tai niekas, kas apie temą nėra
rašęs, neturi visiškai susiformavusių idėjų apie ją. O tas, kas niekada
nerašo, neturi visiškai susiformavusių idėjų apie nieką, kas nėra trivialu.

Jiems atrodo, kad turi, ypač jei jie nėra pratę kritiškai nagrinėti savo
mąstymo. Idėjos gali atrodyti išbaigtos. Tik bandydamas jas išreikšti žodžiais
supranti, kad taip nėra. Taigi, jei savo idėjų niekada nepaduodi šiam
išbandymui, ne tik niekada neturėsi visiškai susiformavusių idėjų, bet ir
niekada to nesuprasi.

Idėjų išreiškimas žodžiais tikrai negarantuoja, kad jos bus teisingos. Toli
gražu ne. Bet nors tai nėra pakankama sąlyga, ji yra būtina.“

Dokumento rašymas nėra formalus gestas, o dokumento prašymas iš kitų nėra bausmė
ar kontrolės mechanizmas. Dokumento rašymas yra būdas:

* iškelti į dienos šviesą reikalavimus ir prielaidas, ir

* siekti samprotavimo aiškumo, kylančio iš tų reikalavimų ir prielaidų.

Be šio žingsnio mūsų programinė įranga turi mažai vilčių ilgainiui pasiekti
norimų rezultatų.

Atkreipkite dėmesį, kad dokumentas nebūtinai turi būti proza – kai kuriais
atvejais tinkamas dokumento formatas gali būti siūloma API specifikacija su
punktais apie apribojimus, principus ar reikalavimus. Dokumento tikslas –
materializuoti jūsų mąstymą ir pasidalyti juo su kitais.

Galiausiai, ne visi čia privalo rašyti dokumentus. Kai kurie žmonės tiesiog nori
vykdyti, ir tam yra daug vietos – bet jei norite tik vykdyti, vykdysite
kieno nors kito dokumente aprašytą planą, architektūrą ar įgyvendinimą. Mūsų
sritis per sudėtinga, o ambicijos per didelės, kad kurtume programinę įrangą
paskubomis.
