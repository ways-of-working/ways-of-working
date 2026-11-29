# Deddfau anysgrifenedig peirianneg yn Stedi

Mae'r ddogfen hon yn cofnodi conglfeini diwylliant peirianneg Stedi. O
ganlyniad i ddilyn y fframwaith, efallai y bydd datblygu cynnyrch weithiau'n dod i
stop sydyn. Gall y gwaith ei hun fod yn ddiflas ac yn rhwystredig. Gall cynnydd
gymryd sawl gwaith yr amser y byddai'n ei gymryd gan ddefnyddio dulliau eraill.

Mae'r effaith hon yn dymor byr, yn ddibwys, ac yn amherthnasol yn y pen draw. Mae'r fframwaith
yn cyd-fynd â'n huchelgeisiau hirdymor; does dim byd yn bwysicach na chadw
safon uchel ar draws y dimensiynau hyn.

Dyna'r gwahaniaeth rhwng egwyddorion a dewisiadau: egwyddorion yw'r hyn
rydych yn ei wneud beth bynnag fo'r gost – dim ond dewis yw popeth arall.

### Daliadau allweddol

* Lleihewch lafur gweithredol hirdymor.

* Dilëwch wastraff.

### Arferion

Mae'r arferion canlynol yn cynrychioli'r disgwyliad lleiaf posibl gan bob tîm:

* Diogelwch yw swydd sero.

  * Does dim byd yn bwysicach na diogelu ein systemau.

* Blaenoriaethwch fod ar alwad.

  * Gweithredwch rybuddion a larymau trylwyr a phragmatig.

  * Disgwylir i'r llinell sylfaen ar gyfer rhybuddion a larymau fod yn sero.

  * Blaenoriaethwch waith i liniaru achosion galwadau uwchlaw popeth arall ac eithrio
    diogelwch.

* Diffiniwch yr holl seilwaith fel cod.

  * Diffiniwch yr holl seilwaith cynhyrchu fel cod, o bibellau adeiladu a lleoli
    i ddangosfyrddau gweithredol.

  * Awtomeiddiwch ddiweddariadau dibyniaethau a lleoliadau i gynhyrchu.

  * Cadwch bob dibyniaeth yn gyfredol ar draws pob ystorfa nad yw wedi'i harchifo.

  * Gellir diweddaru dibyniaethau'n unigol neu mewn sypiau, mewn amser real neu
    ar ôl rhywfaint o oedi (er diogelwch neu hwylustod), ond rhaid i'r broses fod
    wedi'i hawtomeiddio.

* Ymchwiliwch i fetrigau gwasanaeth, amseroedd adeiladu, a chostau seilwaith.

  * Adolygwch fetrigau gwasanaeth, amseroedd adeiladu, a chostau seilwaith (fesul
    cais a chyfanswm gwariant).

  * Nid y nod yw lleihau'r metrigau hyn yn llym drwy fuddsoddiad diderfyn
    sydd ag adenillion lleihaol, ond yn hytrach dangos diffygion mewn ffurfweddiad
    neu weithrediad sy'n achosi gwastraff diangen.

* Tynnwch y boen ymlaen.

  * Pan fydd dyfodol gwasanaeth yn sicr (hynny yw, pan fydd yn cyrraedd neu ar fin
    cyrraedd GA), tynnwch ymlaen broblemau technegol sy'n mynd yn anoddach dros amser (e.e.,
    newidiadau anghydnaws yn ôl; diffygion pensaernïol mawr).

### Arferion ar gyfer arferion

Mae ‘ymdrech orau’ yn aneffeithiol – pe bai ‘ymdrech orau’ yn ddigon, byddai popeth
eisoes yn ei le!

Yn hytrach, gweithredwch fecanweithiau ar gyfer gwelliant parhaus – yn gyffredinol:
rheolaethau ataliol a/neu reolaethau canfod lle bynnag y bo modd, gyda phroses dadansoddi
achos sylfaenol ar gyfer unrhyw eithriadau.

## Dewis cydrannau

Yn y frwydr yn erbyn entropi, rydym yn defnyddio'r fframwaith blaenoriaethu canlynol ar gyfer
mathau o gydrannau:

* Cyntefigion ‘di-weinydd’ (serverless) a reolir.

  * Defnyddiwch gyntefigion di-weinydd a reolir (wedi'u diffinio fel ‘prisio ar sail defnydd gydag ychydig neu ddim
    cynllunio capasiti yn ofynnol’) lle bynnag y bo modd, hyd yn oed ar draul
    ymarferoldeb.

  * O fewn yr opsiynau gwasanaeth a reolir hynny, defnyddiwch y cyntefig lefel uchaf sy'n
    addas ar gyfer achos defnydd penodol.

* Llyfrgelloedd cod agored a safonau agored.

  * Lle na ellir dod o hyd i wasanaeth a reolir addas, defnyddiwch lyfrgelloedd cod agored
    a mabwysiadwch safonau agored lle bynnag y bo modd.

* Ein cod a'n fformatau ein hunain.

  * Pan fydd pob opsiwn arall wedi'i ddihysbyddu, adeiladwch ef ein hunain.

### Fframwaith dewis ar gyfer ffynonellau cydrannau

* Optimeiddiwch ar gyfer set gydlynol o gydrannau yn hytrach na dewis yr opsiynau gorau
  yn eu dosbarth, hyd yn oed pan fo dewisiadau amgen mwy deniadol neu boblogaidd yn bodoli.

* Wrth ddewis set o gydrannau, buddsoddwch mewn ecosystemau sy'n cyfansymio'n barhaus
  a adeiladwyd gan sefydliadau cyflym sy'n cyd-fynd yn athronyddol
  â Stedi. Mae'r ecosystemau presennol yn cynnwys AWS (seilwaith) a GitHub
  (rheoli ffynhonnell, adeiladu, a lleoli).

* Cyflwynwch ecosystemau newydd ar ffin glir (e.e., GitHub ar gyfer rheoli ffynhonnell,
  adeiladu, a lleoli cod; AWS ar gyfer rhedeg y cod), yn hytrach nag yng
  nghanol system. Er enghraifft, ni fyddem yn defnyddio cronfa ddata a letyir yn
  PlanetScale mewn backend sydd fel arall yn gyfan gwbl ar AWS.

## Ailffactorio

Rydym yn aml yn nodi ffyrdd mwy addas o adeiladu rhywbeth (hynny yw, yn fwy
addas yn ôl y fframwaith a restrir uchod) ar ôl i ni ddechrau, neu ar ôl
i ni orffen. Er enghraifft, efallai y byddwn yn dechrau drwy ysgrifennu ein cod ein hunain, dim ond i
sylweddoli'n ddiweddarach fod yr hyn rydym wedi'i ysgrifennu yn debyg i ryw lyfrgell cod agored.

Pan fydd yr ailffactorio:

* yn mynd yn haws dros amser, byddwn yn aros nes iddo fynd yn haws.

* yn mynd yn anoddach dros amser, byddwn yn ei wneud heb oedi.

Yn gyffredinol, y fframwaith wrth ystyried ailffactorio yw gofyn: pe baem yn
dechrau eto heddiw gan wybod popeth rydym yn ei wybod nawr, a fyddem yn ei adeiladu yn y ffordd
newydd hon rydym yn ei hystyried? Os felly, a fydd yn mynd yn haws neu'n anoddach dros amser? Os
byddech yn ei adeiladu yn y ffordd newydd ac y bydd yn mynd yn anoddach dros amser, gwnewch hynny nawr.

Wedi dweud hynny, mae mudo ochrol ar raddfa fawr (codi-a-symud sy'n arwain at
brofiad cwsmer sy'n cyfateb yn swyddogaethol) yn hynod o gostus. Rydym yn ceisio
osgoi'r rhain pan fo modd.


## Cyfathrebu


### Trafod cyfaddawdau

Fel pob dull o adeiladu meddalwedd, mae dull Stedi yn dod â llawer o
gyfaddawdau – gan gynnwys, ond yn sicr heb fod yn gyfyngedig i:

* Yn aml mae gan wasanaethau a reolir, llyfrgelloedd cod agored, a safonau agored gromliniau
  dysgu serth a dogfennaeth wael; maent yn aml yn anhyblyg ac yn brin o
  ymarferoldeb.

* Mae gwasanaethau a reolir yn anoddach eu profi, yn arafach i'w hailadrodd yn eu herbyn, ac yn anoddach
  eu diagnosio; maent yn ddrud ac mae ganddynt fapiau ffordd anrhagweladwy.

* Mae cynnal seilwaith fel cod yn ddiflas ac yn boenus.

* Mae diweddariadau dibyniaethau awtomataidd yn tynnu sylw ac yn dueddol o wallau.

Bydd yr un cyfaddawdau hyn yn ymddangos dro ar ôl tro; mae eu rhestru ar bob
cyffordd yn tynnu sylw ac yn ddigalon. Yn hytrach, canolbwyntiwch drafodaethau ar
liniaru. Er enghraifft:

* “O ystyried y bydd y gwasanaeth a reolir hwn yn anodd ei brofi fesul uned. Gadewch i ni lunio
  cynllun ar gyfer sut y gallwn gyflwyno'n hyderus.”

* “Gan fod y ddolen adborth ar gyfer lleoli yn y cwmwl yn arafach na datblygu lleol, dylem
  fuddsoddi mewn offer i gyflymu hyn.”

* “Mae'r ddogfennaeth yn y llyfrgell AWS hon yn brin ac yn hen, felly gadewch i ni wneud
  yn siŵr ein bod yn cyfrannu'n ôl yn gynnar ac yn aml cyn i ni golli'r cyd-destun.”

* “Nid yw'r gwasanaeth AWS hwn yn cefnogi'r nodwedd hon y byddwn ei heisiau yn nes ymlaen, felly
  gadewch i ni drefnu cyfarfod gyda PM AWS i weld a yw ar eu map ffordd
  cyn ei hadeiladu ein hunain.”

### Trafod rhwystrau

Mae technoleg yn esblygu'n gyflym. Nid oedd yr holl nodweddion a'r ymarferoldeb rydym yn eu defnyddio heddiw
yn bodoli ar un adeg; gallai nodweddion ac ymarferoldeb nad ydynt yn bodoli heddiw
fodoli yfory. Yn bwysicaf oll, efallai fod nodweddion ac ymarferoldeb rydych yn meddwl nad ydynt
yn bodoli heddiw eisoes yn bodoli.

Wrth daro rhwystr neu ben draw ymddangosiadol – er enghraifft, pan ymddengys
nad yw gwasanaeth a reolir neu lyfrgell benodol yn gallu gwneud rhywbeth – gwahaniaethwch
rhwng pryd rydych wedi penderfynu'n bendant nad yw rhywbeth yn cael ei
gefnogi, a phryd rydych wedi dihysbyddu'r syniadau rydych wedi meddwl amdanynt ond heb
brofi'n bendant nad yw'n bosibl.

Mewn geiriau eraill: nid yw ‘absenoldeb tystiolaeth’ yn ‘dystiolaeth o absenoldeb.’ Mae
penderfyniadau ffug bod rhywbeth yn amhosibl yn hynod o gostus i ni, yn enwedig
oherwydd bod y penderfyniad ffug mewn un cornel o Stedi yn lledaenu i Stedi gyfan.

Mae rhywbeth yn bendant pan allwch ddarparu dolen i ddogfennaeth ffynhonnell
sy'n cadarnhau nad yw'n bosibl.

* Derbyniol: “Ni all Lambda redeg am fwy na 15 munud – gweler y ddogfennaeth:
  Function timeout – 900 eiliad (15 munud).”

* Annerbyniol: “Nid yw X-ray yn cefnogi olrhain ar draws cyfrifon [dim cyfeiriad].”

Pan fyddwch wedi rhoi cynnig ar nifer o bethau ond heb allu gwneud iddo weithio,
nid yw hynny'n bendant.

* Derbyniol: “Dydw i ddim wedi gallu cloi'r adnodd AWS hwn drwy rôl
  wedi'i chwmpasu i denant. Dyma beth rydw i wedi rhoi cynnig arno…”

* Annerbyniol: “Fydd mynediad IAM wedi'i gwmpasu i denant ddim yn gweithio ar gyfer hyn.”

Os ydych wedi rhoi cynnig ar nifer o bethau a heb allu gwneud i rywbeth
weithio, postiwch yn rhywle: “Dydw i ddim wedi gallu gwneud i hyn weithio, ac rydw i'n
rhedeg allan o syniadau/amser. Dyma beth rydw i wedi rhoi cynnig arno…” Y ffordd gyflymaf o golli hygrededd
yma yw cyhoeddi'n ffug ac yn awdurdodol nad yw rhywbeth yn bosibl
heb fod wedi gwneud y gwaith i'w gefnogi.

Ar y llaw arall, os gwelwch rywbeth yn cael ei gyhoeddi'n amhosibl heb y
ddogfennaeth ategol, gofynnwch am y ddogfennaeth. Os gwelwch hyn yn digwydd
a methu â gofyn am y gwaith i'w gefnogi, rydych wedi gostwng ein safon ar gyfer
trylwyredd technegol.

###     Cyfathrebu ysgrifenedig

Nid yw ein safon o “Ysgrifennwch bethau pwysig” yn golygu “cofnodi camau
a gymerwyd eisoes.”

Swyddogaeth bwysicaf ysgrifennu yw fel offeryn ar gyfer meddwl. Mae'n dilyn
y dylai ysgrifennu bron bob amser ddod cyn gweithredu, yn enwedig wrth ddatblygu
meddalwedd.

Esboniodd Paul Graham hyn yn braf mewn ysgrif yr wyf wedi tynnu darnau ohoni
isod:

“Mae ysgrifennu am rywbeth, hyd yn oed rhywbeth rydych yn ei wybod yn dda, fel arfer yn dangos i chi
nad oeddech yn ei wybod cystal ag yr oeddech yn ei feddwl. Mae rhoi syniadau mewn geiriau yn brawf
llym.

Unwaith y byddwch yn cyhoeddi rhywbeth, y confensiwn yw mai'r hyn a ysgrifennoch oedd yr hyn
yr oeddech yn ei feddwl cyn i chi ei ysgrifennu. Eich syniadau chi oedd y rhain, ac nawr rydych wedi'u
mynegi. Ond rydych yn gwybod nad yw hyn yn wir.

Nid dim ond gorfod ymrwymo eich syniadau i eiriau penodol sy'n gwneud ysgrifennu
mor heriol. Y prawf go iawn yw darllen yr hyn rydych wedi'i ysgrifennu. Rhaid i chi esgus
bod yn ddarllenydd niwtral nad yw'n gwybod dim o'r hyn sydd yn eich pen, dim ond yr hyn
a ysgrifennoch.

Efallai fod pobl yn bodoli y mae eu meddyliau wedi'u ffurfio mor berffaith fel eu bod yn
llifo'n syth i eiriau. Ond dydw i erioed wedi adnabod neb a allai wneud hyn, a phe bawn
yn cwrdd â rhywun a ddywedai y gallai, byddai'n ymddangos yn dystiolaeth o'i gyfyngiadau
yn hytrach na'i allu. Yn wir, mae hwn yn ystrydeb mewn ffilmiau: y dyn sy'n honni
bod ganddo gynllun ar gyfer gwneud rhyw beth anodd, ac sydd, pan gaiff ei holi ymhellach,
yn tapio'i ben ac yn dweud "Mae'r cyfan i fyny fan hyn." Mae pawb sy'n gwylio'r ffilm yn gwybod
beth mae hynny'n ei olygu. Ar y gorau mae'r cynllun yn annelwig ac yn anghyflawn. Yn debygol iawn mae
rhyw ddiffyg heb ei ddarganfod sy'n ei annilysu'n llwyr.

Mewn meysydd sydd wedi'u diffinio'n fanwl mae'n bosibl ffurfio syniadau cyflawn yn eich pen.
Gall pobl chwarae gwyddbwyll yn eu pennau, er enghraifft. A gall mathemategwyr wneud
rhywfaint o fathemateg yn eu pennau, er nad ydynt i'w gweld yn teimlo'n sicr o brawf
dros hyd penodol nes iddynt ei ysgrifennu. Ond dim ond gyda syniadau y gallwch eu mynegi
mewn iaith ffurfiol y mae hyn i'w weld yn bosibl.

Y rheswm rwyf wedi treulio cymaint o amser yn sefydlu'r pwynt eithaf amlwg hwn yw ei fod
yn arwain at un arall y bydd llawer o bobl yn ei chael yn syfrdanol. Os yw ysgrifennu eich syniadau
bob amser yn eu gwneud yn fwy manwl ac yn fwy cyflawn, yna nid oes gan neb nad yw wedi ysgrifennu
am bwnc syniadau wedi'u ffurfio'n llawn amdano. Ac nid oes gan rywun nad yw byth yn ysgrifennu
unrhyw syniadau wedi'u ffurfio'n llawn am unrhyw beth nad yw'n ddibwys.

Mae'n teimlo iddynt hwy fel petai ganddynt, yn enwedig os nad ydynt yn yr arfer o
archwilio eu meddwl eu hunain yn feirniadol. Gall syniadau deimlo'n gyflawn. Dim ond pan
fyddwch yn ceisio eu rhoi mewn geiriau y byddwch yn darganfod nad ydynt. Felly os nad ydych byth
yn rhoi eich syniadau drwy'r prawf hwnnw, nid yn unig na fydd gennych byth syniadau wedi'u ffurfio'n llawn,
ond hefyd ni fyddwch byth yn sylweddoli hynny.

Yn sicr nid yw rhoi syniadau mewn geiriau yn warant y byddant yn iawn. Ymhell
o hynny. Ond er nad yw'n amod digonol, mae'n amod angenrheidiol.”

Nid ystum arwynebol yw ysgrifennu dogfen, ac nid cosb na mecanwaith rheoli yw gofyn
i rywun am ddogfen ar rywbeth. Mae ysgrifennu dogfen yn ffordd
o:

* ddangos gofynion a thybiaethau, a

* sbarduno eglurder rhesymu sy'n deillio o'r gofynion a'r tybiaethau hynny.

Heb y cam hwn, ychydig o obaith sydd gan ein meddalwedd o gyflawni'r canlyniadau
rydym eu heisiau yn yr hirdymor.

Sylwch nad oes rhaid i ddogfen fod ar ffurf rhyddiaith o reidrwydd – mewn rhai
achosion, gallai'r fformat cywir ar gyfer dogfen fod yn fanyleb API arfaethedig gyda rhestrau
pwyntiau bwled o gyfyngiadau, egwyddorion, neu ofynion. Nod dogfen yw diriaethu
eich meddwl a'i rannu ag eraill.

Fel meddwl olaf, nid oes rhaid i bawb ysgrifennu dogfennau yma. Mae rhai pobl eisiau
gweithredu'n unig, ac mae digon o le i hynny hefyd – ond os ydych eisiau gweithredu'n unig,
byddwch yn gweithredu ar y cynllun, y bensaernïaeth, neu'r gweithrediad
a ddisgrifir yn nogfen rhywun arall. Mae ein maes yn rhy gymhleth, a'n huchelgeisiau
yn rhy fawr i adeiladu meddalwedd yn ddi-drefn.
