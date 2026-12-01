# An Ranníocóir Pragmatach Foinse Oscailte

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Sleachta, curtha in eagar le haghaidh fócais.

Ábhar:

* Céim 0: Labhair leis an Roinn Dlí
* Céim 1: Faigh léargas ar an talamh
* Céim 2: Faigh tacaíocht ó na cothabhálaithe
* Céim 3: Déan an obair
* Céim 4: Déan an obair eile
* Céim 5: An líne chríochnaithe
* Céim 6: Ceangail suas é

Bíonn an tuiscint agam uaireanta go seachnaíonn ríomhchláraitheoirí tuarastail cód foinse oscailte a shocrú nó a leathnú de bharr meascán de na cúiseanna seo a leanas:

* Ní cheapann siad go bhfuil sé mar chuid dá gcuid oibre.

* Ní cheapann a bhfostóir go bhfuil sé mar chuid dá gcuid oibre, agus/nó níl an bonneagar dlíthiúil agus an toil riachtanach ag an bhfostóir.

* Bhí díomá orthu san am atá thart le hiarratais ar phaistí a diúltaíodh nó nár tugadh aird orthu.

* Tá imní orthu faoin am a theastaíonn don phróiseas iomlán.

Is bacainní intuigthe iad seo ba mhaith liom a bhriseadh síos. Ar bhonn níos leithne, tá dhá chuspóir agam leis an treoir seo.

Ar an gcéad dul síos, tá súil agam an t-eolas comhroinnte a chothú atá i dtaisme ag bogearraí foinse oscailte. Go háirithe má oibríonn tú i dtimpeallachtaí ar scála níos mó nó más úsáideoir luath thú ar theicneolaíochtaí nua gealltanacha, tá deis iontach agat saincheisteanna agus réimsí le feabhsú a aithint a thairbhíonn do gach duine.

Ar an dara dul síos, tá sé mar aidhm agam leabhar súgartha a sholáthar maidir leis an gcaoi leis an gcineál seo oibre a dhéanamh go rathúil agus leis na hionchais a leagan amach maidir leis an méid is féidir leat a bheith ag súil leis agus a bheidh ag súil leat. Rinne mé ranníocaíochtaí le go leor tionscadal thar na blianta, de ghnáth ag leanúint patrúin ina n-aithním cód a réitíonn 95% de m'fhadhb agus ina gcuirim an 5% eile ar ais mar ranníocaíocht. D'oibrigh mé níos fairsinge freisin i bpobal foinse oscailte amháin, OpenStack, áit a bhfuil ranníocaíochtaí poiblí agus comhordú dáilte mar ghnáthchleachtas.


## Céim 0: Labhair leis an Roinn Dlí

**Sula ndéanann tú aon rud eile, faigh ceadú ó do roinn dlí.** Fiú má tá tú ag ranníocaíocht le tionscadal nach bhfuil Comhaontú Ceadúnais Ranníocóra (CLA) aige, tá dualgas ort a chinntiú nach bhfuil tú ag cur riosca le do chuideachta nó leat féin. Go hidéalach, bíonn ceadú mar thoradh ar an gcomhrá seo chun aon CLAnna athbhreithnithe a shíniú; is féidir le CLAnna Cuideachta (CCLA), má thacaíonn an tionscadal leo, ceadúnais a sheirbhísiú go neamhspleách do bhaill nua d'fhoireann, agus tá siad i bhfad níos cinnte don todhchaí ná CLAnna aonair atá ceangailte le fostaí amháin.

D'fhéadfadh sé seo a bheith ina streachailt aníos le fána, ach de réir mo thaithí is streachailt ama é den chuid is mó. D'fhéadfadh go mbeadh foighne ag teastáil uait chun na páirtithe leasmhara go léir a threorú tríd an gcás gnó le haghaidh ranníocaíochta ar ais le foinse oscailte, agus aon rioscaí is féidir. De ghnáth, brathaim ar an argóint seo a leanas:

* Úsáidimid córas foinse oscailte X faoi láthair, agus soláthraíonn sé luach gnó trí chumais agus costéifeachtúlacht, i.e., is minic é saor in aisce—“mar a bheadh beoir ann.”

* Ach ní féidir leis cás úsáide nua gnó a láimhseáil gan modhnú.

* Tá an iarracht modhnaithe beag i gcomparáid le bheith ag oibriú thart ar an srian.

* Ní gá dúinn, agus ní nochtfaimid, cód dílseánaigh.

* Má dhéantar an cód a oiriúnú go príobháideach (forcáil), cruthaítear ualach cothabhála fadtéarmach agus cuirtear riosca leis. Is dócha go n-athrófar X sa todhchaí ar bhealach a éilíonn athobair shuntasach ar ár n-oiriúnuithe agus a chuireann cosc orainn uasghráduithe slándála a dhéanamh.

* Laghdaíonn oiriúnú poiblí an cóid an riosca seo agus (go háirithe má tá X aitheanta sa tionscal) is féidir leis tallann nua a mhealladh fiú trí infheictheacht na cuideachta a mhéadú.

* Mar sin, tá ranníocaíocht le X chun leas an ghnó.

**Ní fhaca mé riamh an argóint seo ag teip nuair a bhí dóthain spreagtha ann.** Ach tá mé cinnte go bhfuil eisceachtaí ann. Rud amháin le cuimhneamh ná nach bhfuil tú ag áiteamh ar an obair a dhéanamh i ndáiríre nó ar an dualgas ama nó an toradh ar infheistíocht a mheas; tá tú ag déanamh cáis don rogha. Ba cheart duit a bheith réidh, áfach, samplaí nithiúla a thabhairt den chineál ranníocaíochtaí a d'fhéadfá a dhéanamh.

## Céim 1: Faigh léargas ar an talamh

**Feicim go minic go scipeálann forbróirí an chéim seo agus go dtéann siad díreach chun paiste a chur isteach.** Is féidir leis seo a bheith ina chúis frustrachais duit féin agus do na cothabhálaithe araon. Is minic a sheachnaítear na fadhbanna seo trí sheiceáil thapa a dhéanamh ar aon phróiseas ranníocaíochta atá sainmhínithe agus tú féin a chur i mbróga na gcothabhálaithe.

**Cad é an próiseas ranníocaíochta?** An gá duit CLA a shíniú ar dtús? An bhfuil fáilte roimh iarratais tarraingthe (pull requests) ar an stór? An bhfuil tú in ann samplaí de ranníocaíochtaí ón taobh amuigh a aimsiú? Conas a d'fhreagair na cothabhálaithe don iarratas ranníocaíochta? An bhfuil aon rud le foghlaim agat as seo?

**Cé chomh gníomhach is atá na cothabhálaithe?** An bhféachann siad ar phaistí go laethúil, nó an bhfuil an chuma air go bhfuil sé níos neamhrialta? An féidir leat patrúin a thabhairt faoi deara maidir leis an gcaoi agus an uair a fhreagraíonn siad d'fhiosruithe? An bhfuil samhail chothabhálaí chomhroinnte ann nó an bhfuil úinéir amháin ann? Má tá sé comhroinnte, cé acu is gníomhaí is cosúil le déanaí?

**Cén fad ama a thógfaidh sé seo go réadúil?** Cad é an mhoill idir an t-am a osclaítear iarratas tarraingthe agus an t-am a chumasctar é? Cén chuid de sin atá ag fanacht le húdar an phaiste seachas le haiseolas ó chothabhálaithe? Cé mhéad paiste a cheapann tú a bheidh le déanamh agat, agus an gá iad a dhéanamh i ndiaidh a chéile? As seo, is féidir meastachán garbh a fháil de ghnáth, ach tá heoraistic agam freisin: bí ag súil le dhá sheachtain go mí amháin chun deisiú fabht a thabhairt i dtír, agus trí mhí go bliain le haghaidh mór-obair gnéithe. Braitheann cuid mhór de sin ar an méid d'aird a thugann tú ar an bpróiseas a chothú.

## Céim 2: Faigh tacaíocht ó na cothabhálaithe

**Le haghaidh athruithe beaga, is féidir an chéim seo a scipeáil de ghnáth.** Ach má tá tú ag smaoineamh ar aon athruithe suntasacha a dhéanamh ar an mbunachar cóid, déanfaidh am a infheistiú anseo an próiseas iomlán i bhfad níos réidhe. Is é do chuspóir cothabhálaí amháin ar a laghad a aimsiú a chabhróidh le hathrú a chur chun cinn.

**Buail leis na cothabhálaithe san áit a bhfuil siad.** An bhfuil cainéal Slack acu a úsáideann siad chun athruithe a chomhordú agus eolas a roinnt? Cruinniú coicíse de ghrúpa spéise speisialta (SIG)? Liosta postála? Faigh amach cén modh cumarsáide is fearr leo agus ansin cuir tú féin in aithne. Tabhair roinnt cúlra ar cé tú féin agus cén fáth a bhfuil spéis agat ranníocaíocht a dhéanamh leis an tionscadal, agus cén fhadhb atá tú ag iarraidh a réiteach.

**Lean an próiseas foirmiúil moladh.** Má úsáideann an tionscadal córas moltaí (e.g., Moladh Feabhsúcháin Kubernetes [KEP]), foghlaim conas moladh a chur isteach. Is féidir leat labhairt leis na cothabhálaithe sula ndéanann tú moladh, nó iad a chur ar an eolas tar éis duit an moladh a chur isteach. Sílim fós go bhfuil “tabhairt láimhe te” tábhachtach anseo, chun teagmháil a dhéanamh go pearsanta leis na cothabhálaithe chun a chur in iúl dóibh go bhfuil tú oscailte don phlé agus go bhfuil tú dáiríre faoi dhul i mbun próisis chun ranníocaíocht shuntasach a dhéanamh.

**Aontaigh ar scóip agus coinnigh rian páipéir.** Má shroicheann tú comhaontú le linn do chomhráite leis na cothabhálaithe maidir le scóip do ranníocaíochta, agus, rud atá tábhachtach, cad is féidir a mheas lasmuigh den scóip, cinntigh go scríobhann tú síos é áit éigin go poiblí. Is féidir leis seo a bheith úsáideach chun comhthéacs a thabhairt do chothabhálaithe eile a d'fhéadfadh an obair a athbhreithniú níos déanaí. Go ginearálta, ba cheart go mbeadh an t-eolas seo i doiciméad moladh freisin, má tá an próiseas sin ann, ach tá sé úsáideach go fóill taifid eile a bheith ann.

## Céim 3: Déan an obair

**Ná bíodh eagla ort forcáil.** Bíonn drogall ar roinnt daoine roimh an bhfocal “forc”. Pearsanta, nuair atá mé ag obair ar ranníocaíochtaí foinse oscailte, forcálaim an tionscadal i gcónaí, déanaim na paistí ansin, agus úsáidim an forc go hinmheánach ar feadh tamaill. Tá tú ag déanamh malartaithe idir luas seachadta (do phaiste a úsáid láithreach) agus ualach cothabhála (do fhorc a iompar tríd na huasghráduithe); i mo láithreacha oibre, is minic a sháraíonn an chéad cheann an dara ceann, ag brath ar cé chomh minic a bhíonn tú ag súil le hathruithe suas an sruth a tharraingt isteach. Ligeann forcáil inmheánach duit freisin d'athruithe a thástáil i dtimpeallacht fhíor sula gcuireann tú na paistí isteach suas an sruth. Is minic a aimsím fabhtanna ar an mbealach seo, nó is féidir liom tuairimí earráideacha a cheartú faoin gcaoi a n-oibríonn rud i gcleachtas.

**Oibrigh siar ón toradh sonrach atá uait.** Oibrigh chun meicníocht ghinearálta a aimsiú a chabhraíonn leis an toradh sin a bhaint amach (agus b'fhéidir cinn eile.) Mar shampla, sa phaiste webpack seo ón am atá caite, bhí uaim bealach chun SHA coimite Git a chur in ainm comhad a thógann webpack. In ionad an cás seo a chódú go sainráite, mhol mé bealach chun ligean do bhreiseáin tacaíocht a sholáthar do shealbhóirí áitribh nua patrún comhad-ainm. Lig sé seo dom mo chuid riachtanas a láimhseáil i mbreiseán ar leith, agus is cosúil go raibh sé úsáideach do dhaoine eile thar na blianta.

**Cuir tástálacha leis.** Má d'aimsigh tú fabht i gcód éigin, is dócha go gciallaíonn sé nach raibh tástáil mhaith go leor ann don iompar sin. Cuir tástáil leis a theipeann gan do phaiste agus a n-éiríonn léi le do phaiste. Má tá feidhmiúlacht nua á cur leis agat, cinntigh go bhfuil clúdach maith agat. Beidh na cothabhálaithe freagrach sa deireadh as fabhtanna i do chód, agus is é do jab an t-ualach sin a laghdú an oiread agus is féidir leat. Tarlaíonn sé uaireanta nach bhfuil bonneagar tástála cuí ann chun na tástálacha a theastaíonn uait a chur in iúl. Sa chás sin, déan teagmháil leis na cothabhálaithe chun a dtuairim a iarraidh ar an gcaoi le dul ar aghaidh; is minic go mbeidh siad sásta le níos lú clúdaigh tástála toisc go bhfuil siad ag obair ar réiteach ginearálta a aimsiú chun an gné sin den chód a thástáil.

**Coinnigh gach paiste ar athrú adamhach amháin.** Tá sainmhíniú an “athraithe” oscailte don léirmhíniú anseo. Má tá tú ag obair go fairsing i dtionscadal foinse oscailte agus go bhfuil gné mhór á cur i bhfeidhm agat a théann i bhfeidhm ar go leor ceantar den chód, ba cheart duit gach píosa den chur i bhfeidhm a bhriseadh suas ina phaiste amháin a dhíríonn ar fho-thacar den bhunachar cóid. Oibríonn sé seo is fearr má tá comhthéacs níos leithne d'obair ar eolas agus rianaithe go foirmiúil; níl an bonneagar seo ag gach tionscadal. Is maith liom mo phaistí a choinneáil teoranta chun forchostais comhthéacs an athbhreithneora a íoslaghdú. Mar shampla, agus mé ag obair ar ghné níos mó, d'aithin mé ar dtús athfhachtóiriú amháin (measartha mór) a d'fhéadfainn a dhéanamh a dhéanfadh cur i bhfeidhm na gné níos éasca. Chuir mé paiste amháin isteach don athrú sin, agus ansin paiste amháin don íoschur i bhfeidhm na gné.

**Má tá d'athrú adamhach fós mór, bris suas é ina choimitigh atriallacha.** Sa phaiste samplach deireanach, bhris mé suas ina choimitigh iolracha é chun é a dhéanamh níos éasca le hathbhreithniú agus chun an próiseas smaoinimh a fheiceáil. D'fhéadfainn na coimitigh sin a bhriseadh ina n-iarratais tarraingthe ar leith, ach ba chosúil dom go laghdaíodh sé an t-ualach cognaíoch (do na hathbhreithneoirí) nuair a bhí gach rud in iarratas tarraingthe amháin ar féidir tagairt agus atriall a dhéanamh air. Is féidir leat é a bhriseadh ina iarratais ar leith níos déanaí i gcónaí má tá na coimitigh struchtúrtha ar an mbealach seo.

**Coinnigh athfhachtóiriú chomh híseal agus is féidir.** D'fhéadfadh cathú a bheith ort réimsí eile den chód nach mbaineann go sonrach le do chód a “ghlanadh”. D'fhéadfadh sé a bheith deacair, ach ba cheart duit iarracht a dhéanamh gan géilleadh do na meonta seo. Cuireann aon athfhachtóiriú gan ghá, go háirithe nuair a bhaineann sé le léiteacht nó stíleáil cóid, leis an obair a chaithfidh an t-athbhreithneoir a dhéanamh agus cuireann sé isteach ar theachtaireacht an méid atá tú ag iarraidh a bhaint amach le do phaiste. Laghdaigh athfhachtóiriú go dtí an méid atá riachtanach chun d'athrú a dhéanamh indéanta. Níos déanaí, is féidir leat teacht ar ais agus an t-athfhachtóiriú a dhéanamh más mian leat. Is deis mhaith iad iarratais ar phaistí freisin chun fiafraí de na cothabhálaithe cad é a dtuairim ar athfhachtóiriú den sórt sin amach anseo, rud a ligeann duit tacaíocht luath a fháil.

**Caomhnaigh comhoiriúnacht siar.** Úsáideann go leor daoine tionscadail foinse oscailte agus ní féidir leat a fhios a bheith agat na bealaí ar fad a bhfuil sé á úsáid inniu. Is dócha gur dódh tú ag pointe éigin nuair a d'athraigh leabharlann a hiompar réamhshocraithe nó a dromchla API gan mórleagan a mhéadú. Is céimeanna móra iad mórleaganacha do bhunachar cóid foinse oscailte agus má cheanglaíonn tú d'athrú le heisiúint athraithe briste, méadóidh sé go mór an mhoill sula mbeidh d'athrú ar fáil. Dá bhrí sin, oibrigh chun a chinntiú nach mbriseann rud ar bith a dhéanann tú iompar atá ann cheana.

## Céim 4: Déan an obair eile

**Scríobh doiciméadú maith.** Ba cheart duit doiciméid a scríobh d'aon chumais nua atá á gcur leis an tionscadal agat. Uaireanta bíonn ort alt iomlán nua den doiciméadú a chur leis! Ní dóigh liom go gcaithfidh mé argóint a dhéanamh ar son na mbuntáistí a bhaineann le doiciméadú, ná cé chomh frustrach agus a bhíonn sé nuair atá an doiciméadú go dona ar iarraidh. Más tasc é seo atá deacair duit go háirithe, buille faoi thuairim agam go bhfuil LLManna go maith ag scríobh doiciméad na laethanta seo, agus d'fhéadfaidís a bheith ina n-uirlis mhaith chun achoimre a dhéanamh ar an gcaoi a n-oibríonn gné i bhformáid is éasca a thomhaltas. Níor thriail mé é seo féin go fóill agus scríobhaim an doiciméadú go léir de láimh fós.

**Is doiciméadú iad samplaí freisin.** De ghnáth, bíonn doiciméadú teicniúil do chód foinse oscailte den chineál “tagairt theicniúil”. Ach níl ansin ach cineál amháin doiciméadaithe. Cuireann samplaí blas “conas a dhéanamh” níos mó leis, agus uaireanta is fearr léiriú ná insint. Má tá gné eile á cur leis an gcód agat, ba cheart duit roinnt samplaí a sholáthar ar an gcaoi lena húsáid.

## Céim 5: An líne chríochnaithe

**Déan teagmháil go réamhghníomhach leis na cothabhálaithe.** Úsáid na cainéil agus na naisc sin a bhunaigh tú i gCéim 2 más athrú níos mó é. B'fhéidir go mbeidh na cothabhálaithe ag iarraidh d'athrú a phlé go foirmiúil mar chuid dá bpróisis féin, agus cabhróidh rabhadh uait go bhfuil do phaiste réidh le hathbhreithniú leo a mbuntáiste a oibriú amach. Le haghaidh athruithe níos lú, ní dhéanaim é seo de ghnáth, mar sílim go bhfuil sé rud beag corraitheach cothabhálaithe a phingeáil faoi rud a cuireadh in iúl dóibh cheana féin tríd an iarratas paiste féin.

**Seiceáil isteach go múinte go tréimhsiúil chun infheictheacht a ardú.** Má bhíonn deacracht agam aon súile a fháil ar iarratas ar phaiste, is gnách liom coicís nó seachtain a fhanacht agus ansin roinnt cothabhálaithe a phingeáil go cineálta agus a iarraidh orthu súil a chaitheamh ar an bpaiste, nó an bhfuil aon rud eile ba cheart dom a dhéanamh. Mura n-oibríonn sé sin an chéad uair, déanfaidh mé arís é i gceann seachtaine eile nó mar sin. Má théann mí nó mar sin thart, tosóidh mé ag bheith níos cruthaithí agus féachaim an féidir liom teacht orthu ar chainéal sóisialta poiblí cuí eile. Bí múinte i gcónaí, agus gan a bheith brúidiúil go deimhin; cé go gceapann tú go bhfuil tú ag cabhrú leis an tionscadal, tá tú ag tógáil ama agus airde na gcothabhálaithe freisin.

**Chomh luath agus a fhaigheann tú aird ó na cothabhálaithe, léim i mbun gnímh.** Go háirithe le haghaidh iarratas níos mó, má fhaigheann tú céad athbhreithniú ar do chód, déan iarracht freagra a thabhairt ar aiseolas laistigh de lá nó mar sin. Coinníonn sé seo comhrá an phaiste measartha úr do gach duine. Chaith an cothabhálaí am ag tógáil comhthéacs ar d'obair trí do chód a athbhreithniú agus de réir mo thaithí, tá meas acu ar obair leantach thapa ar bhreathnuithe. Is féidir é seo a bheith deacair a chothromú ag brath ar do ghealltanais oibre féin. Déanaim iarracht ionchais a leagan síos nuair atá paiste sna céimeanna deiridh, gur chóir dom am oibre a bheith curtha i leataobh agam mar chosaint.

## Céim 6: Ceangail suas é

**Má tá sé déanta agat anseo, glacadh le do phaiste!** Bíonn mothú iontach (faoisimh?) i gcónaí ann nuair a fheiceann tú an cumasc sin críochnaithe go rathúil. Ní tharlaíonn sé seo i gcónaí—tá roinnt iarratas tarraingthe agam atá ina suí le blianta ag bailiú sruthán de thráchtanna brónacha “+1”. Mar ranníocóir pragmatach, ní mór an scéal é seo, mar is minic go léiríonn sé go bhfuil ráta íseal éabhlóide ag an gcód agus mar sin níl an oiread sin oibre i gceist chun do fhorc féin a chothabháil.

**Gabh buíochas leis na cothabhálaithe a d'athbhreithnigh do chód.** Is minic gur tasc gan bhuíochas é a bheith i do chothabhálaí, mar sin sílim go dtéann buíochas dílis i bhfad. Foghlaimím go leor go minic ó athbhreithnithe cóid le cothabhálaithe foinse oscailte, agus féachaim air sin mar bhronntanas. Is féidir leat buíochas a fhágáil ar chomhrá do phaiste, nó teagmháil dhíreach a dhéanamh, cibé acu is cuí ag féachaint ar do chumarsáid roimhe seo leo.

**Laghdaigh do bhuntosca bus.** Ar thosaigh tú ag obair ar shraith níos faide de ghnéithe gaolmhara? Más ea, cinntigh go ndoiciméadaíonn tú go soiléir cad iad na chéad chéimeanna eile don obair áit éigin. D'fhéadfadh a lán rudaí tarlú. D'fhéadfá a bheith rannpháirteach i ngealltanais oibre eile a thógann do aird go léir, d'fhéadfaí tú a scaoileadh saor ón obair, d'fhéadfadh do chuideachta stopadh de bheith ag úsáid na mbogearraí a phaisteáil tú ar fad. Fós féin, d'fhéadfadh duine éigin teacht níos déanaí chun an méid a thosaigh tú a chríochnú. Ba cheart go mbeadh sé indéanta é sin a dhéanamh gan do rannpháirtíocht.

**Tabhair do phaistí ar ais go hinmheánach.** Má bhí tú ag obair ar fhorc príobháideach den chód, oibrigh chun d'athruithe a thabhairt ar ais isteach i d'fhorc. B'fhéidir gur éirigh leat fiú stop a chur le d'fhorc a úsáid go hiomlán!
