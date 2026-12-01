# Dokokin injiniyanci marasa rubutu a Stedi

Wannan takarda tana tattara ginshikan al'adar injiniyanci ta Stedi. Sakamakon bin wannan tsari, wani lokaci ci gaban samfur na iya tsayawa cak. Aikin kansa na iya zama mai gajiyarwa da bacin rai. Ci gaba na iya daukar lokaci sau da yawa fiye da yadda zai dauka ta wasu hanyoyi.

Wannan tasiri na gajeren lokaci ne, ba shi da muhimmanci, kuma a karshe bai da amfani. Tsarin ya dace da burinmu na dogon lokaci; babu abin da ya fi muhimmanci kamar kiyaye matsayi mai girma a wadannan fannoni.

Wannan shi ne bambancin ka'idoji da fifiko na kai: ka'idoji su ne abin da kake yi duk tsadar da za ta biyo baya - duk sauran abubuwa fifiko ne kawai.

### Muhimman akidu

* A rage wahalar aiki ta dogon lokaci.

* A kawar da barna.

### Hanyoyin aiki

Wadannan hanyoyin aiki su ne mafi karancin abin da ake tsammani daga dukkan tawagogi:

* Tsaro shi ne aiki na farko (job zero).

  * Babu abin da ya fi muhimmanci kamar kare tsarukanmu.

* A ba da fifiko ga on-call.

  * A aiwatar da faɗakarwa da kararrawa (alerting da alarming) masu zurfi kuma masu amfani.

  * Ana sa ran matsayin farko na faɗakarwa da kararrawa ya zama sifili.

  * A ba da fifiko ga aikin rage musabbabin kiran waya (pages) sama da komai sai dai tsaro.

* A bayyana dukkan kayayyakin more rayuwa (infrastructure) a matsayin lamba (code).

  * A bayyana dukkan kayayyakin more rayuwa na production a matsayin lamba, daga hanyoyin gini da turawa (build da deployment pipelines) zuwa allunan aiki (operational dashboards).

  * A sarrafa sabunta dogaro (dependencies) da turawa zuwa production ta atomatik.

  * A kiyaye dukkan dogaro a sabunta a duk wuraren ajiya (repositories) wadanda ba a adana su ba.

  * Ana iya sabunta dogaro daya bayan daya ko a gungu, a lokaci guda ko tare da jinkiri (saboda tsaro ko saukin aiki), amma dole ne tsarin ya zama na atomatik.

* A bincika ma'aunan hidima, lokutan gini, da kudaden kayayyakin more rayuwa.

  * A duba ma'aunan hidima, lokutan gini, da kudaden kayayyakin more rayuwa (na kowace bukata da jimillar kashewa).

  * Manufar ba ita ce a rage wadannan ma'aunai matuka ta hanyar zuba jari mara iyaka wanda riba ke raguwa ba, sai dai a bankado kurakuran tsari ko aiwatarwa da ke haifar da barna maras amfani.

* A kawo ciwo gaba.

  * Idan makomar wata hidima ta tabbata (wato, idan ta kai ko za ta kusa kai GA), a kawo gaba matsalolin fasaha da ke kara wahala da lokaci (misali, canje-canje marasa dacewa da baya; manyan kasawar tsarin gini).

### Hanyoyin aiki na hanyoyin aiki

'Mafi kokari' ba shi da tasiri - da 'mafi kokari' ya wadatar, da komai ya riga ya kasance a wurinsa!

Maimakon haka, a aiwatar da hanyoyin ci gaba da ingantawa - gaba daya: matakan kariya da/ko matakan ganowa duk inda zai yiwu, tare da tsarin nazarin tushen dalili (root cause analysis) ga duk wani banda.

## Zaben sassa

A yakin da muke yi da rashin tsari (entropy), muna amfani da wannan tsarin fifiko ga nau'ikan sassa:

* Kayayyakin farko na 'serverless' wadanda ake gudanar da su.

  * A yi amfani da kayayyakin farko da ake gudanarwa, na serverless (wato 'farashi bisa amfani da kusan babu bukatar tsara karfin aiki'), duk inda zai yiwu, ko da a kan asarar wasu ayyuka.

  * A cikin zabin hidimomin da ake gudanarwa, a yi amfani da kayan farko mafi girman matsayi da ya dace da wata bukata.

* Dakunan karatu na bude tushe (open source) da ma'aunai bude.

  * Idan ba a sami hidimar da ake gudanarwa da ta dace ba, a yi amfani da dakunan karatu na bude tushe kuma a rungumi ma'aunai bude duk inda zai yiwu.

* Namu lambar da tsarin mu.

  * Idan an kare duk sauran zabi, mu gina da kanmu.

### Tsarin zaben tushen sassa

* A fifita hadaddiyar tarin sassa maimakon zaben mafi kyau a kowane fanni, ko da akwai wasu zabi masu burgewa ko shahara.

* Wajen zaben tarin sassa, a zuba jari a tsarin muhalli masu ci gaba da bunkasa (continuously-compounding ecosystems) da kungiyoyi masu saurin ci gaba suka gina, wadanda ra'ayinsu ya dace da na Stedi. Tsarin muhalli na yanzu sun hada da AWS (kayayyakin more rayuwa) da GitHub (sarrafa tushe, gini, da turawa).

* A shigar da sabbin tsarin muhalli a wani bayyanannen iyaka (misali, GitHub don sarrafa tushe, gini, da turawa na lamba; AWS don gudanar da lambar), ba a tsakiyar tsari ba. Misali, ba za mu yi amfani da ma'ajiyar bayanai da aka ajiye a PlanetScale a cikin tsarin baya (backend) wanda sauran sa duk na AWS ne ba.

## Sake gina abubuwa (Refactors)

Sau da yawa muna gano hanyoyin gina wani abu da suka fi dacewa (wato, sun fi dacewa bisa tsarin da aka lissafa a sama) bayan mun fara, ko bayan mun gama. Misali, za mu iya farawa da rubuta namu lambar, sai daga baya mu fahimci cewa abin da muka rubuta yana kama da wani dakin karatu na bude tushe.

Idan sake ginin:

* zai kara sauki da lokaci, za mu jira har sai ya sauka.

* zai kara wahala da lokaci, za mu yi shi ba tare da jinkiri ba.

Gaba daya, tsarin yin la'akari da sake gini shi ne a tambaya: idan za mu sake farawa yau da sanin duk abin da muka sani yanzu, shin za mu gina shi ta wannan sabuwar hanyar da muke tunani? Idan eh, shin zai kara sauki ko wahala da lokaci? Idan za ku gina shi ta sabuwar hanyar kuma zai kara wahala da lokaci, ku yi shi yanzu.

Wannan ya ce, manyan kaura na gefe (large-scale lateral migrations - daukowa da komawa wanda ke haifar da irin kwarewar abokin ciniki daya) suna da tsada sosai. Muna kokarin guje musu idan zai yiwu.


## Sadarwa


### Tattauna sasantawa (tradeoffs)

Kamar duk hanyoyin gina manhaja, hanyar Stedi tana tare da sasantawa da yawa - ciki har da, amma ba'a iyakance ga:

* Hidimomin da ake gudanarwa, dakunan karatu na bude tushe, da ma'aunai bude sau da yawa suna da tsananin wahalar koya da rashin kyakkyawan bayani; sau da yawa ba su da sassauci kuma ba su da wasu ayyuka.

* Hidimomin da ake gudanarwa sun fi wahalar gwadawa, sun fi jinkirin maimaitawa, kuma sun fi wahalar gano matsala; suna da tsada kuma tsare-tsarensu na gaba ba a iya hasashe.

* Kula da kayayyakin more rayuwa a matsayin lamba abu ne mai gajiyarwa da ciwo.

* Sabunta dogaro ta atomatik yana janye hankali kuma yana da saukin kuskure.

Wadannan sasantawa daya za su sake fitowa kullum; lissafa su a kowane mataki yana janye hankali kuma yana karya zuciya. Maimakon haka, a mayar da hankalin tattaunawa kan rage su. Misali:

* "Da yake wannan hidimar da ake gudanarwa za ta yi wahalar gwajin unit. Mu yi shiri kan yadda za mu iya turawa da kwarin gwiwa."

* "Tun da zagayen ra'ayi/martani na turawa zuwa cloud ya fi na ci gaban gida jinkiri, ya kamata mu zuba jari a kayan aiki don kara sauri."

* "Bayanin wannan dakin karatu na AWS bai da yawa kuma ya tsufa, don haka mu tabbatar mun bayar da gudummawa da wuri kuma akai-akai kafin mu rasa fahimtar abin."

* "Wannan hidimar AWS ba ta goyon bayan wannan fasalin da za mu bukata nan gaba, don haka mu shirya taro da AWS PM mu ga ko yana cikin tsarinsu kafin mu gina shi da kanmu."

### Tattauna tarnaki

Fasaha tana sauyawa cikin sauri. Duk fasali da ayyukan da muke amfani da su yau sun kasance ba su wanzu a wani lokaci; fasali da ayyukan da ba su wanzu yau na iya wanzuwa gobe. Mafi muhimmanci, fasali da ayyukan da kake tunanin ba su wanzu yau na iya riga sun wanzu.

Idan ka gamu da tarnaki ko wata hanya da ta bayyana a rufe - misali, idan ya bayyana cewa wata hidimar da ake gudanarwa ko dakin karatu ba ta iya yin wani abu - ka bambanta tsakanin lokacin da ka tabbatar da cewa ba a goyi bayan wani abu ba, da lokacin da ka kare dabarun da ka yi tunani amma ba ka tabbatar ba cewa ba zai yiwu ba.

Ma'ana: 'Rashin shaida' ba 'shaidar rashi' ba ne. Hukunce-hukuncen karya na rashin yiwuwar abu suna da tsada sosai a gare mu, musamman saboda hukuncin karya a wani kusurwa na Stedi yana yaduwa zuwa dukkan Stedi.

Abu yana zama tabbatacce idan za ka iya bayar da hanyar haɗi zuwa takardun asali da ke tabbatar da cewa ba zai yiwu ba.

* Abin karba: "Lambda ba za ta iya gudana fiye da mintuna 15 ba - duba takardun bayani: Function timeout - dakika 900 (mintuna 15)."

* Abin da ba a karba ba: "X-ray ba ta goyon bayan cross-account traces [babu hujja]."

Idan ka gwada abubuwa da yawa amma ba ka iya sa ya yi aiki ba, wannan ba tabbaci ba ne.

* Abin karba: "Ban iya kulle wannan albarkatu na AWS ta hanyar role mai iyakar tenant ba. Ga abin da na gwada..."

* Abin da ba a karba ba: "Samun damar IAM mai iyakar tenant ba zai yi aiki a wannan ba."

Idan ka gwada abubuwa da yawa kuma ba ka iya sa wani abu ya yi aiki ba, ka rubuta a wani wuri: "Ban iya sa wannan ya yi aiki ba, kuma ra'ayoyi/lokaci na kusa karewa. Ga abin da na gwada..." Hanya mafi sauri ta rasa sahihanci a nan ita ce a bayyana ta karya da iko cewa wani abu ba zai yiwu ba ba tare da an yi aikin da zai goyi bayansa ba.

A daya bangaren, idan ka ga an bayyana wani abu a matsayin ba zai yiwu ba ba tare da takardun da ke goyon bayansa ba, ka nemi takardun. Idan ka ga haka na faruwa kuma ba ka nemi aikin da zai goyi bayansa ba, ka rage mana matsayin tsauraran bincike na fasaha.

### Sadarwa ta rubutu

Ma'aunin mu na "A rubuta abubuwa masu muhimmanci" ba ya nufin "a rubuta ayyukan da aka riga aka yi".

Mafi muhimmin aikin rubutu shi ne zama kayan tunani. Hakan yana nuna cewa rubutu ya kamata kusan kullum ya riga aiki, musamman a ci gaban manhaja.

Paul Graham ya bayyana wannan da kyau a wata makala wadda na dauko wasu sassa daga ciki a kasa:

"Rubuta game da wani abu, ko da abin da ka sani sosai, yawanci yana nuna maka cewa ba ka san shi kamar yadda ka dauka ba. Mayar da ra'ayoyi zuwa kalmomi gwaji ne mai tsanani.

Da zarar ka buga wani abu, al'ada ce a dauka cewa duk abin da ka rubuta shi ne abin da ka yi tunani kafin ka rubuta. Wadannan ra'ayoyinka ne, kuma yanzu ka bayyana su. Amma ka san cewa wannan ba gaskiya ba ne.

Ba kawai wajibcin sanya ra'ayoyinka cikin kalmomi na musamman ne ya sa rubutu ya zama mai tsauri ba. Ainihin gwajin shi ne karanta abin da ka rubuta. Dole ne ka yi kamar kai mai karatu ne tsaka-tsaki wanda bai san abin da ke cikin kanka ba, sai abin da ka rubuta kawai.

Wataƙila akwai mutanen da tunaninsu ya cika sosai har yana gudana kai tsaye zuwa kalmomi. Amma ban taba sanin wani da zai iya haka ba, kuma idan na hadu da wanda ya ce zai iya, zai zama shaidar iyakokinsa maimakon kwarewarsa. Hakika, wannan sananne ne a fina-finai: mutumin da ke ikirarin yana da shiri na yin wani abu mai wahala, kuma idan aka kara tambayarsa, sai ya buga kansa ya ce "Duk yana nan a sama." Duk wanda ke kallon fim din ya san ma'anar hakan. Mafi kyau, shirin yana da rauni kuma bai cika ba. Mai yiwuwa akwai wani aibi da ba a gano ba wanda ke warware shi gaba daya.

A fannoni da aka ayyana daidai, yana yiwuwa a samar da cikakkun ra'ayoyi a kai. Mutane na iya buga chess a kansu, misali. Kuma masana lissafi na iya yin wani adadin lissafi a kansu, ko da yake ba su ji tabbas game da hujja da ta wuce wani tsayi ba sai sun rubuta ta. Amma wannan yana yiwuwa ne kawai da ra'ayoyin da za ka iya bayyana su a harshen ka'ida.

Dalilin da ya sa na dauki dogon lokaci ina tabbatar da wannan batu mai bayyana ne shi ne yana kai ga wani wanda mutane da yawa za su ga abin mamaki. Idan rubuta ra'ayoyinka kullum yana sa su zama masu daidaito da cikawa, to babu wanda bai rubuta game da wani batu ba da ke da cikakkun ra'ayoyi game da shi. Kuma wanda bai taba rubutu ba bai da cikakkun ra'ayoyi game da wani abu mai muhimmanci.

A gare su yana jin kamar suna da, musamman idan ba su saba duba tunaninsu da idon basira ba. Ra'ayoyi na iya jin cikakku. Sai lokacin da ka yi kokarin sanya su cikin kalmomi ne za ka gano cewa ba haka ba ne. Don haka idan ba ka taba gwada ra'ayoyinka da wannan gwaji ba, ba kawai ba za ka taba samun cikakkun ra'ayoyi ba, amma ba za ka gane hakan ba.

Mayar da ra'ayoyi zuwa kalmomi tabbas ba tabbacin cewa za su zama daidai ba. Nesa ba kusa ba. Amma ko da yake ba isasshen sharadi ba ne, sharadi ne wajibi."

Rubuta takarda (doc) ba abin yi kawai don cika ka'ida ba ne, kuma neman wani ya rubuta takarda kan wani abu ba hukunci ba ne ko hanyar sarrafawa. Rubuta takarda hanya ce ta:

* bayyana bukatu da zato, da

* samar da kwakkwaran tunani da ke fitowa daga wadannan bukatu da zato.

Ba tare da wannan mataki ba, manhajarmu ba ta da kwarin gwiwar isar da sakamakon da muke so a dogon lokaci.

Ka lura cewa takarda ba lallai ne ta zama a siffar rubutaccen magana ba - a wasu lokuta, kyakkyawan tsarin takarda zai iya zama shawarar bayanin API da jerin abubuwa na takura, ka'idoji, ko bukatu. Manufar takarda ita ce ta ba tunaninka siffa kuma ta raba shi da wasu.

A matsayin tunani na karshe, ba kowa ne ke bukatar rubuta takardu a nan ba. Wasu mutane suna son aiwatarwa kawai, kuma akwai isasshen wuri ga hakan ma - amma idan kana son aiwatarwa kawai, za ka aiwatar ne da shirin, tsarin gini, ko aiwatarwa da aka bayyana a takardar wani. Fannin mu yana da sarkakiya sosai, kuma burinmu yana da girma da yawa don a gina manhaja ba tare da tsari ba.
