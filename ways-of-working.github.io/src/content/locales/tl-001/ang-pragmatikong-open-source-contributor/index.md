# Ang Pragmatikong Open Source Contributor

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Hinango at inedit para magtuon sa pangunahing punto.

Nilalaman:

* Hakbang 0: Kausapin ang legal
* Hakbang 1: Alamin ang kalagayan
* Hakbang 2: Kunin ang suporta ng mga maintainer
* Hakbang 3: Gawin ang trabaho
* Hakbang 4: Gawin ang iba pang trabaho
* Hakbang 5: Linya ng tapusan
* Hakbang 6: Tapusin nang maayos

Minsan pakiramdam ko ay umiiwas ang mga programmer na may suweldo sa pag-aayos o pagpapalawak ng open source code dahil sa kombinasyon ng mga sumusunod:

* Hindi nila inaakalang bahagi ito ng kanilang trabaho.

* Hindi rin ito inaakala ng kanilang employer na bahagi ng trabaho, at/o walang kinakailangang legal na imprastraktura at kagustuhan.

* Nadismaya sila noon sa mga patch request na tinanggihan o hindi pinansin.

* Nag-aalala sila sa oras na kailangan para sa buong proseso.

Mauunawaan ang mga hadlang na ito at nais kong alisin ang mga ito. Sa mas malawak na pagtingin, may dalawa akong layunin sa gabay na ito.

Una, umaasa akong mahihikayat ang pagpapalago ng nakabahaging kaalaman na kinakatawan ng open source software. Lalo na kung nagtatrabaho ka sa mas malalaking kapaligiran o maaga mong ginagamit ang mga promising na bagong teknolohiya, malaki ang pagkakataon mong makakita ng mga isyu at lugar na maaaring pagbutihin para sa kapakinabangan ng lahat.

Pangalawa, layunin kong magbigay ng playbook kung paano matagumpay na gawin ang ganitong uri ng trabaho at itakda ang inaasahan kung ano ang maaasahan mo at ano ang aasahan sa iyo. Nakapag-ambag na ako sa maraming proyekto sa paglipas ng mga taon, kadalasan sa pamamagitan ng paghahanap ng code na lumulutas sa 95% ng problema ko at pag-aambag pabalik ng natitirang 5%. Mas malawak din ang naging trabaho ko sa iisang open source community, ang OpenStack, kung saan karaniwan ang mga pampublikong kontribusyon at ang distributed na koordinasyon.


## Hakbang 0: Kausapin ang legal

**Bago ang lahat, kumuha ng pahintulot mula sa legal department ninyo.** Kahit nag-aambag ka sa proyektong walang Contributor License Agreement (CLA), may tungkulin kang tiyaking hindi ka nagdaragdag ng panganib sa kumpanya mo o sa sarili mo. Sa isang mainam na sitwasyon, ang usapang ito ay nagreresulta sa pahintulot na pumirma sa anumang nasuring CLA; ang Company CLA (CCLA), kung sinusuportahan ng proyekto, ay nagbibigay-daan sa sariling pagproseso ng mga lisensya para sa mga bagong miyembro ng koponan mo, at mas matibay sa hinaharap kaysa sa mga indibidwal na CLA na nakatali sa iisang empleyado.

Maaari itong maging mahirap, ngunit sa karanasan ko ay laban lamang ito ng oras. Maaaring kailanganin mo ng pasensya para ipaliwanag sa lahat ng stakeholder ang business case ng pag-aambag pabalik sa open source, at ang anumang posibleng panganib. Karaniwan kong ginagamit ang sumusunod na argumento:

* Kasalukuyan nating ginagamit ang open source system X, at nagbibigay ito ng halaga sa negosyo sa pamamagitan ng mga kakayahan at kahusayan sa gastos, ibig sabihin, karaniwan itong libre—“as in beer.”

* Gayunman, hindi nito kayang tugunan ang ilang bagong gamit sa negosyo nang walang pagbabago.

* Maliit ang pagsisikap sa pagbabago kumpara sa paghahanap ng paraan para lampasan ang limitasyon.

* Hindi natin kailangang ilantad, at hindi natin ilalantad, ang proprietary code.

* Ang pribadong pag-aangkop ng code (forking) ay nagdadala ng pangmatagalang pasanin sa maintenance at nagdaragdag ng panganib. Malamang na babaguhin ang X sa hinaharap sa paraang mangangailangan ng malaking pagbabago sa ating mga pag-aangkop, at hahadlang sa atin sa pagsasagawa ng mga security upgrade.

* Ang pampublikong pag-aangkop ng code ay nagpapababa ng panganib na ito at (lalo na kung kilala ang X sa industriya) maaari pang makaakit ng bagong talento dahil sa mas mataas na visibility ng kumpanya.

* Kaya ang pag-aambag sa X ay para sa pinakamabuting interes ng negosyo.

**Hindi ko pa nakitang pumalya ang argumentong ito kung sapat ang motibasyon.** Ngunit tiyak na may mga eksepsiyon. Tandaan na hindi ka nakikipagtalo para aktuwal na gawin ang trabaho o tantiyahin ang oras na kakailanganin o ang return on investment; nagsusumite ka ng kaso para sa opsyon. Gayunman, dapat handa kang magbigay ng konkretong halimbawa ng uri ng mga kontribusyong maaari mong gawin.

## Hakbang 1: Alamin ang kalagayan

**Madalas kong makitang nilalaktawan ng mga developer ang hakbang na ito at dumideretso sa pagsusumite ng patch.** Maaari itong magdulot ng pagkadismaya sa iyo at sa mga maintainer. Ang mabilis na pagsusuri sa anumang itinakdang proseso ng kontribusyon at ang pag-iisip mula sa pananaw ng mga maintainer ay madalas na nakakaiwas sa mga ganitong problema.

**Ano ang proseso ng kontribusyon?** Kailangan mo bang pumirma muna ng CLA? Tinatanggap ba ang mga pull request sa repo? May makikita ka bang mga halimbawa ng kontribusyon mula sa labas? Paano tumugon ang mga maintainer sa kahilingan para sa kontribusyon? May matututuhan ka ba rito?

**Gaano kaaktibo ang mga maintainer?** Sinusuri ba nila ang mga patch araw-araw, o tila paminsan-minsan lang? May mapapansin ka bang pattern kung paano at kailan sila tumutugon sa mga tanong? May shared maintainer model ba o iisa ang may-ari? Kung shared, sino ang tila pinakaaktibo kamakailan?

**Gaano katagal ito realistikong aabutin?** Gaano katagal mula sa pagbubukas ng pull request hanggang sa pag-merge nito? Gaano nito ay paghihintay sa may-akda ng patch at gaano ang puna mula sa mga maintainer? Ilang patch ang sa palagay mo ay kakailanganin mo, at kailangan bang gawin ang mga ito nang sunud-sunod? Mula rito, karaniwan kang makakakuha ng tantiya, ngunit mayroon din akong heuristic: asahan ang dalawang linggo hanggang isang buwan para mapasok ang isang bugfix, at tatlong buwan hanggang isang taon para sa malaking trabaho sa feature. Malaki ang nakasalalay dito sa dami ng atensyong ibibigay mo sa pag-aalaga ng proseso.

## Hakbang 2: Kunin ang suporta ng mga maintainer

**Para sa maliliit na pagbabago, karaniwan mong malalaktawan ang hakbang na ito.** Ngunit kung nag-iisip kang gumawa ng anumang malaking pagbabago sa codebase, ang paglalaan ng oras dito ay magpapagaan sa buong proseso. Ang layunin mo ay makahanap ng kahit isang maintainer na tutulong na mag-champion ng pagbabago mo.

**Puntahan ang mga maintainer kung nasaan sila.** May Slack channel ba silang ginagamit para i-coordinate ang mga pagbabago at magbahagi ng impormasyon? May dalawang-linggang special interest group (SIG) meeting? May mailing list? Alamin ang gusto nilang paraan ng komunikasyon at saka ipakilala ang sarili mo. Magbigay ng kaunting background kung sino ka, bakit ka interesadong mag-ambag sa proyekto, at anong problema ang sinusubukan mong lutasin.

**Sundin ang pormal na proseso ng panukala.** Kung gumagamit ang proyekto ng sistema ng panukala (hal., ang Kubernetes Enhancement Proposal [KEP]), alamin kung paano magsumite ng panukala. Maaari mong kausapin ang mga maintainer bago gumawa ng panukala, o abisuhan sila pagkatapos mong isumite ito. Naniniwala pa rin akong mahalaga rito ang “warm handoff”, ang personal na pakikipag-ugnayan sa mga maintainer upang ipaalam na bukas ka sa talakayan at seryoso kang magsimula sa proseso ng malaking kontribusyon.

**Magkasundo sa saklaw at magtago ng talaan.** Kung sa mga usapan ninyo ng mga maintainer ay nagkasundo kayo sa saklaw ng kontribusyon mo, at, higit sa lahat, kung ano ang ituturing na labas sa saklaw, tiyaking isulat ito sa isang lugar na pampubliko. Makakatulong ito para magbigay ng konteksto sa ibang maintainer na maaaring magsuri ng trabaho sa hinaharap. Karaniwan, dapat ding nasa dokumento ng panukala ang impormasyong ito, kung may ganoong proseso, ngunit kapaki-pakinabang pa rin ang iba pang talaan.

## Hakbang 3: Gawin ang trabaho

**Huwag matakot mag-fork.** May mga taong nangingilag sa salitang “fork.” Personal, kapag gumagawa ako ng mga kontribusyon sa open source, lagi kong fi-fork ang proyekto, ginagawa ang mga patch doon, at ginagamit ang fork sa loob ng ilang panahon. May trade-off ka sa pagitan ng bilis ng paghahatid (agad na paggamit ng patch mo) at pasanin sa maintenance (pagdadala ng fork mo sa mga upgrade); sa mga pinagtatrabahuhan ko, kadalasang mas matimbang ang una kaysa sa huli, depende sa kung gaano kadalas mong inaasahang kukuha ng mga pagbabago mula sa upstream. Ang panloob na pag-fork ay nagbibigay-daan din para masubok nang husto ang mga pagbabago mo sa totoong kapaligiran bago mo isumite ang mga patch sa upstream. Madalas akong makakita ng mga bug sa ganitong paraan, o maitama ang maling akala ko kung paano gumagana ang isang bagay sa praktika.

**Magtrabaho nang pabalik mula sa partikular na nais mong resulta.** Maghanap ng generic na mekanismo na tutulong makamit ang resultang iyon (at marahil ng iba pa.) Halimbawa, sa lumang webpack patch na ito, ang gusto ko ay paraan para maglagay ng Git commit SHA sa pangalan ng mga file na binuo ng webpack. Sa halip na i-code nang tahasan ang kasong ito, nagmungkahi ako ng paraan para makapagbigay ang mga plugin ng suporta sa mga bagong placeholder ng filename pattern. Nagawa kong asikasuhin ang pangangailangan ko sa hiwalay na plugin, at tila naging kapaki-pakinabang din ito sa iba sa paglipas ng mga taon.

**Magdagdag ng mga test.** Kung nakakita ka ng bug sa isang code, malamang na walang sapat na test para sa asal na iyon. Magdagdag ng test na pumapalya kung wala ang patch mo at pumapasa kung mayroon. Kung nagdaragdag ka ng bagong functionality, tiyaking mahusay ang coverage. Ang mga maintainer ang sa huli ay mananagot sa mga bug sa code mo, at trabaho mong bawasan ang pasaning iyon hangga't kaya mo. Minsan, walang angkop na test infrastructure para ipahayag ang mga test na kailangan mo. Sa ganoong kaso, lapitan ang mga maintainer at tanungin ang opinyon nila kung paano magpapatuloy; madalas, tatanggapin nila ang mas kaunting test coverage dahil gumagawa sila ng generic na solusyon para sa pagsubok sa aspetong iyon ng code.

**Gawing isang atomic na pagbabago ang bawat patch.** Bukas sa interpretasyon ang kahulugan ng “pagbabago” dito. Kung malawak ang trabaho mo sa isang open source project at may malaking feature kang ipinapatupad na sumasaklaw sa maraming bahagi ng code, marahil dapat mong hatiin ang bawat piraso ng implementasyon sa isang patch na tumutok sa bahagi lamang ng codebase. Pinakamabisa ito kung kilala at pormal na sinusubaybayan ang mas malawak na konteksto ng trabaho mo; hindi lahat ng proyekto ay may ganitong imprastraktura. Gusto kong panatilihing maliit ang saklaw ng mga patch ko para mabawasan ang context overhead ng reviewer. Halimbawa, noong gumagawa ako ng mas malaking feature, una akong naghanap ng isang (medyo malaking) refactor na magpapadali sa pagpapatupad ng feature. Nagsumite ako ng isang patch para sa pagbabagong iyon, at saka isa pang patch para sa minimal na implementasyon ng feature.

**Kung malaki pa rin ang atomic mong pagbabago, hatiin ito sa paulit-ulit na mga commit.** Sa huling halimbawang patch, hinati ko ito sa ilang commit para mas madaling suriin at makita ang takbo ng pag-iisip. Maaari ko sanang hinati ang mga commit na iyon sa magkakahiwalay na pull request, ngunit sa palagay ko ay nabawasan ang cognitive overhead (para sa mga reviewer) kapag nasa iisang pull request ang lahat na maaaring pagsangguniran at paulit-ulit na pagbutihin. Maaari mo itong laging hatiin sa magkakahiwalay na request sa kalaunan kung ganito ang pagkakaayos ng mga commit mo.

**Panatilihing minimal ang refactoring.** Maaaring matukso kang “linisin” ang ibang bahagi ng code na hindi tiyak na kaugnay ng code mo. Mahirap ito, ngunit dapat mong subukang huwag sundin ang udyok na ito. Ang anumang hindi kinakailangang refactoring, lalo na kung tungkol sa readability o styling ng code, ay nagdaragdag sa trabaho ng reviewer at nagagambala ang mensahe ng talagang sinusubukan mong makamit sa patch mo. Bawasan ang refactoring sa kung ano lamang ang kinakailangan para maging posible ang pagbabago mo. Sa kalaunan, maaari kang bumalik at gawin ang refactor kung nais mo. Magandang pagkakataon din ang mga patch request para itanong sa mga maintainer kung ano ang magiging pakiramdam nila sa ganoong refactor sa hinaharap, para makakuha ka ng maagang suporta.

**Panatilihin ang backwards-compatibility.** Malawakang ginagamit ang mga open source project at hindi mo alam ang lahat ng paraan ng paggamit nito ngayon. Malamang na naranasan mo na noon na nabago ng isang library ang default na asal o API surface nito nang walang major version bump. Malalaking hakbang ang mga major version para sa isang open source codebase, at kung itatali mo ang pagbabago mo sa isang breaking-change release, lubhang tataas ang latency bago maging available ang pagbabago mo. Kaya, tiyaking hindi masisira ng anumang gagawin mo ang umiiral na asal.

## Hakbang 4: Gawin ang iba pang trabaho

**Sumulat ng mahusay na dokumentasyon.** Dapat kang sumulat ng docs para sa anumang bagong kakayahang idinaragdag mo sa proyekto. Minsan kailangan mong magdagdag ng buong bagong seksyon ng dokumentasyon! Sa tingin ko ay hindi ko na kailangang ipaliwanag ang mga benepisyo ng dokumentasyon, at kung gaano nakakadismaya kapag lubhang kulang ito. Kung partikular na mahirap sa iyo ang gawaing ito, hula ko ay medyo mahusay na ang mga LLM ngayon sa pagsulat ng docs, at maaaring maging magandang kasangkapan sa pagbubuod kung paano gumagana ang isang feature sa mas madaling gamiting anyo. Hindi ko pa ito nasusubukan at isinusulat ko pa rin nang mano-mano ang lahat ng dokumentasyon.

**Dokumentasyon din ang mga halimbawa.** Karaniwan, ang teknikal na dokumentasyon para sa open source code ay uri ng “technical reference.” Ngunit isa lamang iyon sa mga uri ng dokumentasyon. Ang mga halimbawa ay nagdaragdag ng lasa ng “how to,” at minsan mas mabuti talagang ipakita kaysa sabihin. Kung nagdaragdag ka ng isa pang feature sa code, dapat kang magbigay ng ilang halimbawa kung paano ito gamitin.

## Hakbang 5: Linya ng tapusan

**Aktibong lapitan ang mga maintainer.** Gamitin ang mga channel at koneksyong itinatag mo sa Hakbang 2 kung malaking pagbabago ito. Maaaring nais ng mga maintainer na talakayin nang pormal ang pagbabago mo bilang bahagi ng sarili nilang proseso, at ang pagbibigay sa kanila ng abiso na handa nang suriin ang patch mo ay makakatulong sa kanilang magpasya kung paano ito uunahin. Para sa mas maliliit na pagbabago, karaniwan kong hindi ito ginagawa, dahil sa tingin ko ay medyo nakakainis na i-ping ang mga maintainer para sa bagay na naabisuhan na sila mismo sa pamamagitan ng patch request.

**Magalang na mag-check in paminsan-minsan para makita ang patch.** Kung nahihirapan akong mapansin ang isang patch request, karaniwan akong naghihintay ng isa o dalawang linggo at saka magalang na nagpi-ping ng ilang maintainer at hinihiling na pakitingnan ang patch, o kung may iba pa akong dapat gawin. Kung hindi umubra sa unang beses, uulitin ko ito pagkaraan ng isa pang linggo o higit pa. Kung lumipas ang isang buwan o higit pa, magiging mas malikhain na ako at titingnan kung maaabot ko sila sa ibang angkop na pampublikong social channel. Laging maging magalang, at huwag kailanman maging mapilit; kahit akala mo ay tinutulungan mo ang proyekto, kumukuha ka rin ng oras at atensyon ng mga maintainer.

**Sa sandaling mapansin ka ng mga maintainer, kumilos agad.** Lalo na sa mas malalaking request, kung nakatanggap ka ng unang pagsusuri ng code mo, subukang tumugon sa puna sa loob ng isang araw o higit pa. Pinananatili nitong sariwa ang usapan tungkol sa patch para sa lahat. Ang maintainer ay gumugol lamang ng oras sa pagbuo ng konteksto tungkol sa trabaho mo sa pamamagitan ng pagsusuri ng code mo, at sa karanasan ko ay pinahahalagahan nila ang mabilis na pagtugon sa mga komento. Maaaring mahirap itong pagbalansehin depende sa sarili mong mga responsibilidad sa trabaho. Sinisikap kong itakda ang inaasahan na kapag nasa huling yugto na ang isang patch, dapat may nakalaan akong oras sa trabaho bilang buffer.

## Hakbang 6: Tapusin nang maayos

**Kung narating mo ito, tinanggap ang patch mo!** Laging masarap ang pakiramdam (ng ginhawa?) kapag nakitang matagumpay na natapos ang merge. Hindi ito laging nangyayari—may ilan akong pull request na ilang taon nang nakabinbin at nakakaipon ng patak-patak na malulungkot na komentong “+1.” Bilang pragmatikong contributor, hindi ito gaanong problema, dahil karaniwan itong nagpapahiwatig na mababa ang bilis ng ebolusyon ng code at kaya hindi gaanong mabigat na panatilihin ang sarili mong fork.

**Pasalamatan ang mga maintainer na nagsuri ng code mo.** Madalas na walang nagpapasalamat sa pagiging maintainer, kaya naniniwala akong malaki ang naidudulot ng taos-pusong pasasalamat. Madalas akong may natututuhan mula sa mga code review kasama ang mga open source maintainer, at itinuturing ko itong regalo. Maaari kang mag-iwan ng pasasalamat sa usapan ng patch mo, o direktang makipag-ugnayan, alinman ang mas angkop batay sa nakaraan ninyong komunikasyon.

**Bawasan ang bus factor mo.** Nagsimula ka ba ng mas mahabang hanay ng magkakaugnay na feature? Kung oo, tiyaking malinaw na nakadokumento kung ano ang mga susunod na hakbang ng trabaho sa isang lugar. Maraming maaaring mangyari. Maaari kang mapunta sa ibang pangako sa trabaho na uubos ng lahat ng atensyon mo, maaari kang matanggal sa trabaho, maaaring tumigil ang kumpanya mo sa paggamit ng software na pinatch-an mo. Gayunman, maaaring may dumating na magnanais tapusin ang sinimulan mo. Dapat ay posible itong gawin nang hindi ka kasali.

**Ibalik sa loob ang mga patch mo.** Kung nagtatrabaho ka sa pribadong fork ng code, sikaping dalhin ang mga pagbabago mo pabalik sa fork mo. Marahil ay nagawa mo pang hindi na gamitin ang fork mo!
