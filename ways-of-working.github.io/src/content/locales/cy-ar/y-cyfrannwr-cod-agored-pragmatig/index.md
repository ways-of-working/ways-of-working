# Y Cyfrannwr Cod Agored Pragmatig

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Detholiad wedi'i olygu er mwyn ffocws.

Cynnwys:

* Cam 0: Siaradwch â'r adran gyfreithiol
* Cam 1: Dewch i adnabod y tir
* Cam 2: Cael cefnogaeth y cynhalwyr
* Cam 3: Gwnewch y gwaith
* Cam 4: Gwnewch y gwaith arall
* Cam 5: Y llinell derfyn
* Cam 6: Clymwch y cyfan

Weithiau rwy'n cael y teimlad bod rhaglenwyr cyflogedig yn osgoi trwsio neu ymestyn cod agored oherwydd rhyw gyfuniad o'r canlynol:

* Dydyn nhw ddim yn meddwl ei fod yn rhan o'u swydd.

* Nid yw eu cyflogwr yn meddwl ei fod yn rhan o'u swydd, a/neu nid oes ganddo'r seilwaith cyfreithiol a'r ewyllys angenrheidiol.

* Maent wedi cael eu rhwystro yn y gorffennol gan geisiadau clytio a wrthodwyd neu a anwybyddwyd.

* Maent yn poeni am yr ymrwymiad amser ar gyfer y broses gyfan.

Mae'r rhain yn rhwystrau dealladwy yr hoffwn eu chwalu. Yn fwy cyffredinol, mae gennyf ddau nod ar gyfer y canllaw hwn.

Yn gyntaf, rwy'n gobeithio annog meithrin y wybodaeth gyffredin y mae meddalwedd cod agored yn ei chynrychioli. Yn enwedig os ydych yn gweithio mewn amgylcheddau ar raddfa fwy neu'n mabwysiadu technolegau newydd addawol yn gynnar, mae gennych gyfle gwych i sylwi ar broblemau a meysydd i'w gwella a all fod o fudd i bawb.

Yn ail, fy nod yw darparu llyfr chwarae ar gyfer sut i wneud y math hwn o waith yn llwyddiannus a gosod disgwyliadau ar gyfer yr hyn y gallwch ei ddisgwyl a'r hyn a ddisgwylir gennych. Rwyf wedi cyfrannu at lawer o brosiectau dros y blynyddoedd, gan ddilyn patrwm yn gyffredinol o ddod o hyd i ryw god sy'n datrys 95% o fy mhroblem a chyfrannu'r 5% sy'n weddill yn ôl. Rwyf hefyd wedi gweithio'n fwy helaeth mewn un gymuned cod agored, OpenStack, lle mae cyfraniadau cyhoeddus a chydlynu gwasgaredig yn arferol.


## Cam 0: Siaradwch â'r adran gyfreithiol

**Cyn i chi wneud unrhyw beth arall, cewch gymeradwyaeth gan eich adran gyfreithiol.** Hyd yn oed os ydych yn cyfrannu at brosiect nad oes ganddo Gytundeb Trwydded Cyfrannwr (Contributor License Agreement, CLA), mae dyletswydd arnoch i sicrhau nad ydych yn ychwanegu risg i'ch cwmni nac i chi'ch hun. Yn ddelfrydol, mae'r sgwrs hon yn arwain at gymeradwyaeth i lofnodi unrhyw CLA a adolygwyd; gall CLA Cwmni (CCLA), os yw'r prosiect yn eu cefnogi, alluogi hunanwasanaeth trwyddedau i aelodau newydd o'ch tîm, ac maent yn llawer mwy addas ar gyfer y dyfodol na CLA unigol sydd wedi'u clymu i un gweithiwr.

Gall hyn fod yn frwydr i fyny'r allt, ond yn fy mhrofiad i brwydr amser ydyw yn bennaf. Efallai y bydd angen rhywfaint o amynedd arnoch i arwain yr holl randdeiliaid drwy'r achos busnes dros gyfrannu'n ôl at god agored, ac unrhyw risgiau posibl. Fel arfer rwy'n pwyso ar y ddadl ganlynol:

* Ar hyn o bryd rydym yn defnyddio system cod agored X, ac mae'n darparu gwerth busnes drwy alluoedd a chost-effeithlonrwydd, h.y., mae fel arfer yn rhad ac am ddim—“fel cwrw am ddim.”

* Eto i gyd, ni all ymdrin â rhyw achos defnydd busnes newydd heb ei addasu.

* Mae'r ymdrech i'w addasu'n fach o'i chymharu â gweithio o amgylch y cyfyngiad.

* Nid oes angen i ni ddatgelu cod perchnogol ac ni fyddwn yn gwneud hynny.

* Mae addasu'r cod yn breifat (fforcio) yn cyflwyno baich cynnal a chadw hirdymor ac yn ychwanegu risg. Mae'n debygol y bydd X yn cael ei newid yn y dyfodol mewn ffordd sy'n gofyn am ailwampio sylweddol ar ein haddasiadau ac felly'n ein rhwystro rhag gwneud uwchraddiadau diogelwch.

* Mae addasu'r cod yn gyhoeddus yn lleihau'r risg hon a (yn enwedig os yw X yn adnabyddus yn y diwydiant) gall hyd yn oed helpu i ddenu talent newydd drwy gynyddu gwelededd y cwmni.

* Felly mae cyfrannu at X er budd gorau'r busnes.

**Dydw i erioed wedi gweld y ddadl hon yn methu o gael digon o gymhelliant.** Ond rwy'n siŵr bod eithriadau. Un peth i'w gofio yw nad ydych yn dadlau dros wneud y gwaith mewn gwirionedd nac yn amcangyfrif yr ymrwymiad amser na'r enillion ar fuddsoddiad; rydych yn gwneud achos dros yr opsiwn. Fodd bynnag, dylech fod yn barod i roi enghreifftiau concrit o'r math o gyfraniadau y gallech eu gwneud.

## Cam 1: Dewch i adnabod y tir

**Rwy'n gweld datblygwyr yn aml yn hepgor y cam hwn ac yn mynd yn syth at gyflwyno clwt (patch).** Gall hyn arwain at rwystredigaeth i chi ac i'r cynhalwyr. Mae gwneud gwiriad cyflym o unrhyw broses gyfrannu ddiffiniedig a rhoi eich hun yn esgidiau'r cynhalwyr yn aml yn atal y problemau hyn.

**Beth yw'r broses gyfrannu?** A oes angen i chi lofnodi CLA yn gyntaf? A groesewir ceisiadau tynnu (pull requests) ar yr ystorfa? Allwch chi ddod o hyd i enghreifftiau o gyfraniadau o'r tu allan? Sut ymatebodd y cynhalwyr i'r cais i gyfrannu? Oes unrhyw beth y gallwch ei ddysgu o hyn?

**Pa mor weithgar yw'r cynhalwyr?** Ydyn nhw'n adolygu clytiau bob dydd, neu a yw'n ymddangos yn fwy achlysurol? Allwch chi sylwi ar unrhyw batrymau yn sut a phryd maen nhw'n ymateb i ymholiadau? A oes model cynhalwyr a rennir neu a oes un perchennog? Os yw'n cael ei rannu, pwy sy'n ymddangos y mwyaf gweithgar yn ddiweddar?

**Pa mor hir fydd hyn yn ei gymryd mewn gwirionedd?** Beth yw'r oedi rhwng yr amser y mae cais tynnu'n cael ei agor a'r amser y mae'n cael ei uno? Faint o hynny yw aros am awdur y clwt yn hytrach nag adborth gan y cynhalwyr? Faint o glytiau ydych chi'n meddwl y bydd angen i chi eu gwneud, ac a oes angen eu gwneud yn olynol? O hyn, fel arfer gallwch gael amcangyfrif bras, ond mae gennyf hewristig hefyd: disgwyliwch bythefnos i fis i drwsiad chwilen lanio, a thri mis i flwyddyn ar gyfer gwaith nodwedd mawr. Mae llawer o hynny'n dibynnu ar faint o'ch sylw rydych yn ei roi i ofalu am y broses.

## Cam 2: Cael cefnogaeth y cynhalwyr

**Ar gyfer newidiadau bach, fel arfer gallwch hepgor y cam hwn.** Ond os ydych yn meddwl gwneud unrhyw newidiadau sylweddol i'r gronfa god, bydd buddsoddi amser yma'n gwneud y broses gyfan yn llawer llyfnach. Eich nod yw dod o hyd i o leiaf un cynhaliwr a fydd yn helpu i hyrwyddo eich newid.

**Cwrddwch â'r cynhalwyr lle maen nhw.** Oes ganddyn nhw sianel Slack y maen nhw'n ei defnyddio i gydlynu newidiadau a rhannu gwybodaeth? Cyfarfod grŵp diddordeb arbennig (SIG) bob pythefnos? Rhestr bostio? Darganfyddwch beth yw eu hoff ddull cyfathrebu ac yna cyflwynwch eich hun. Rhowch ychydig o gefndir am bwy ydych chi a pham mae gennych ddiddordeb mewn cyfrannu at y prosiect, a pha broblem rydych yn ceisio ei datrys.

**Dilynwch y broses gynnig ffurfiol.** Os yw'r prosiect yn defnyddio system gynigion (e.e., y Kubernetes Enhancement Proposal [KEP]), dysgwch sut i gyflwyno cynnig. Gallwch naill ai siarad â'r cynhalwyr cyn gwneud cynnig, neu roi gwybod iddynt ar ôl i chi gyflwyno'r cynnig. Rwy'n dal i feddwl bod “trosglwyddiad cynnes” yn bwysig yma, i estyn allan yn bersonol at y cynhalwyr i roi gwybod iddynt eich bod yn agored i drafodaeth a'ch bod o ddifrif am gychwyn ar y broses o wneud cyfraniad sylweddol.

**Cytunwch ar y cwmpas a chadwch gofnod ysgrifenedig.** Os yn eich sgyrsiau â'r cynhalwyr y byddwch yn cytuno ar beth fydd cwmpas eich cyfraniad, ac, yn bwysig, beth y gellir ei ystyried y tu allan i'r cwmpas, gwnewch yn siŵr eich bod yn ysgrifennu hynny yn rhywle'n gyhoeddus. Gall hyn fod yn ddefnyddiol i roi cyd-destun i gynhalwyr eraill a allai fod yn adolygu'r gwaith yn nes ymlaen. Yn gyffredinol, dylai'r wybodaeth hon hefyd fod mewn dogfen gynnig, os yw'r broses honno'n bodoli, ond mae'n dal yn ddefnyddiol cael cofnodion eraill.

## Cam 3: Gwnewch y gwaith

**Peidiwch ag ofni fforcio.** Mae rhai pobl yn cilio rhag y gair “fforc.” Yn bersonol, pan fyddaf yn gweithio ar gyfraniadau cod agored, rwyf bob amser yn fforcio'r prosiect, yn gwneud y clytiau yno, ac yn defnyddio'r fforc yn fewnol am gyfnod. Rydych yn gwneud cyfaddawd rhwng cyflymder cyflwyno (manteisio ar eich clwt ar unwaith) a baich cynnal a chadw (cario eich fforc drwy uwchraddiadau); yn fy ngweithleoedd i mae'r cyntaf fel arfer yn drech na'r olaf, yn dibynnu ar ba mor aml rydych yn disgwyl tynnu newidiadau i mewn o'r ffynhonnell wreiddiol. Mae fforcio'n fewnol hefyd yn gadael i chi brofi eich newidiadau mewn amgylchedd go iawn cyn i chi gyflwyno'r clytiau i'r ffynhonnell wreiddiol. Rwy'n aml yn dod o hyd i chwilod fel hyn, neu'n gallu cywiro tybiaethau anghywir am sut mae rhywbeth yn gweithio'n ymarferol.

**Gweithiwch tuag yn ôl o'r canlyniad penodol rydych ei eisiau.** Gweithiwch i ddod o hyd i fecanwaith cyffredinol sy'n helpu i gyflawni'r canlyniad hwnnw (ac efallai eraill.) Er enghraifft, yn yr hen glwt webpack hwn, yr hyn roeddwn i ei eisiau oedd ffordd o roi SHA ymrwymiad Git yn enw'r ffeiliau a adeiladwyd gan webpack. Yn hytrach na chodio'r achos hwn yn benodol, cynigiais ffordd o alluogi ategion i ddarparu cefnogaeth ar gyfer dalfannau patrwm enw ffeil newydd. Galluogodd hyn i mi ymdrin â fy anghenion mewn ategyn ar wahân, ac mae'n ymddangos ei fod wedi bod yn ddefnyddiol i eraill dros y blynyddoedd.

**Ychwanegwch brofion.** Os ydych wedi dod o hyd i chwilen mewn rhyw god, mae'n debyg ei fod yn golygu nad oedd prawf digon da ar gyfer yr ymddygiad hwnnw. Ychwanegwch brawf sy'n methu heb eich clwt ac sy'n llwyddo gyda'ch clwt. Os ydych yn ychwanegu ymarferoldeb newydd, gwnewch yn siŵr bod gennych gwmpas da. Y cynhalwyr fydd yn gyfrifol yn y pen draw am chwilod yn eich cod, a'ch gwaith chi yw lleihau'r baich hwnnw gymaint ag y gallwch. Weithiau nid oes seilwaith profi priodol i fynegi'r profion sydd eu hangen arnoch. Yn yr achos hwnnw, estynnwch allan at y cynhalwyr i ofyn eu barn ar sut i fwrw ymlaen; yn aml, byddant yn fodlon ar lai o gwmpas profion tra eu bod yn gweithio ar ddod o hyd i ateb cyffredinol ar gyfer profi'r agwedd honno ar y cod.

**Cadwch bob clwt i un newid atomig.** Mae diffiniad “newid” yma'n agored i'w ddehongli. Os ydych yn gweithio'n helaeth mewn prosiect cod agored a bod gennych nodwedd fawr rydych yn ei gweithredu sy'n cyffwrdd â llawer o rannau o'r cod, mae'n debyg y dylech rannu pob darn o'r gweithrediad yn un clwt sy'n targedu is-set o'r gronfa god. Mae hyn yn gweithio orau os yw cyd-destun ehangach eich gwaith yn hysbys ac yn cael ei olrhain yn ffurfiol; nid oes gan bob prosiect y seilwaith hwn. Rwy'n hoffi cadw cwmpas fy nghlytiau'n gyfyng i leihau'r cyd-destun sydd ei angen ar yr adolygydd. Er enghraifft, wrth weithio ar nodwedd fwy, nodais yn gyntaf un ailffactorio (eithaf mawr) y gallwn ei wneud a fyddai'n gwneud gweithredu'r nodwedd yn haws. Cyflwynais un clwt ar gyfer y newid hwnnw, ac yna un clwt ar gyfer y gweithrediad nodwedd lleiaf.

**Os yw eich newid atomig yn dal yn fawr, rhannwch ef yn ymrwymiadau iterus.** Yn yr enghraifft olaf o glwt, rhennais ef yn sawl ymrwymiad i'w gwneud yn haws ei adolygu a gweld y broses feddwl. Gallwn fod wedi rhannu'r ymrwymiadau hynny'n geisiadau tynnu ar wahân, ond roedd yn ymddangos i mi ei fod yn lleihau'r baich gwybyddol (i'r adolygwyr) pan oedd popeth mewn un cais tynnu y gellid cyfeirio ato a'i ailadrodd. Gallwch bob amser ei rannu'n geisiadau ar wahân yn nes ymlaen os yw'r ymrwymiadau wedi'u strwythuro fel hyn.

**Cadwch ailffactorio i'r lleiafswm.** Efallai y cewch eich temtio i “dacluso” rhannau eraill o'r cod nad ydynt yn ymwneud yn benodol â'ch cod. Gall fod yn anodd, ond dylech geisio peidio ag ildio i'r ysfa hon. Mae unrhyw ailffactorio diangen, yn enwedig pan fydd yn ymwneud â darllenadwyedd neu arddull cod, yn ychwanegu at y gwaith y mae'n rhaid i'r adolygydd ei wneud ac yn tarfu ar neges yr hyn rydych yn ceisio ei gyflawni gyda'ch clwt mewn gwirionedd. Lleihewch ailffactorio i'r hyn sy'n angenrheidiol i wneud eich newid yn bosibl yn unig. Yn nes ymlaen, gallwch ddod yn ôl a gwneud yr ailffactorio os ydych eisiau. Mae ceisiadau clytio hefyd yn gyfle da i ofyn i'r cynhalwyr sut y byddent yn teimlo am ailffactorio o'r fath yn y dyfodol, gan eich galluogi i gael rhywfaint o gefnogaeth gynnar.

**Cadwch gydnawsedd yn ôl.** Mae prosiectau cod agored yn cael eu defnyddio'n eang ac ni allwch wybod yr holl ffyrdd y maent yn cael eu defnyddio heddiw. Mae'n debyg eich bod wedi cael eich llosgi ar ryw adeg gan lyfrgell yn newid ei hymddygiad diofyn neu arwyneb ei API heb godiad fersiwn mawr. Mae fersiynau mawr yn gamau mawr i gronfa god agored ac os ydych yn clymu eich newid i ryddhad sy'n torri pethau, bydd yn cynyddu'r oedi cyn i'ch newid fod ar gael yn sylweddol. Felly, gweithiwch i sicrhau nad yw beth bynnag a wnewch yn torri ymddygiad presennol.

## Cam 4: Gwnewch y gwaith arall

**Ysgrifennwch ddogfennaeth dda.** Dylech ysgrifennu dogfennaeth ar gyfer unrhyw alluoedd newydd rydych yn eu hychwanegu at y prosiect. Weithiau mae angen i chi ychwanegu adran gwbl newydd o ddogfennaeth! Dydw i ddim yn meddwl bod angen i mi ddadlau dros fanteision dogfennaeth, a pha mor rhwystredig y gall fod pan fo dogfennaeth yn brin iawn. Os yw hon yn dasg sy'n arbennig o anodd i chi, rwy'n dyfalu bod LLMs yn eithaf da am ysgrifennu dogfennaeth y dyddiau hyn, a gallent fod yn offeryn da ar gyfer crynhoi sut mae nodwedd yn gweithio mewn fformat haws ei ddefnyddio. Dydw i ddim wedi rhoi cynnig ar hyn fy hun eto ac rwy'n dal i ysgrifennu'r holl ddogfennaeth â llaw.

**Mae enghreifftiau hefyd yn ddogfennaeth.** Fel arfer, mae dogfennaeth dechnegol ar gyfer cod agored o'r math “cyfeirlyfr technegol”. Fodd bynnag, dim ond un math o ddogfennaeth yw hynny. Mae enghreifftiau'n ychwanegu mwy o flas “sut i”, ac weithiau mae dangos wir yn well na dweud. Os ydych yn ychwanegu nodwedd arall at y cod, dylech ddarparu rhai enghreifftiau o sut i'w defnyddio.

## Cam 5: Y llinell derfyn

**Estynnwch allan at y cynhalwyr yn rhagweithiol.** Defnyddiwch y sianeli a'r cysylltiadau hynny a sefydlwyd gennych yng Ngham 2 os yw'n newid mwy. Efallai y bydd cynhalwyr eisiau trafod eich newid yn ffurfiol fel rhan o'u prosesau eu hunain, a gall rhoi rhybudd iddynt fod eich clwt yn barod i'w adolygu eu helpu i benderfynu sut i'w flaenoriaethu. Ar gyfer newidiadau llai, fel arfer dydw i ddim yn gwneud hyn, gan fy mod yn meddwl ei bod ychydig yn annifyr dim ond pingio cynhalwyr am rywbeth y cawsant wybod amdano eisoes drwy'r cais clytio ei hun.

**Cadwch mewn cysylltiad yn gwrtais o bryd i'w gilydd i godi gwelededd.** Os ydw i'n cael trafferth cael unrhyw un i edrych ar gais clytio, fel arfer rwy'n aros wythnos neu ddwy ac yna'n pingio rhai cynhalwyr yn garedig ac yn gofyn iddynt fwrw golwg ar y clwt, neu a oes unrhyw beth arall y dylwn ei wneud. Os nad yw hynny'n gweithio'r tro cyntaf, byddaf yn ei wneud eto ymhen wythnos arall neu fwy. Os aiff mis neu fwy heibio, byddaf yn dechrau bod yn fwy creadigol ac yn gweld a allaf eu cyrraedd ar sianel gymdeithasol gyhoeddus briodol arall. Byddwch bob amser yn gwrtais, a pheidiwch byth â bod yn wthiol; er eich bod yn meddwl eich bod yn helpu'r prosiect, rydych hefyd yn cymryd amser a sylw'r cynhalwyr.

**Cyn gynted ag y cewch sylw gan y cynhalwyr, neidiwch i weithredu.** Yn enwedig ar gyfer ceisiadau mwy, os cewch adolygiad cyntaf o'ch cod, ceisiwch ymateb i adborth o fewn diwrnod neu fwy. Mae hyn yn cadw sgwrs y clwt yn eithaf ffres i bawb. Mae'r cynhaliwr newydd dreulio amser yn adeiladu cyd-destun ar eich gwaith drwy adolygu eich cod ac yn fy mhrofiad i maent yn gwerthfawrogi dilyn i fyny'n gyflym ar sylwadau. Gall hyn fod yn anodd ei gydbwyso yn dibynnu ar ymrwymiadau eich swydd eich hun. Rwy'n ceisio gosod disgwyliadau, pan fydd clwt yn y camau olaf, y dylai fod gennyf rywfaint o amser gwaith wedi'i neilltuo fel clustog.

## Cam 6: Clymwch y cyfan

**Os ydych wedi cyrraedd yma, mae eich clwt wedi'i dderbyn!** Mae teimlad gwych (o ryddhad?) bob amser pan welwch yr uno hwnnw'n cael ei gwblhau'n llwyddiannus. Nid yw hyn bob amser yn digwydd—mae gennyf rai ceisiadau tynnu sydd wedi bod yn eistedd ers blynyddoedd yn casglu diferyn o sylwadau trist “+1”. Fel cyfrannwr pragmatig, nid yw hyn yn fargen fawr, gan ei fod fel arfer yn dangos bod y cod yn esblygu'n araf ac felly nid yw'n ormod o waith i gynnal eich fforc eich hun.

**Diolchwch i'r cynhalwyr a adolygodd eich cod.** Yn aml mae bod yn gynhaliwr yn dasg ddiddiolch, felly rwy'n gweld bod diolch diffuant yn mynd yn bell. Rwy'n aml yn dysgu llawer o adolygiadau cod gyda chynhalwyr cod agored, ac yn gweld hynny fel rhodd. Gallwch adael diolch ar sgwrs eich clwt, neu estyn allan yn uniongyrchol, pa un bynnag sy'n ymddangos yn fwyaf priodol o ystyried eich cyfathrebu blaenorol â nhw.

**Lleihewch eich ffactor bws.** A wnaethoch chi ddechrau gweithio ar set hirach o nodweddion cysylltiedig? Os felly, gwnewch yn siŵr eich bod yn dogfennu'n glir yn rhywle beth yw'r camau nesaf ar gyfer y gwaith. Gallai llawer o bethau ddigwydd. Gallech ymwneud ag ymrwymiadau gwaith eraill sy'n cymryd eich holl sylw, gallech gael eich diswyddo, gallai eich cwmni roi'r gorau i ddefnyddio'r feddalwedd a glytiwyd gennych yn gyfan gwbl. Er hynny, efallai y bydd rhywun eisiau dod yn nes ymlaen i orffen yr hyn a ddechreuoch. Dylai fod yn bosibl gwneud hynny heb eich cyfranogiad.

**Dewch â'ch clytiau'n ôl yn fewnol.** Os ydych wedi bod yn gweithio ar fforc breifat o'r cod, gweithiwch i ddod â'ch newidiadau'n ôl i'ch fforc. Efallai eich bod hyd yn oed wedi'i gwneud yn bosibl rhoi'r gorau i ddefnyddio eich fforc yn gyfan gwbl!
