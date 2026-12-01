# Il-liġijiet mhux miktuba tal-inġinerija fi Stedi

Dan id-dokument jiġbor il-pedamenti tal-kultura tal-inġinerija ta’ Stedi. Bħala
riżultat tal-qafas, l-iżvilupp tal-prodott kultant jista’ jieqaf għal kollox.
Ix-xogħol innifsu jista’ jkun tedjanti u frustranti. Il-progress jista’ jieħu
bosta drabi aktar mill-ħin li kien jieħu bi metodi oħra.

Dan l-impatt huwa fi żmien qasir, immaterjali, u fl-aħħar mill-aħħar irrilevanti.
Il-qafas jaqbel mal-ambizzjonijiet tagħna fit-tul; xejn ma huwa aktar importanti
milli nżommu livell għoli f’dawn id-dimensjonijiet.

Din hija d-differenza bejn prinċipji u preferenzi: il-prinċipji huma dak li tagħmel
irrispettivament mill-ispiża – kull ħaġa oħra hija sempliċement preferenza.

### Prinċipji ewlenin

* Naqqsu t-tbatija operazzjonali fit-tul.

* Neħħu l-ispreco.

### Prattiki

Il-prattiki li ġejjin jirrappreżentaw l-aktar aspettattiva minima mit-timijiet
kollha:

* Is-sigurtà hija l-ewwel prijorità assoluta.

  * M’hemm xejn aktar importanti milli nissigurraw is-sistemi tagħna.

* Agħtu prijorità lill-on-call.

  * Implimentaw twissijiet u allarmi bir-reqqa u prammatiċi.

  * L-linja bażi għat-twissijiet u l-allarmi hija mistennija li tkun żero.

  * Agħtu prijorità lix-xogħol li jtaffi l-kawżi tal-paġni qabel kull ħaġa oħra
    ħlief is-sigurtà.

* Iddefinixxu l-infrastruttura kollha bħala kodiċi.

  * Iddefinixxu l-infrastruttura kollha tal-produzzjoni bħala kodiċi, mill-pipelines
    tal-bini u tat-tqegħid sad-dashboards operazzjonali.

  * Awtomatizzaw l-aġġornamenti tad-dipendenzi u t-tqegħid fil-produzzjoni.

  * Żommu d-dipendenzi kollha aġġornati fir-repożitorji kollha mhux arkivjati.

  * Id-dipendenzi jistgħu jiġu aġġornati individwalment jew f’lottijiet, fil-ħin
    reali jew bi ftit dewmien (għas-sigurtà jew għall-konvenjenza), imma l-proċess
    irid ikun awtomatizzat.

* Investigaw il-metriċi tas-servizz, il-ħinijiet tal-bini, u l-ispejjeż tal-infrastruttura.

  * Irrevedu l-metriċi tas-servizz, il-ħinijiet tal-bini, u l-ispejjeż tal-infrastruttura
    (kemm għal kull talba kif ukoll in-nefqa totali).

  * L-għan mhuwiex li dawn il-metriċi jitnaqqsu strettament permezz ta’ investiment
    bla limitu li jagħti redditu dejjem iżgħar, iżda li jinkixfu difetti fil-konfigurazzjoni
    jew fl-implimentazzjoni li qed jikkaġunaw spreco bla bżonn.

* Ġibu l-uġigħ ’il quddiem.

  * Meta l-futur ta’ servizz ikun assigurat (jiġifieri, meta jilħaq jew dalwaqt
    jilħaq il-GA), ġibu ’l quddiem il-problemi tekniċi li jiggravaw maż-żmien (eż.,
    bidliet mhux kompatibbli ma’ dak ta’ qabel; nuqqasijiet arkitettoniċi kbar).

### Prattiki għall-prattiki

‘L-aħjar sforz’ mhuwiex effettiv – li kien biżżejjed ‘l-aħjar sforz’, kollox kien
ikun a posto diġà!

Minflok, implimentaw mekkaniżmi għal titjib kontinwu – ġeneralment: kontrolli
preventivi u/jew kontrolli ta’ detezzjoni kull fejn ikun possibbli, b’proċess ta’
analiżi tal-kawża għeruq għal kull eċċezzjoni.

## Għażla tal-komponenti

Fil-ġlieda kontra l-entropija, nużaw il-qafas ta’ prijoritizzazzjoni li ġej għat-tipi
ta’ komponenti:

* Primittivi ġestiti, ‘serverless’.

  * Użaw primittivi ġestiti u serverless (definiti bħala ‘prezzijiet ibbażati fuq
    l-użu b’ftit jew xejn ippjanar tal-kapaċità’) kull fejn ikun possibbli, anki
    bi spiża tal-funzjonalità.

  * Fost dawk l-għażliet ta’ servizzi ġestiti, użaw il-primittiv tal-ogħla ordni
    li jaqbel ma’ każ ta’ użu partikolari.

* Libreriji open source u standards miftuħa.

  * Fejn ma jinstabx servizz ġestit xieraq, użaw libreriji open source u adottaw
    standards miftuħa kull fejn ikun possibbli.

* Il-kodiċi u l-formati tagħna stess.

  * Meta l-għażliet l-oħra kollha jkunu ntemmu, ibnuh aħna stess.

### Qafas ta’ għażla għas-sorsi tal-komponenti

* Ottimizzaw għal sett koeżiv ta’ komponenti minflok ma tagħżlu l-aħjar f’kull
  kategorija, anki meta jeżistu alternattivi aktar attraenti jew popolari.

* Meta tagħżlu sett ta’ komponenti, investu f’ekosistemi li dejjem jikbru bħal
  ċirku ta’ interess komposto, mibnija minn organizzazzjonijiet b’veloċità għolja
  li huma allinjati filosofikament ma’ Stedi. L-ekosistemi preżenti jinkludu AWS
  (infrastruttura) u GitHub (kontroll tas-sors, bini, u tqegħid).

* Introduċu ekosistemi ġodda f’konfini ċar (eż., GitHub għall-kontroll tas-sors,
  il-bini, u t-tqegħid tal-kodiċi; AWS biex jitħaddem il-kodiċi), u mhux f’nofs
  sistema. Pereżempju, ma nużawx database ospitata fi PlanetScale f’backend li
  jkun kollu AWS.

## Rifattorizzazzjonijiet

Spiss nidentifikaw modi aktar xierqa kif nibnu xi ħaġa (jiġifieri, aktar xierqa
skont il-qafas elenkat hawn fuq) wara li nkunu bdejna, jew wara li nkunu spiċċajna.
Pereżempju, nistgħu nibdew billi niktbu l-kodiċi tagħna stess, u wara nindunaw li
dak li kitbna huwa simili għal xi librerija open source.

Meta r-rifattorizzazzjoni:

* se ssir aktar faċli maż-żmien, nistennew sakemm issir aktar faċli.

* se ssir aktar diffiċli maż-żmien, nagħmluha mingħajr dewmien.

Ġeneralment, il-qafas meta nikkunsidraw rifattorizzazzjoni huwa li nistaqsu: kieku
konna qed nibdew mill-ġdid illum bil-għarfien kollu li għandna issa, nibnuh bil-mod
il-ġdid li qed nikkunsidraw? Jekk iva, se jsir aktar faċli jew aktar diffiċli maż-żmien?
Jekk tibnih bil-mod il-ġdid u se jsir aktar diffiċli maż-żmien, agħmlu issa.

Dan qal, migrazzjonijiet laterali fuq skala kbira (lifting-and-shifting li jirriżulta
f’esperjenza tal-klijent funzjonalment ekwivalenti) huma għaljin ħafna. Nippruvaw
nevitawhom meta jkun possibbli.


## Komunikazzjoni


### Diskussjoni tal-kompromessi

Bħall-approċċi kollha tal-bini tas-softwer, l-approċċ ta’ Stedi jġib miegħu bosta
kompromessi – inklużi, imma żgur mhux limitati għal:

* Is-servizzi ġestiti, il-libreriji open source, u l-istandards miftuħa spiss ikollhom
  kurvi ta’ tagħlim wieqfa u dokumentazzjoni fqira; spiss ikunu inflessibbli u nieqsa
  mill-funzjonalità.

* Is-servizzi ġestiti huma aktar diffiċli biex jiġu ttestjati, aktar bil-mod biex
  tiġi itterata magħhom, u aktar diffiċli biex jiġu djanjostikati; huma għaljin u
  għandhom pjanijiet direzzjonali imprevedibbli.

* Li żżomm l-infrastruttura bħala kodiċi huwa tedjanti u bl-uġigħ.

* L-aġġornamenti awtomatizzati tad-dipendenzi huma distraenti u suġġetti għall-iżbalji.

Dawn l-istess kompromessi se jirrepetu ruħhom darba wara l-oħra; li nsemmuhom f’kull
żjara hija distrazzjoni u tbaxxi l-moral. Minflok, iffukaw id-diskussjonijiet fuq it-tnaqqis
tal-effett. Pereżempju:

* “Peress li dan is-servizz ġestit se jkun diffiċli biex jiġi ttestjat bħala unità,
  ejja nfasslu pjan kif nistgħu nibagħtu bil-kunfidenza.”

* “Peress li l-ċiklu ta’ feedback tat-tqegħid fil-cloud huwa aktar bil-mod mill-iżvilupp
  lokali, għandna ninvestu f’għodod biex nghaġġluh.”

* “Id-dokumentazzjoni f’din il-librerija AWS hija skarsa u skaduta, allura ejja niżguraw
  li nikkontribwixxu lura kmieni u spiss qabel ma nitilfu l-kuntest.”

* “Dan is-servizz AWS ma jappoġġjax din il-funzjoni li se nkunu neħtieġu aktar ’il quddiem,
  allura ejja nippjanaw laqgħa mal-PM ta’ AWS biex naraw jekk hijiex fil-pjan direzzjonali
  tagħhom qabel ma nibnuha aħna stess.”

### Diskussjoni tal-ostakli

It-teknoloġija tevolvi malajr. Il-funzjonijiet u l-funzjonalità kollha li nużaw illum
ma kinux jeżistu f’xi mument; funzjonijiet u funzjonalità li ma jeżistux illum jistgħu
jeżistu għada. L-aktar importanti, funzjonijiet u funzjonalità li taħseb li ma jeżistux
illum jistgħu diġà jeżistu.

Meta tolqtu ostaklu jew triq mingħajr ħarġa apparenti – pereżempju, meta jidher li
ċertu servizz ġestit jew librerija ma tistax tagħmel xi ħaġa – iddistingwu bejn meta
tkunu ddeterminajtu b’mod definittiv li xi ħaġa mhix appoġġjata, u meta tkunu eżawrejtu
l-ideat li ħsibtu fihom imma ma ppruvajtux b’mod definittiv li mhuwiex possibbli.

Fi kliem ieħor: ‘Nuqqas ta’ evidenza’ mhuwiex ‘evidenza ta’ nuqqas.’ Determinazzjonijiet
foloz ta’ impossibilitajiet huma għaljin ħafna għalina, partikolarment għax id-determinazzjoni
falza f’qasam wieħed ta’ Stedi tinfirex fi Stedi kollha.

Xi ħaġa hija definittiva meta tista’ tipprovdi link għal dokumentazzjoni tas-sors li
tikkonferma li mhix possibbli.

* Aċċettabbli: “Lambda ma tistax taħdem għal aktar minn 15-il minuta – ara d-dokumentazzjoni:
  Function timeout – 900 second (15-il minuta).”

* Mhux aċċettabbli: “X-ray ma jappoġġjax traċċi bejn kontijiet [bla ċitazzjoni].”

Meta tkun ippruvajt għadd ta’ affarijiet imma ma rnexxilekx taħdem, dan mhuwiex definittiv.

* Aċċettabbli: “Ma rnexxilix insakkar din ir-riżorsa AWS permezz ta’ rwol b’ambitu
  tat-tenant. Hawn x’ippruvajt…”

* Mhux aċċettabbli: “L-aċċess IAM b’ambitu tat-tenant mhux se jaħdem għal dan.”

Jekk ippruvajt għadd ta’ affarijiet u ma rnexxilekx tagħmel xi ħaġa taħdem, ippostja
x’imkien: “Ma rnexxilix nagħmel dan jaħdem, u qed nispiċċa mill-ideat/ħin. Hawn
x’ippruvajt…” L-aktar mod mgħaġġel biex titlef il-kredibilità huwa li b’mod falz u
awtoritarju tiddikjara li xi ħaġa mhix possibbli mingħajr ma jkollok ix-xogħol li jsostni
dan.

Min-naħa l-oħra, jekk tara xi ħaġa ddikjarata bħala impossibbli mingħajr id-dokumentazzjoni
ta’ sostenn, itlob id-dokumentazzjoni. Jekk tara dan iseħħ u ma titlobx ix-xogħol li jsostnih,
int tkun baxxejt il-livell tagħna ta’ rigorożità teknika.

### Komunikazzjoni bil-miktub

L-istandard tagħna ta’ “Ikteb l-affarijiet importanti” ma jfissirx “irreġistra azzjonijiet
li diġà ttieħdu.”

L-aktar funzjoni importanti tal-kitba hija bħala għodda għall-ħsieb. Minn hekk isegwi
li l-kitba għandha kważi dejjem tippreċedi l-azzjoni, partikolarment fl-iżvilupp tas-softwer.

Paul Graham spjega dan sew f’esej li minnu ġbart silta hawn taħt:

“Il-kitba dwar xi ħaġa, anki xi ħaġa li taf tajjeb, normalment turik li ma kontx taf
tajjeb daqs kemm ħsibt. Li tpoġġi l-ideat fi kliem huwa test sever.

Ladarba tippubblika xi ħaġa, il-konvenzjoni hija li dak li kitbet kien dak li ħsibt
qabel ma kitbet. Dawn kienu l-ideat tiegħek, u issa esprimejthom. Imma taf li dan
mhuwiex minnu.

Mhuwiex biss il-bżonn li timpenja l-ideat tiegħek għal kliem speċifiku li jagħmel il-kitba
tant eżiġenti. It-test reali huwa li taqra dak li kitbet. Trid tifrex li int qarrej newtrali
li ma jaf xejn minn dak li hemm f’rasek, ħlief dak li nkiteb.

Jistgħu jeżistu nies li l-ħsibijiet tagħhom huma ffurmati tant perfettament li sempliċement
jgħaddu direttament fi kliem. Imma jien qatt ma għarfejt lil ħadd li seta’ jagħmel dan,
u kieku ltqajt ma’ xi ħadd li qal li jista’, kien jidher bħala evidenza tal-limitazzjonijiet
tiegħu aktar milli tal-kapaċità tiegħu. Tabilħaqq, dan huwa tropu fil-films: ir-raġel li
jgħid li għandu pjan biex jagħmel xi ħaġa diffiċli, u li meta jiġi mistoqsi aktar, jolqot
rasu u jgħid “Kollox hawn fuq.” Kulħadd li qed jaraha l-film jaf x’tfisser. Fl-aħjar każ
il-pjan huwa vag u mhux komplut. Probabbilment hemm xi difett mhux skopert li jinvalidah
għal kollox.

F’oqsma ddefiniti b’mod preċiż huwa possibbli li tifforma ideat kompluti f’rasek. In-nies
jistgħu jilagħbu ċess f’rashom, per eżempju. U l-matematiċi jistgħu jagħmlu xi ammont ta’
matematika f’rashom, għalkemm ma jidhirx li jħossuhom ċerti minn prova ta’ tul ċertu sakemm
ma jiktbuhiex. Imma dan jidher possibbli biss b’ideat li tista’ tesprimi f’lingwa formali.

Ir-raġuni għaliex qattajt tant ħin nistabbilixxi dan il-punt pjuttost ovvju hija li jwassal
għal ieħor li ħafna nies isibu xokkanti. Jekk il-kitba tal-ideat tiegħek dejjem tagħmilhom
aktar preċiżi u aktar kompluti, allura ħadd li ma kiteb dwar suġġett ma għandux ideat
ffurmati bis-sħiħ dwaru. U xi ħadd li qatt ma jikteb m’għandux ideat ffurmati bis-sħiħ
dwar xejn mhux trivjali.

Jidhirlhom li għandhom, speċjalment jekk mhumiex mdorrijin janalizzaw kritikament
il-ħsieb tagħhom stess. L-ideat jistgħu jħossuhom kompluti. Huwa biss meta tipprova
tpoġġihom fi kliem li tiskopri li mhumiex. Allura jekk qatt ma tissottometti l-ideat
tiegħek għal dak it-test, mhux biss qatt ma jkollok ideat ffurmati bis-sħiħ, imma wkoll
qatt ma tindunax.

Li tpoġġi l-ideat fi kliem żgur mhuwiex garanzija li jkunu sewwa. ’il bogħod minnha.
Imma għalkemm mhuwiex kundizzjoni suffiċjenti, huwa kundizzjoni meħtieġa.”

Il-kitba ta’ dokument mhix ġest superfiċjali, u li titlob lil xi ħadd dokument dwar xi
ħaġa mhix piena jew mekkaniżmu ta’ kontroll. Il-kitba ta’ dokument hija mod kif:

* jinkixfu r-rekwiżiti u s-suppożizzjonijiet, u

* titwassal ċarezza tar-raġunament li joħroġ minn dawk ir-rekwiżiti u s-suppożizzjonijiet.

Mingħajr dan il-pass, is-softwer tagħna għandu ftit tama li jwassal ir-riżultati li rridu
fit-tul.

Innota li dokument mhux neċessarjament irid ikun prosa – f’xi każijiet, il-format it-tajjeb
għal dokument jista’ jkun speċifikazzjoni proposta ta’ API b’listi ta’ punti ta’ limitazzjonijiet,
prinċipji, jew rekwiżiti. L-għan ta’ dokument huwa li jikkonkretizza l-ħsieb tiegħek u li
jaqsmu ma’ oħrajn.

Bħala ħsieb finali, mhux kulħadd hawn irid jikteb dokumenti. Xi nies sempliċement iridu
jesegwixxu, u hemm biżżejjed spazju għal dan ukoll – imma jekk trid biss tesegwixxi,
tkun qed tesegwixxi fuq il-pjan, l-arkitettura, jew l-implimentazzjoni deskritta fid-dokument
ta’ xi ħadd ieħor. Id-dominju tagħna huwa kumpless wisq, u l-ambizzjonijiet tagħna huma
kbar wisq biex nibnu softwer b’mod każwali.
