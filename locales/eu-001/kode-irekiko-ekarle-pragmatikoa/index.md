# Kode irekiko ekarle pragmatikoa

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Zatiak aukeratuta eta editatuta, gaiari eusteko.

Edukia:

* 0. urratsa: Hitz egin legelariekin
* 1. urratsa: Ezagutu ingurunea
* 2. urratsa: Lortu mantentzaileen babesa
* 3. urratsa: Egin lana
* 4. urratsa: Egin beste lana
* 5. urratsa: Helmuga-lerroa
* 6. urratsa: Lotu muturrak

Batzuetan iruditzen zait soldatapeko programatzaileek saihestu egiten dutela kode irekia konpontzea edo hedatzea, honako hauen konbinazioren batengatik:

* Ez dute uste beren lanaren parte denik.

* Haien enpleguemaileak ez du uste haien lanaren parte denik, eta/edo ez du beharrezko legezko azpiegiturarik eta borondaterik.

* Iraganean frustratu egin dira baztertutako edo alde batera utzitako partxe-eskaerengatik.

* Kezkatuta daude prozesu osoak eskatzen duen denbora-konpromisoaz.

Oztopo ulergarriak dira, eta nik haiek hautsi nahi nituzke. Orokorrago esanda, bi helburu ditut gida honetarako.

Lehenik, kode irekiko softwareak adierazten duen ezagutza partekatua sustatzera animatu nahi dut. Bereziki eskala handiagoko inguruneetan lan egiten baduzu edo teknologia berri itxaropentsuen lehen erabiltzaileetako bat bazara, aukera ezin hobea duzu denen mesedean izan daitezkeen arazoak eta hobetzeko arloak antzemateko.

Bigarrenik, lan mota hau arrakastaz egiteko estrategia-liburu bat eman nahi dut, eta zer espero dezakezun eta zer espero izango den zugandik argitu. Urteetan proiektu askori egin diet ekarpena, oro har eredu honi jarraituz: nire arazoaren % 95 konpontzen duen kode bat identifikatu eta gainerako % 5a ekarri. Kode irekiko komunitate bakar batean, OpenStack-en, ere lan sakonagoa egin dut; bertan ekarpen publikoak eta koordinazio banatua dira ohikoa.


## 0. urratsa: Hitz egin legelariekin

**Beste ezer egin baino lehen, lortu zure lege-sailaren onespena.** Contributor License Agreement (CLA) ez duen proiektu bati ekarpena egiten ari bazara ere, ziurtatzeko betebeharra duzu ez diozula arriskurik gehitzen zure enpresari edo zeure buruari. Idealki, elkarrizketa horren ondorioz berrikusitako edozein CLA sinatzeko onespena lortzen da; enpresa-CLAek (CCLA), proiektuak onartzen baditu, aukera eman dezakete zure taldeko kide berriek lizentziak beren kabuz kudeatzeko, eta etorkizunerako askoz egokiagoak dira langile bati lotutako CLA indibidualak baino.

Hori apur bat zaila izan daiteke, baina nire esperientzian, nagusiki, denbora-borroka da. Agian pazientzia apur bat beharko duzu interesdun guztiei kode irekiari ekarpena egitearen negozio-kasua eta balizko arriskuak azaltzeko. Normalean argudio honetan oinarritzen naiz:

* Gaur egun X kode irekiko sistema erabiltzen dugu, eta negozio-balioa ematen du gaitasunen eta kostu-eraginkortasunaren bidez, hau da, normalean doakoa da, «garagardoaren antzera».

* Hala ere, ezin du negozioaren erabilera-kasu berriren bat kudeatu aldaketarik gabe.

* Aldatzeko ahalegina txikia da mugaren inguruan lan egitearekin alderatuta.

* Ez dugu jabedun koderik erakutsi behar, eta ez dugu erakutsiko.

* Kodea pribatuan egokitzeak (fork egiteak) epe luzeko mantentze-zama dakar eta arriskua gehitzen du. Litekeena da etorkizunean X aldatzea gure egokitzapenak nabarmen berregin behar izateko moduan, eta horrek segurtasun-eguneraketak egitea eragoztea.

* Kodea publikoki egokitzeak arrisku hori murrizten du, eta (batez ere X industrian ezaguna bada) talentu berria erakartzeko ere balio dezake, enpresaren ikusgarritasuna handituz.

* Beraz, X-ri ekarpena egitea negozioaren interesean dago.

**Inoiz ez dut ikusi argudio honek huts egiten, motibazio nahikoa badago.** Baina ziur salbuespenak daudela. Gogoan izan beharreko gauza bat: ez zara lana benetan egiteko argudiatzen ari, ez denbora-konpromisoa edo inbertsioaren itzulera estimatzen ari; aukera izateko kasua egiten ari zara. Hala ere, egin ditzakezun ekarpen motaren adibide zehatzak emateko prest egon beharko zenuke.

## 1. urratsa: Ezagutu ingurunea

**Sarritan ikusten dut garatzaileek urrats hau saltatzen dutela eta zuzenean partxe bat bidaltzera doazela.** Horrek frustrazioa ekar diezaieke bai zuri bai mantentzaileei. Definitutako ekarpen-prozesu bat dagoen azkar begiratzeak eta mantentzaileen oinetakoetan jartzeak sarritan arazo horiek saihesten ditu.

**Zein da ekarpen-prozesua?** CLA bat sinatu behar al duzu lehenik? Biltegian pull request-ak ongi etorriak dira? Kanpotik egindako ekarpenen adibiderik aurki dezakezu? Nola erantzun zuten mantentzaileek ekarpen-eskaerari? Ikas dezakezu zerbait horretatik?

**Zein aktiboak dira mantentzaileak?** Egunero berrikusten dituzte partxeak, ala noizbehinka dirudi? Antzematen duzu eredurik kontsultei nola eta noiz erantzuten dieten? Mantentzaile partekatuen eredua da, ala jabe bakarra dago? Partekatua bada, nor dirudi azkenaldian aktiboena?

**Zenbat denbora beharko du errealki honek?** Zein da pull request bat irekitzen denetik bateratzen den arteko latentzia? Horretatik zenbat da partxearen egilearen zain eta zenbat mantentzaileen feedbackaren zain? Zenbat partxe egin beharko dituzula uste duzu, eta bata bestearen atzetik egin behar dira? Horrekin normalean gutxi gorabeherako estimazio bat lor dezakezu, baina nik ere badut heuristiko bat: espero bi astetik hilabete batera akats-zuzenketa bat sartzeko, eta hiru hilabetetik urtebetera funtzionalitate-lan handi baterako. Horren zati handi bat prozesua zaintzeari zenbat arreta ematen diozun araberakoa da.

## 2. urratsa: Lortu mantentzaileen babesa

**Aldaketa txikietarako, normalean urrats hau salta dezakezu.** Baina kode-basean aldaketa esanguratsuren bat egitea pentsatzen ari bazara, hemen denbora inbertitzeak prozesu osoa askoz errazagoa egingo du. Zure helburua gutxienez mantentzaile bat identifikatzea da, zure aldaketaren defendatzaile izateko.

**Joan mantentzaileak dauden lekura.** Slack kanal bat erabiltzen dute aldaketak koordinatzeko eta informazioa partekatzeko? Bi astean behineko interes bereziko taldearen (SIG) bilera? Posta-zerrenda bat? Argitu zein den haien komunikazio-metodo gustukoena, eta gero aurkeztu zeure burua. Eman nor zaren eta proiektuari ekarpena egiteko zergatik duzun interesa azaltzen duen aurrekari apur bat, eta zer arazo konpontzen saiatzen ari zaren.

**Jarraitu proposamen-prozesu formalari.** Proiektuak proposamen-sistema bat erabiltzen badu (adib. Kubernetes Enhancement Proposal [KEP]), ikasi nola aurkeztu proposamen bat. Mantentzaileekin hitz egin dezakezu proposamena egin aurretik, edo jakinarazi proposamena aurkeztu ondoren. Hala ere, uste dut «entrega beroa» garrantzitsua dela hemen: mantentzaileengana pertsonalki jotzea, eztabaidatzeko prest zaudela eta ekarpen esanguratsu bat egiteko prozesua serio hartzen duzula jakinarazteko.

**Adostu irismena eta gorde idatzizko arrastoa.** Mantentzaileekin izandako elkarrizketetan zure ekarpenaren irismena zein izango den eta, garrantzitsua dena, zer jo daitekeen irismenetik kanpo adosten baduzue, ziurtatu hori nonbait publikoki idazten duzula. Horrek testuingurua eman diezaieke gerora lana berrikus dezaketen beste mantentzaile batzuei. Oro har, informazio hori proposamen-dokumentu batean ere egon behar litzateke, prozesu hori badago, baina beste erregistro batzuk izatea ere baliagarria da.

## 3. urratsa: Egin lana

**Ez izan fork egiteko beldur.** Pertsona batzuk uzkurtu egiten dira «fork» hitzarekin. Nik, kode irekiko ekarpenetan ari naizenean, beti egiten diot proiektuari fork, partxeak bertan egiten ditut eta fork-a barnean erabiltzen dut denbora batez. Entregaren abiaduraren (partxea berehala aprobetxatzea) eta mantentze-zamaren (fork-a eguneraketen zehar eramatea) arteko truke bat egiten ari zara; nire lantokietan normalean lehena nagusitzen da, jatorrizko biltegiko aldaketak zenbatero ekartzea espero duzunaren arabera. Barnean fork egiteak aukera ematen dizu, halaber, zure aldaketak benetako ingurune batean gogor probatzeko partxeak gorago bidali aurretik. Sarritan akatsak aurkitzen ditut horrela, edo zerbaitek praktikan nola funtzionatzen duen buruzko ustekizun okerrak zuzen ditzaket.

**Egin lan atzetik aurrera nahi duzun emaitza zehatzetik.** Saiatu emaitza hori (eta agian beste batzuk) lortzen lagunduko duen mekanismo generiko bat aurkitzen. Adibidez, webpack-eko partxe zahar honetan, nahi nuena zen webpack-ek eraikitako fitxategien izenean Git commit SHA bat jartzeko modu bat. Kasu hori esplizituki kodetu beharrean, proposatu nuen modu bat pluginek fitxategi-izen eredu berrietarako leku-markatzaileak eskain ditzaten. Horrek nire beharrak plugin bereizi batean kudeatzeko aukera eman zidan, eta urteetan zehar beste batzuentzat ere baliagarria izan dela dirudi.

**Gehitu probak.** Kode batean akats bat aurkitu baduzu, ziur aski ez zen portaera horretarako proba on nahikorik. Gehitu zure partxerik gabe huts egiten duen eta zure partxearekin arrakastatsua den proba bat. Funtzionalitate berria gehitzen ari bazara, ziurtatu estaldura ona duzula. Azken finean, mantentzaileak izango dira zure kodeko akatsen arduradunak, eta zure lana zama hori ahalik eta gehien arintzea da. Batzuetan gertatzen da ez dagoela behar dituzun probak adierazteko proba-azpiegitura egokirik. Kasu horretan, jarri harremanetan mantentzaileekin nola jarraitu galdetzeko; sarritan ondo iritziko diote proba-estaldura txikiagoa izateari, kodearen alderdi hori probatzeko konponbide generiko bat bilatzen ari diren bitartean.

**Mantendu partxe bakoitza aldaketa atomiko bakar batera.** «Aldaketa» definizioa interpretazio irekikoa da. Kode irekiko proiektu batean lan handia egiten ari bazara eta kodearen arlo asko ukitzen dituen funtzionalitate handi bat inplementatzen ari bazara, ziurrenik inplementazioaren zati bakoitza kode-basearen azpimultzo bat helburu duen partxe bakar batean banatu beharko zenuke. Horrek ondoen funtzionatzen du zure lanaren testuinguru zabala ezaguna eta formalki jarraitua denean; proiektu guztiek ez dute azpiegitura hori. Nik nahiago dut partxeak mugatuta mantendu, berrikuslearentzat testuinguru-gainkarga minimizatzeko. Adibidez, funtzionalitate handi batean lanean ari nintzela, lehenik funtzionalitatea errazago inplementatzeko egin nezakeen birfaktorizazio (nahiko handi) bat identifikatu nuen. Aldaketa horretarako partxe bat bidali nuen, eta gero beste partxe bat funtzionalitatearen inplementazio minimorako.

**Zure aldaketa atomikoa oraindik handia bada, banatu commit iteratiboetan.** Azken adibide horretako partxean, hainbat commitetan banatu nuen, berrikusteko eta pentsamendu-prozesua ikusteko errazagoa izan zedin. Commit horiek pull request bereizietan banatu ahal izango nituen, baina iruditu zitzaidan (berrikusleentzako) karga kognitiboa murrizten zuela dena aipatu eta iteratu zitekeen pull request bakar batean egoteak. Beti banatu dezakezu geroago eskaera bereizietan, commitak horrela egituratuta badituzu.

**Mantendu birfaktorizazioa ahalik eta txikiena.** Tentazioa izan dezakezu zure kodearekin zehazki zerikusirik ez duten kodearen beste arlo batzuk «garbitzeko». Zaila izan daiteke, baina saiatu bulkada horiei ez amore ematen. Beharrezkoa ez den edozein birfaktorizaziok, batez ere kodearen irakurgarritasunari edo estiloari dagokionean, berrikusleak egin beharreko lana handitzen du eta zure partxearekin benetan lortu nahi duzunaren mezua nahasten du. Murriztu birfaktorizazioa zure aldaketa posible egiteko behar denera. Geroago, nahi baduzu, itzul zaitezke birfaktorizazioa egitera. Partxe-eskaerak aukera ona dira, halaber, mantentzaileei galdetzeko zer iritziko luketen etorkizunean halako birfaktorizazio bati buruz, aldez aurretik babes pixka bat lortzeko.

**Mantendu atzerako bateragarritasuna.** Kode irekiko proiektuak oso zabal erabiltzen dira, eta ezin dituzu ezagutu gaur egun erabiltzen den modu guztiak. Ziur aski noizbait erre zaitu bertsio nagusiaren igoerarik gabe lehenetsitako portaera edo bere API azalera aldatu duen liburutegi batek. Bertsio nagusiak urrats handiak dira kode irekiko kode-base batentzat, eta zure aldaketa bateragarritasuna hausten duen argitalpen bati lotzen badiozu, izugarri handituko du zure aldaketa eskuragarri egoteko latentzia. Hori dela eta, ziurtatu egiten duzun edozerk ez duela lehendik dagoen portaera hausten.

## 4. urratsa: Egin beste lana

**Idatzi dokumentazio ona.** Proiektuari gehitzen dizkiozun gaitasun berri guztietarako dokumentazioa idatzi behar zenuke. Batzuetan dokumentazio-atal erabat berri bat gehitu behar duzu! Ez dut uste dokumentazioaren onurak eta dokumentazioa oso falta denean zein frustragarria izan daitekeen argudiatu beharrik dagoenik. Zeregin hori bereziki zaila bazaizu, suposatzen dut gaur egun LLMak nahiko onak direla dokumentazioa idazten, eta tresna ona izan daitezkeela funtzionalitate batek nola funtzionatzen duen formatu errazago batean laburtzeko. Nik oraindik ez dut probatu eta dokumentazio guztia eskuz idazten dut.

**Adibideak ere dokumentazioa dira.** Normalean, kode irekiko dokumentazio teknikoa «erreferentzia tekniko» motakoa da. Hala ere, hori dokumentazio mota bat besterik ez da. Adibideek «nola egin» kutsu handiagoa dute, eta batzuetan erakustea esatea baino hobea da benetan. Kodean beste funtzionalitate bat gehitzen ari bazara, eman behar dituzu hura erabiltzeko adibide batzuk.

## 5. urratsa: Helmuga-lerroa

**Jarri harremanetan mantentzaileekin proaktiboki.** Erabili 2. urratsean ezarri zenituen kanalak eta harremanak, aldaketa handiagoa bada. Mantentzaileek agian zure aldaketa formalki eztabaidatu nahi dute beren prozesuen barruan, eta zure partxea berrikusteko prest dagoela abisatzeak lagun diezaieke lehentasuna nola eman erabakitzen. Aldaketa txikiagoetarako, normalean ez dut hori egiten, iruditzen baitzait apur bat gogaikarria dela mantentzaileei jakinaraztea funtsean partxe-eskaeraren bidez dagoeneko jakinarazi zaien zerbaiten berri.

**Galdetu noizean behin adeitsuki ikusgarritasuna handitzeko.** Partxe-eskaera bati inork begiratzen ez badio, normalean aste bat edo bi itxaroten dut eta gero atsegintasunez mantentzaileren bati abisua bidaltzen diot, mesedez partxeari begiratzeko edo beste zerbait egin behar badut esateko eskatuz. Lehenengoan funtzionatzen ez badu, berriro egingo dut beste aste batean edo. Hilabete inguru igarotzen bada, sormen handiagoa erabiltzen hasten naiz eta beste kanal sozial publiko egoki batean harrapa ditzakedan ikusten dut. Izan beti adeitsua, eta inoiz ez setatia; proiektuari laguntzen ari zarela uste baduzu ere, mantentzaileen denbora eta arreta ere hartzen ari zara.

**Mantentzaileen arreta lortu bezain laster, ekin berehala.** Bereziki eskaera handiagoetan, zure kodearen lehen berrikuspena jasotzen baduzu, saiatu feedbackari egun bateko epean erantzuten. Horrek partxeari buruzko elkarrizketa nahiko fresko mantentzen du denentzat. Mantentzaileak denbora eman du zure lanaren testuingurua eraikitzen zure kodea berrikusiz, eta nire esperientzian estimatzen dute iruzkinei azkar erantzutea. Zaila izan daiteke hori orekatzea zure lan-konpromisoen arabera. Nik itxaropenak ezartzen saiatzen naiz: partxe bat azken faseetan dagoenean, lan-denbora pixka bat gorde behar dut tarte gisa.

## 6. urratsa: Lotu muturrak

**Honaino iritsi bazara, zure partxea onartu egin da!** Beti da sentsazio bikaina (lasaitasunarena?) bateratze hori arrakastaz amaitzen ikustea. Hori ez da beti gertatzen: urteak daramatzaten pull request batzuk ditut, «+1» iruzkin tristeen tantaka biltzen. Ekarle pragmatiko batentzat hori ez da arazo handia, normalean kodeak eboluzio-erritmo txikia duela adierazten baitu eta, beraz, zure fork-a mantentzea ez da lan gehiegi.

**Eskerrak eman zure kodea berrikusi duten mantentzaileei.** Mantentzaile izatea askotan eskerrik gabeko lana da, eta uste dut eskerrak zintzoki emateak asko balio duela. Askotan asko ikasten dut kode irekiko mantentzaileekin egindako kode-berrikuspenetatik, eta opari gisa ikusten dut. Utz diezaiekezu eskerrak partxearen elkarrizketan, edo jarri zuzenean harremanetan, aurreko komunikazioaren arabera egokiagoa dirudienaren arabera.

**Murriztu zure bus-faktorea.** Lanean hasi al zara elkarrekin lotutako funtzionalitate-sorta luzeago batean? Hala bada, ziurtatu nonbait argi dokumentatzen duzula zein diren lanaren hurrengo urratsak. Gauza asko gerta daitezke. Beste lan-konpromiso batzuetan sartu zaitezke, zure arreta osoa hartuko dutenak, kaleratu zaitzakete, edo zure enpresak partxeatu zenuen softwarea erabiltzeari utz diezaioke erabat. Hala ere, norbaitek geroago zuk hasitakoa amaitu nahi izan dezake. Zure parte-hartzerik gabe egiteko modukoa izan behar du.

**Ekarri zure partxeak barrura.** Kodearen fork pribatu batean lan egin baduzu, lan egin zure aldaketak zure fork-era itzultzeko. Agian posible egin duzu zure fork-a erabiltzeari erabat uztea!
