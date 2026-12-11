# An Neach-cuideachaidh Pragtaigeach do Bhathar-bog Fosgailte

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Às-earrannan, air an deasachadh airson fòcais.

Susbaint:

* Ceum 0: Bruidhnibh ris an roinn laghail
* Ceum 1: Faighibh eòlas air an fhearann
* Ceum 2: Faighibh taic bhon luchd-cumail-suas
* Ceum 3: Dèanaibh an obair
* Ceum 4: Dèanaibh an obair eile
* Ceum 5: Loidhne-crìochnachaidh
* Ceum 6: Ceanglaibh e

Uaireannan tha am faireachdainn agam gun seachain prògramadairean air thuarastal a bhith a’ càradh no a’ leudachadh còd stòr fosgailte air sgàth measgachadh de na leanas:

* Chan eil iad a’ smaoineachadh gu bheil e na phàirt den obair aca.

* Chan eil am fastaiche aca a’ smaoineachadh gu bheil e na phàirt den obair aca, agus/no chan eil am bun-structar laghail riatanach no an toil aige.

* Bha iad frustraichte san àm a dh’fhalbh le iarrtasan patch a chaidh a dhiùltadh no a leigeil seachad.

* Tha dragh orra mun ghealltanas ùine airson a’ phròiseis gu lèir.

Is e cnapan-starra tuigseach a th’ annta seo a bu toil leam a bhriseadh sìos. Ann am briathran nas fharsainge, tha dà amas agam airson an stiùiridh seo.

An toiseach, tha mi an dòchas brosnachadh a thoirt gus an eòlas co-roinnte a tha bathar-bog stòr fosgailte a’ riochdachadh àrach. Gu h-àraidh ma tha sibh ag obair ann an àrainneachdan sgèile nas motha no ma tha sibh am measg a’ chiad luchd-cleachdaidh de theicneòlasan ùra gealltanach, tha cothrom sgoinneil agaibh duilgheadasan is raointean leasachaidh fhaicinn a bheir buannachd don h-uile duine.

San dàrna àite, tha mi ag amas air leabhar-cluiche a thoirt seachad air mar a nì sibh an seòrsa obrach seo gu soirbheachail agus dùilean a shuidheachadh airson na dh’fhaodas sibh a shùileachadh agus na bhios dùil bhuaibh. Thar nam bliadhnaichean tha mi air cur ri iomadh pròiseact, mar as trice a’ leantainn pàtran far an comharraich mi còd air choreigin a dh’fhuasglas 95% den duilgheadas agam agus a chuireas mi am 5% eile air ais. Tha mi cuideachd air obrachadh nas fharsainge ann an aon choimhearsnachd stòr fosgailte, OpenStack, far a bheil cur-ris poblach is co-òrdanachadh sgaoilte nan gnàthas.


## Ceum 0: Bruidhnibh ris an roinn laghail

**Mus dèan sibh rud sam bith eile, faighibh aonta bhon roinn laghail agaibh.** Fiù ’s ma tha sibh a’ cur ri pròiseact aig nach eil Còrdadh Ceadachais Neach-cuideachaidh (CLA), tha dleastanas oirbh dèanamh cinnteach nach eil sibh a’ cur cunnart ris a’ chompanaidh agaibh no ribh fhèin. Gu h-ìdealach, bidh toradh a’ chòmhraidh seo na aonta gus CLAan sam bith a chaidh ath-sgrùdadh a shoidhnigeadh; faodaidh CLAan Companaidh (CCLA), ma tha am pròiseact a’ cur taic riutha, leigeil le buill ùra den sgioba agaibh ceadachasan fhaighinn dhaibh fhèin, agus tha iad fada nas freagarraiche don àm ri teachd na CLAan fa leth ceangailte ri aon neach-obrach.

Faodaidh seo a bhith na shabaid an aghaidh a’ bhruthaich, ach nam eòlas-sa is e sa mhòr-chuid sabaid ùine a th’ ann. Dh’fhaodadh gum feum sibh beagan foighidinn gus an luchd-ùidhe uile a thoirt tron chùis ghnìomhachais airson cur air ais ri stòr fosgailte, agus cunnartan sam bith. Mar as trice cuiridh mi taic ris an argamaid a leanas:

* Tha sinn an-dràsta a’ cleachdadh siostam stòr fosgailte X, agus bheir e luach gnìomhachais tro chomasan is èifeachdas cosgais, i.e., mar as trice tha e saor—“mar lionn”.

* Ach, chan urrainn dha dèiligeadh ri cùis-cleachdaidh gnìomhachais ùr gun atharrachadh.

* Tha an oidhirp atharrachaidh beag an coimeas ri obrachadh timcheall air a’ chuingealachadh.

* Chan fheum sinn agus cha nochd sinn còd seilbhe.

* Nuair a bhios sinn ag atharrachadh a’ chòd gu prìobhaideach (forking), bheir sin uallach cumail-suas fad-ùine agus cuiridh e cunnart ris. Tha e coltach gun tèid X atharrachadh san àm ri teachd ann an dòigh a dh’fheumas ath-obair mhòr air ar n-atharraichean agus mar sin a chuireas bacadh oirnn ùrachaidhean tèarainteachd a dhèanamh.

* Lùghdaichidh atharrachadh poblach a’ chòd an cunnart seo agus (gu h-àraidh ma tha X ainmeil sa ghnìomhachas) faodaidh e fiù ’s tàlant ùr a thàladh le bhith a’ meudachadh faicsinneachd na companaidh.

* Mar sin tha cur ri X ann an ùidh as fheàrr a’ ghnìomhachais.

**Chan fhaca mi a-riamh an argamaid seo a’ fàilligeadh ma tha gu leòr de bhrosnachadh ann.** Ach tha mi cinnteach gu bheil eisgeachdan ann. Is e aon rud ri chumail nur cuimhne nach eil sibh ag argamaid airson an obair a dhèanamh gu dearbh no a’ dèanamh tuairmse air a’ ghealltanas ùine no air an toradh air an tasgadh; tha sibh a’ dèanamh cùis airson na roghainn. Bu chòir dhuibh ge-tà a bhith deiseil gus eisimpleirean concrait a thoirt air an seòrsa cur-ris a dh’fhaodadh sibh a dhèanamh.

## Ceum 1: Faighibh eòlas air an fhearann

**Chì mi gu tric luchd-leasachaidh a’ leum seachad air a’ cheum seo agus a’ dol dìreach gu patch a chur a-steach.** Faodaidh seo adhbhar frustrachaidh a bhith dhuibh fhèin is don luchd-chumail-suas. Gu tric casgaidh sùil luath air pròiseas cur-ris sam bith a tha air a mhìneachadh agus gur cur fhèin ann am brògan an luchd-chumail-suas na duilgheadasan sin.

**Dè am pròiseas cur-ris?** Am feum sibh CLA a shoidhnigeadh an toiseach? A bheil fàilte air pull requests air an stòr? An lorg sibh eisimpleirean de chur-ris on taobh a-muigh? Ciamar a fhreagair an luchd-cumail-suas ris an iarrtas cur-ris? An ionnsaich sibh dad bho seo?

**Dè cho gnìomhach ’s a tha an luchd-cumail-suas?** A bheil iad a’ dèanamh ath-sgrùdadh air patches gach latha, no a bheil coltas nas neo-chunbhalach air? Am mothaich sibh pàtrain sam bith air mar agus cuin a fhreagras iad ri ceistean? A bheil modail cumail-suas co-roinnte ann no an e aon sealbhadair a th’ ann? Ma tha e co-roinnte, cò tha coltach as gnìomhaiche o chionn ghoirid?

**Dè cho fada ’s a bheir seo gu reusanta?** Dè an dàil eadar an uair a dh’fhosglar pull request agus an uair a thèid aonadh? Dè an ìre dheth sin a tha a’ feitheamh ri ùghdar a’ phatch an aghaidh fios air ais bhon luchd-chumail-suas? Cia mheud patch a shaoileas sibh a dh’fheumas sibh a dhèanamh, agus am feumar an dèanamh an dèidh a chèile? Bho seo, mar as trice gheibh sibh tuairmse mu dhèidhinn, ach tha riaghailt-òrdaig agam cuideachd: bithibh an dùil ri dà sheachdain gu aon mhìos gus càradh buga a ruighinn, agus trì mìosan gu bliadhna airson prìomh obair feart. Tha mòran de sin an urra ri cia mheud aire a bheir sibh do chùram a’ phròiseis.

## Ceum 2: Faighibh taic bhon luchd-cumail-suas

**Airson atharraichean beaga, mar as trice faodaidh sibh leum seachad air a’ cheum seo.** Ach ma tha sibh a’ smaoineachadh air atharraichean mòra sam bith a dhèanamh don bhunait chòd, nì tasgadh ùine an seo am pròiseas gu lèir fada nas rèidhe. Is e ur n-amas co-dhiù aon neach-cumail-suas a chomharrachadh a chuidicheas le bhith a’ tagradh ur n-atharrachaidh.

**Coinnichibh ris an luchd-chumail-suas far a bheil iad.** A bheil seanail Slack aca a chleachdas iad gus atharraichean a cho-òrdanachadh is fiosrachadh a roinn? Coinneamh buidhne ùidh sònraichte (SIG) gach dà sheachdain? Liosta-puist? Obraichibh a-mach dè an dòigh conaltraidh as fheàrr leotha agus an uair sin cuiribh sibh fhèin an aithne. Thoiribh beagan cùl-fhiosrachaidh air cò sibh agus carson a tha ùidh agaibh ann a bhith a’ cur ris a’ phròiseact, agus dè an duilgheadas a tha sibh a’ feuchainn ri fhuasgladh.

**Leanaibh am pròiseas molaidh foirmeil.** Ma chleachdas am pròiseact siostam molaidh (m.e., an Kubernetes Enhancement Proposal [KEP]), ionnsaichibh mar a chuireas sibh moladh a-steach. Faodaidh sibh bruidhinn ris an luchd-chumail-suas mus dèan sibh moladh, no innse dhaibh às dèidh dhuibh am moladh a chur a-steach. Tha mi fhathast a’ smaoineachadh gu bheil “tar-chur blàth” cudromach an seo, gus ruigsinn a-mach gu pearsanta chun luchd-cumail-suas gus innse dhaibh gu bheil sibh fosgailte do dheasbad agus dùrachdach mu bhith a’ tòiseachadh air pròiseas cur-ris cudromach a dhèanamh.

**Aontaichibh air farsaingeachd agus cumaibh lorg pàipeir.** Ma ruigeas sibh aonta anns na còmhraidhean agaibh leis an luchd-chumail-suas air dè bhios ann am farsaingeachd ur cur-ris, agus, gu cudromach, dè dh’fhaodar a mheas a-muigh den fharsaingeachd, dèanaibh cinnteach gun sgrìobh sibh sin sìos gu poblach an àiteigin. Faodaidh seo a bhith cuideachail gus co-theacsa a thoirt do luchd-cumail-suas eile a dh’fhaodadh a bhith ag ath-sgrùdadh na h-obrach nas fhaide air adhart. San fharsaingeachd, bu chòir am fiosrachadh seo a bhith cuideachd ann an sgrìobhainn molaidh, ma tha am pròiseas sin ann, ach tha e fhathast feumail clàran eile a bhith ann.

## Ceum 3: Dèanaibh an obair

**Na biodh eagal oirbh fork a dhèanamh.** Crìonaidh cuid de dhaoine ron fhacal “fork.” Gu pearsanta, nuair a tha mi ag obair air cur-ris stòr fosgailte, nì mi fork den phròiseact daonnan, nì mi na patches an sin, agus cleachdaidh mi am fork a-staigh airson greis. Tha sibh a’ dèanamh co-rèiteachadh eadar astar lìbhrigidh (a’ cleachdadh ur patch sa bhad) agus uallach cumail-suas (a’ giùlan ur fork tro ùrachaidhean); anns na h-àiteachan-obrach agam mar as trice buannaichidh a’ chiad fhear, a rèir cho tric ’s a tha dùil agaibh atharraichean upstream a tharraing a-steach. Leigidh forking a-staigh leibh cuideachd ur n-atharraichean a chur fo dheuchainn chruaidh ann am fìor àrainneachd mus cuir sibh na patches upstream. Gu tric lorgaidh mi bugaichean mar seo, no faodaidh mi barailean ceàrr a cheartachadh mu mar a dh’obraicheas rudeigin gu practaigeach.

**Obraichibh air ais bhon toradh shònraichte a tha sibh ag iarraidh.** Obraichibh gus uidheam coitcheann a lorg a chuidicheas gus an toradh sin (agus ’s dòcha feadhainn eile) a choileanadh. Mar eisimpleir, anns an t-seann patch webpack seo, b’ e na bha mi ag iarraidh dòigh air SHA commit Git a chur ann an ainm faidhlichean air an togail le webpack. An àite a’ chùis seo a chòdadh gu follaiseach, mhol mi dòigh air plugins a chomasachadh gus taic a thoirt do chumadairean-àite ùra airson pàtran ainm faidhle. Leig seo leam dèiligeadh ri m’ fheumalachdan ann am plugin air leth, agus tha e coltach gun robh e feumail do dhaoine eile thar nam bliadhnaichean.

**Cuiribh deuchainnean ris.** Ma lorg sibh buga ann an còd air choreigin, tha e coltach nach robh deuchainn math gu leòr ann airson a’ ghiùlain sin. Cuiribh ris deuchainn a dh’fhàilligeas gun ur patch agus a shoirbhicheas le ur patch. Ma tha sibh a’ cur ri gnìomhachd ùr, dèanaibh cinnteach gu bheil còmhdach math agaibh. Bidh an luchd-cumail-suas aig a’ cheann thall cunntachail airson bugaichean sa chòd agaibh, agus is e ur n-obair an t-uallach sin a lùghdachadh cho mòr ’s as urrainn dhuibh. Uaireannan tachraidh e nach eil bun-structar deuchainn iomchaidh ann gus na deuchainnean a dh’fheumas sibh a chur an cèill. Sa chùis sin, cuiribh fios chun luchd-cumail-suas gus am beachd iarraidh air mar a thèid air adhart; gu tric, bidh iad ceart gu leòr le nas lugha de chòmhdach deuchainn fhad ’s a tha iad ag obair air fuasgladh coitcheann airson an taoibh sin den chòd a chur fo dheuchainn.

**Cumaibh gach patch ri aon atharrachadh atamach.** Tha mìneachadh “atharrachaidh” an seo fosgailte do bhreithneachadh. Ma tha sibh ag obair gu farsaing ann am pròiseact stòr fosgailte agus ma tha feart mòr agaibh ga bhuileachadh a bheanas ri iomadh raon den chòd, bu chòir dhuibh is dòcha gach pìos den bhuileachadh a bhriseadh ann an aon patch a tha ag amas air fo-sheata den bhunait chòd. Obraichidh seo as fheàrr ma tha co-theacsa farsaing na h-obrach agaibh aithnichte agus air a thracadh gu foirmeil; chan eil am bun-structar seo aig a h-uile pròiseact. Is toil leam na patches agam a chumail cuingealaichte gus cosgais co-theacsa don neach-ath-sgrùdaidh a lùghdachadh. Mar eisimpleir, nuair a bha mi ag obair air feart nas motha, chomharraich mi an toiseach aon ath-structaradh (caran mòr) a b’ urrainn dhomh a dhèanamh a dhèanadh buileachadh an fheirt nas fhasa. Chuir mi aon patch a-steach airson an atharrachaidh sin, agus an uair sin aon patch airson buileachadh as lugha an fheirt.

**Ma tha an t-atharrachadh atamach agaibh fhathast mòr, brisibh e ann an commits ath-aithriseach.** Anns an eisimpleir mu dheireadh den patch, bhris mi e ann an grunn commits gus a dhèanamh nas fhasa ath-sgrùdadh agus am pròiseas smaoineachaidh fhaicinn. B’ urrainn dhomh na commits sin a bhriseadh ann am pull requests air leth, ach bha e coltach dhomh gun do lùghdaich e an t-uallach inntinn (don luchd-ath-sgrùdaidh) nuair a bha a h-uile càil ann an aon pull request ris am faodadh iomradh a thoirt agus air an gabhadh ath-aithris. Faodaidh sibh daonnan a bhriseadh ann an iarrtasan air leth nas fhaide air adhart ma tha na commits agaibh air an structaradh mar seo.

**Cumaibh ath-structaradh aig a’ char as lugha.** Dh’fhaodadh gum bi sibh air ur tàladh gus raointean eile den chòd nach eil ceangailte gu sònraichte ris a’ chòd agaibh “a ghlanadh suas”. Faodaidh e a bhith doirbh, ach feuchaibh gun a bhith a’ gèilleadh don mhiann seo. Cuiridh ath-structaradh neo-riatanach sam bith, gu h-àraidh nuair a bhuineas e ri so-leughtachd no stoidhle còd, ris an obair a dh’fheumas an neach-ath-sgrùdaidh a dhèanamh agus brisidh e teachdaireachd na tha sibh a’ feuchainn ri choileanadh leis a’ phatch. Lùghdaichibh ath-structaradh gu na tha riatanach a-mhàin gus an t-atharrachadh agaibh a dhèanamh comasach. Nas fhaide air adhart, faodaidh sibh tilleadh agus an ath-structaradh a dhèanamh ma thogras sibh. Is e cothrom math cuideachd a th’ ann an iarrtasan patch faighneachd don luchd-chumail-suas dè am beachd a bhiodh aca air ath-structaradh mar sin san àm ri teachd, gus am faigh sibh taic tràth.

**Glèidhibh co-chòrdalachd air ais.** Tha pròiseactan stòr fosgailte gan cleachdadh gu farsaing agus chan urrainn dhuibh eòlas a bhith agaibh air gach dòigh sa bheil e ga chleachdadh an-diugh. Tha e coltach gun deach ur losgadh aig àm air choreigin le leabharlann ag atharrachadh giùlan bunaiteach no an uachdar API aige gun àrdachadh mòr air tionndadh. Is e ceumannan mòra a th’ ann an prìomh thionndaidhean do bhunait chòd stòr fosgailte agus ma tha sibh a’ ceangal ur n-atharrachaidh ri sgaoileadh le atharrachadh brisidh, meudaichidh e gu mòr an dàil mus bi ur n-atharrachadh ri fhaighinn. Mar sin, obraichibh gus dèanamh cinnteach nach bris rud sam bith a nì sibh giùlan a tha ann mar-thà.

## Ceum 4: Dèanaibh an obair eile

**Sgrìobhaibh deagh sgrìobhainnean.** Bu chòir dhuibh sgrìobhainnean a sgrìobhadh airson comasan ùra sam bith a tha sibh a’ cur ris a’ phròiseact. Uaireannan feumaidh sibh earrann ùr gu lèir de sgrìobhainnean a chur ris! Chan eil mi a’ smaoineachadh gum feum mi argamaid airson buannachdan sgrìobhainnean, agus cho frustrachail ’s a dh’fhaodas e a bhith nuair a tha dìth mòr air sgrìobhainnean. Ma tha seo na ghnìomh a tha gu h-àraidh doirbh dhuibh, tha mi a’ tomhas gu bheil LLMan is dòcha glè mhath air sgrìobhainnean a sgrìobhadh sna làithean seo, agus dh’fhaodadh iad a bhith nan inneal math airson geàrr-chunntas a thoirt air mar a dh’obraicheas feart ann an cruth nas fhasa a chaitheamh. Cha do dh’fheuch mi seo fhèin fhathast agus sgrìobhaidh mi gach sgrìobhainn le làimh fhathast.

**Tha eisimpleirean nan sgrìobhainnean cuideachd.** Mar as trice, tha sgrìobhainnean teicnigeach airson còd stòr fosgailte den t-seòrsa “iomradh teicnigeach”. Ge-tà, chan eil sin ach aon seòrsa sgrìobhainn. Cuiridh eisimpleirean barrachd de bhlas “mar a nì sibh” ris, agus uaireannan tha sealltainn gu dearbh nas fheàrr na innse. Ma tha sibh a’ cur feart eile ris a’ chòd, bu chòir dhuibh beagan eisimpleirean a thoirt seachad air mar a chleachdar e.

## Ceum 5: Loidhne-crìochnachaidh

**Cuiribh fios chun luchd-cumail-suas gu for-ghnìomhach.** Cleachdaibh na seanailean is ceanglaichean sin a stèidhich sibh ann an Ceum 2 ma tha e na atharrachadh nas motha. Dh’fhaodadh gum bi an luchd-cumail-suas airson an t-atharrachadh agaibh a dheasbad gu foirmeil mar phàirt de na pròiseasan aca fhèin, agus le bhith a’ toirt rabhaidh dhaibh gu bheil ur patch deiseil airson ath-sgrùdaidh cuidichidh sin iad gus obrachadh a-mach mar a chuireas iad prìomhachas air. Airson atharraichean nas lugha, mar as trice cha dèan mi seo, oir saoilidh mi gu bheil e car draghail dìreach ping a chur gu luchd-cumail-suas airson rud air an deach fios a thoirt dhaibh mu thràth tron iarrtas patch fhèin.

**Thoiribh sùil gu modhail bho àm gu àm gus faicsinneachd a thogail.** Ma tha duilgheadas agam sùilean fhaighinn air iarrtas patch, mar as trice feitheidh mi seachdain no dhà agus an uair sin cuiridh mi ping còir gu cuid de luchd-cumail-suas agus iarraidh mi orra sùil a thoirt air a’ phatch, no a bheil dad eile a bu chòir dhomh a dhèanamh. Mura h-obraich sin a’ chiad uair, nì mi a-rithist e ann an seachdain eile no mar sin. Ma thèid mìos no mar sin seachad, tòisichidh mi a’ fàs nas cruthachaile agus feuchaidh mi am ruig mi iad air seanail sòisealta poblach iomchaidh eile. Bithibh modhail daonnan, agus gu cinnteach na bithibh putach a-riamh; ged a shaoileas sibh gu bheil sibh a’ cuideachadh a’ phròiseict, tha sibh cuideachd a’ gabhail ùine is aire an luchd-chumail-suas.

**Cho luath ’s a gheibh sibh aire bhon luchd-chumail-suas, leumaibh an gnìomh.** Gu h-àraidh airson iarrtasan nas motha, ma gheibh sibh ciad ath-sgrùdadh air ur còd, feuchaibh ri freagairt a thoirt don fhios air ais taobh a-staigh latha no mar sin. Cumaidh seo còmhradh a’ phatch gu math ùr don h-uile duine. Tha an neach-cumail-suas dìreach air ùine a chaitheamh a’ togail co-theacsa air ur n-obair le bhith ag ath-sgrùdadh ur còd agus is e m’ eòlas gu bheil iad a’ cur luach air leantainn suas luath air beachdan. Faodaidh seo a bhith doirbh a chothromachadh a rèir ur gealltanasan obrach fhèin. Feuchaidh mi ri dùilean a shuidheachadh nuair a tha patch anns na h-ìrean deireannach, gum bu chòir dhomh beagan ùine obrach a bhith air a chur gu aon taobh mar bhufair.

## Ceum 6: Ceanglaibh e

**Ma ràinig sibh an seo, chaidh gabhail ris a’ phatch agaibh!** Tha faireachdainn mhath ann daonnan (faochadh?) nuair a chì sibh an t-aonadh sin a’ crìochnachadh gu soirbheachail. Cha tachair seo daonnan—tha cuid de phull requests agam a tha air a bhith nan suidhe fad bhliadhnaichean a’ cruinneachadh boinneagan de bheachdan brònach “+1”. Mar neach-cuideachaidh pragtaigeach, chan eil seo na chùis mhòr, oir mar as trice tha e a’ comharrachadh gu bheil ìre mean-fhàis a’ chòd ìosal agus mar sin chan eil e na obair ro mhòr ur fork fhèin a chumail suas.

**Thoiribh taing don luchd-chumail-suas a rinn ath-sgrùdadh air ur còd.** Is e obair gun taing a th’ ann an obair an neach-chumail-suas gu tric, mar sin tha mi a’ faicinn gum bi taing dhùrachdach a’ dol fada. Gu tric ionnsaichidh mi mòran bho ath-sgrùdaidhean còd le luchd-cumail-suas stòr fosgailte, agus chì mi sin mar thiodhlac. Faodaidh sibh dìreach taing fhàgail air còmhradh ur patch, no ruigsinn a-mach gu dìreach, ge bith dè as iomchaidh a rèir ur conaltraidh roimhe riutha.

**Lùghdaichibh ur factar bus.** An do thòisich sibh air obair air seata nas fhaide de fheartan co-cheangailte? Ma thòisich, dèanaibh cinnteach gun clàraich sibh gu soilleir an àiteigin dè na h-ath cheumannan airson na h-obrach. Dh’fhaodadh mòran rudan tachairt. Dh’fhaodadh gun tèid sibh an sàs ann an gealltanasan obrach eile a ghabhas ur n-aire gu lèir, dh’fhaodadh sibh a bhith air ur cur dheth, dh’fhaodadh ur companaidh sgur a chleachdadh a’ bhathar-bhog air an do chuir sibh patch gu tur. Fhathast, dh’fhaodadh gum bi cuideigin airson crìoch a chur air na thòisich sibh nas fhaide air adhart. Bu chòir sin a bhith comasach gun ur com-pàirteachas.

**Thoiribh ur patches air ais a-staigh.** Ma tha sibh air a bhith ag obair air fork prìobhaideach den chòd, obraichibh gus ur n-atharraichean a thoirt air ais dhan fork agaibh. Is dòcha eadhon gu bheil sibh air a dhèanamh comasach sgur a chleachdadh ur fork gu tur!
