# Ang mga di-nakasulat na batas ng engineering sa Stedi

Nilalaman ng dokumentong ito ang mga pundasyon ng kultura ng engineering ng Stedi. Bunga ng pagsunod sa balangkas, maaaring minsang tumigil nang biglaan ang pagbuo ng produkto. Maaaring nakababagot at nakakadismaya ang mismong trabaho. Maaaring abutin ng maraming ulit na higit na oras ang pag-usad kaysa kung gagamit ng ibang pamamaraan.

Panandalian, bale-wala, at sa huli ay walang kaugnayan ang epektong ito. Umaayon ang balangkas sa ating pangmatagalang mga ambisyon; walang mas mahalaga kaysa sa pagpapanatili ng mataas na pamantayan sa mga aspetong ito.

Iyan ang pagkakaiba ng mga prinsipyo at mga kagustuhan: ang mga prinsipyo ay ang ginagawa ninyo anuman ang halaga – ang lahat ng iba pa ay kagustuhan lamang.

### Mga pangunahing paninindigan

* Bawasan ang pangmatagalang pagod sa operasyon.

* Alisin ang aksaya.

### Mga gawi

Ang mga sumusunod na gawi ang pinakamababang inaasahan sa lahat ng koponan:

* Ang seguridad ang unang trabaho.

  * Walang mas mahalaga kaysa sa pag-secure ng ating mga sistema.

* Unahin ang on-call.

  * Magpatupad ng masusing at praktikal na alerting at alarming.

  * Inaasahang zero ang batayan para sa mga alerto at alarma.

  * Unahin ang gawaing nagpapagaan sa mga sanhi ng mga page higit sa lahat maliban sa seguridad.

* Tukuyin ang lahat ng imprastruktura bilang code.

  * Tukuyin ang lahat ng production na imprastruktura bilang code, mula sa mga build at deployment pipeline hanggang sa mga operational dashboard.

  * I-automate ang mga pag-update ng dependency at mga deployment sa production.

  * Panatilihing napapanahon ang lahat ng dependency sa lahat ng repository na hindi naka-archive.

  * Maaaring i-update ang mga dependency nang isa-isa o nang pangkat, real-time o may pagkaantala (para sa seguridad o kaginhawahan), ngunit dapat awtomatiko ang proseso.

* Suriin ang mga sukatan ng serbisyo, oras ng build, at gastos sa imprastruktura.

  * Repasuhin ang mga sukatan ng serbisyo, oras ng build, at gastos sa imprastruktura (parehong kada-request at kabuuang gastos).

  * Hindi layunin na mahigpit na paliitin ang mga sukatang ito sa pamamagitan ng walang-hangganang puhunang paliit nang paliit ang balik, kundi ang ilantad ang mga mali sa configuration o implementasyon na nagdudulot ng hindi kinakailangang aksaya.

* Hilahin pasulong ang sakit.

  * Kapag tiyak na ang kinabukasan ng isang serbisyo (ibig sabihin, kapag naabot na o malapit nang maabot ang GA), hilahin pasulong ang mga teknikal na problemang lumalala sa paglipas ng panahon (hal., mga pagbabagong hindi tugma sa nakaraan; malalaking kakulangan sa arkitektura).

### Mga gawi para sa mga gawi

Walang bisa ang 'best effort' – kung sapat na ang 'best effort', nasa lugar na sana ang lahat!

Sa halip, magpatupad ng mga mekanismo para sa tuluy-tuloy na pagpapabuti – sa pangkalahatan: mga preventative control at/o detective control hangga't maaari, na may proseso ng pagsusuri ng ugat na sanhi para sa anumang eksepsiyon.

## Pagpili ng component

Sa paglaban sa entropy, ginagamit natin ang sumusunod na balangkas ng pag-uuna para sa mga uri ng component:

* Mga managed, 'serverless' na primitive.

  * Gumamit ng mga managed, serverless (na tinutukoy bilang 'usage-based pricing na halos hindi nangangailangan ng capacity planning') na primitive hangga't maaari, kahit kapalit ng functionality.

  * Sa loob ng mga opsyon ng managed service, gamitin ang pinakamataas na antas ng primitive na bagay sa isang partikular na gamit.

* Mga open source na library at bukas na pamantayan.

  * Kung walang makitang angkop na managed service, gumamit ng mga open source na library at yakapin ang mga bukas na pamantayan hangga't maaari.

* Sarili nating code at format.

  * Kapag naubos na ang lahat ng ibang opsyon, buuin natin ito mismo.

### Balangkas ng pagpili para sa mga pinagmumulan ng component

* Mag-optimize para sa magkakaugnay na hanay ng mga component sa halip na pumili ng pinakamahusay sa bawat uri, kahit may mas kaakit-akit o mas popular na alternatibo.

* Sa pagpili ng hanay ng mga component, mamuhunan sa mga ecosystem na patuloy na lumalago, na binuo ng mabibilis na organisasyong may kaparehong pilosopiya ng Stedi. Kabilang sa mga kasalukuyang ecosystem ang AWS (imprastruktura) at GitHub (source control, build, at deployment).

* Magpasok ng mga bagong ecosystem sa malinaw na hangganan (hal., GitHub para sa source control, build, at deployment ng code; AWS para sa pagpapatakbo ng code), sa halip na sa gitna ng isang sistema. Halimbawa, hindi tayo gagamit ng database na naka-host sa PlanetScale sa backend na AWS naman ang lahat ng iba.

## Mga refactor

Madalas tayong makatuklas ng mas angkop na paraan ng pagbuo ng isang bagay (ibig sabihin, mas angkop ayon sa balangkas na nakalista sa itaas) matapos tayong magsimula, o matapos tayong matapos. Halimbawa, maaari tayong magsimula sa pagsusulat ng sarili nating code, tapos mapagtatanto na ang isinulat natin ay katulad na pala ng isang open source na library.

Kapag ang refactor ay:

* mas magiging madali sa paglipas ng panahon, maghihintay tayo hanggang sa mas maging madali ito.

* mas magiging mahirap sa paglipas ng panahon, gagawin natin ito nang walang pagkaantala.

Sa pangkalahatan, ang balangkas sa pagsasaalang-alang ng refactor ay itanong: kung magsisimula tayo ulit ngayon na alam ang lahat ng alam natin ngayon, bubuuin ba natin ito sa bagong paraang isinasaalang-alang natin? Kung oo, mas magiging madali ba o mas mahirap ito sa paglipas ng panahon? Kung bubuuin ninyo ito sa bagong paraan at mas magiging mahirap ito sa paglipas ng panahon, gawin na ngayon.

Gayunman, napakamahal ng malakihang lateral migration (lifting-and-shifting na nagreresulta sa karanasan ng kustomer na magkapareho ang gamit). Sinisikap nating iwasan ang mga ito hangga't maaari.

## Komunikasyon

### Pagtalakay sa mga tradeoff

Tulad ng lahat ng paraan ng pagbuo ng software, may maraming tradeoff ang pamamaraan ng Stedi – kabilang ngunit tiyak na hindi limitado sa:

* Ang mga managed service, open source na library, at bukas na pamantayan ay madalas na may matarik na learning curve at mahinang dokumentasyon; madalas silang hindi flexible at kulang sa functionality.

* Mas mahirap i-test ang mga managed service, mas mabagal i-iterate, at mas mahirap i-diagnose; mahal ang mga ito at hindi tiyak ang kanilang roadmap.

* Nakababagot at masakit ang pagpapanatili ng imprastruktura bilang code.

* Nakagagambala at madaling magkamali ang mga awtomatikong pag-update ng dependency.

Paulit-ulit na lilitaw ang parehong mga tradeoff; nakagagambala at nakapanghihina ng loob ang paglilista sa mga ito sa bawat pagkakataon. Sa halip, ituon ang mga talakayan sa pagpapagaan. Halimbawa:

* "Dahil mahirap i-unit test ang managed service na ito, bumuo tayo ng plano kung paano tayo makapaglalabas nang may tiwala."

* "Dahil mas mabagal ang feedback loop ng cloud deployment kaysa sa lokal na pagbuo, dapat tayong mamuhunan sa tooling para pabilisin ito."

* "Kakaunti at luma na ang dokumentasyon sa AWS library na ito, kaya tiyakin nating magbigay tayo ng ambag nang maaga at madalas bago pa mawala ang konteksto."

* "Hindi sinusuportahan ng AWS service na ito ang feature na kakailanganin natin sa hinaharap, kaya mag-iskedyul tayo ng pulong sa AWS PM para tingnan kung nasa roadmap nila ito bago natin buuin mismo."

### Pagtalakay sa mga hadlang

Mabilis na umuunlad ang teknolohiya. Lahat ng feature at functionality na ginagamit natin ngayon ay hindi umiral noon; ang mga feature at functionality na wala ngayon ay maaaring umiral bukas. Higit sa lahat, ang mga feature at functionality na akala ninyong wala ay maaaring umiiral na pala.

Kapag may nabunggong hadlang o tila dead end – halimbawa, kapag tila hindi kayang gawin ng isang managed service o library ang isang bagay – ibahin ang pagkakaiba kung kailan ninyo tiyak na natukoy na hindi suportado ang isang bagay, laban sa kung kailan naubos na ang mga ideyang naisip ninyo ngunit hindi pa napatutunayang imposible ito.

Sa madaling salita: ang 'kawalan ng ebidensya' ay hindi 'ebidensya ng kawalan.' Napakamahal sa atin ang maling pagtukoy sa mga imposibilidad, lalo na dahil ang maling pagtukoy sa isang sulok ng Stedi ay kumakalat sa buong Stedi.

Tiyak ang isang bagay kapag makapagbibigay kayo ng link sa pinagmulang dokumentasyong nagpapatunay na imposible ito.

* Katanggap-tanggap: "Hindi tatakbo nang higit sa 15 minuto ang isang Lambda – tingnan ang dokumentasyon: Function timeout – 900 seconds (15 minutes)."

* Hindi katanggap-tanggap: "Hindi sinusuportahan ng X-ray ang cross-account na mga trace [walang sipi]."

Kapag sinubukan ninyo ang maraming bagay ngunit hindi ninyo napagana, hindi iyon tiyak.

* Katanggap-tanggap: "Hindi ko nagawang i-lock down ang AWS resource na ito sa pamamagitan ng tenant-scoped na role. Narito ang mga sinubukan ko..."

* Hindi katanggap-tanggap: "Hindi gagana rito ang tenant scoped IAM access."

Kung sinubukan ninyo ang maraming bagay at hindi ninyo napagana ang isang bagay, mag-post sa kung saan: "Hindi ko napagana ito, at paubos na ang mga ideya/oras ko. Narito ang mga sinubukan ko..." Ang pinakamabilis na paraan para mawalan ng kredibilidad dito ay ang mali at may-awtoridad na magpahayag na imposible ang isang bagay nang hindi ginagawa ang trabahong magpapatunay nito.

Sa kabilang banda, kung may makita kayong ipinahayag na imposible nang walang sumusuportang dokumentasyon, hingin ang dokumentasyon. Kung nakikita ninyo itong nangyayari at hindi kayo humingi ng patunay, ibinaba ninyo ang ating pamantayan ng teknikal na katumpakan.

### Nakasulat na komunikasyon

Ang ating pamantayang "Isulat ang mahahalagang bagay" ay hindi nangangahulugang "itala ang mga aksiyong nagawa na."

Ang pinakamahalagang tungkulin ng pagsusulat ay bilang kasangkapan sa pag-iisip. Kaya halos laging dapat mauna ang pagsusulat bago ang aksiyon, lalo na sa pagbuo ng software.

Maayos itong ipinaliwanag ni Paul Graham sa isang sanaysay na kinuhanan ko ng mga talata sa ibaba:

"Ang pagsusulat tungkol sa isang bagay, kahit bagay na kilalang-kilala ninyo, ay karaniwang nagpapakita sa inyo na hindi pala ninyo ito kilala nang kasinghusay ng akala ninyo. Mahigpit na pagsubok ang paglalagay ng mga ideya sa mga salita.

Kapag nag-publish kayo ng isang bagay, ang kombensiyon ay ang isinulat ninyo ang inisip ninyo bago ninyo isinulat. Ito ang mga ideya ninyo, at ngayon ay naipahayag na ninyo ang mga ito. Ngunit alam ninyong hindi ito totoo.

Hindi lang ang pangangailangang ikulong ang mga ideya sa mga tiyak na salita ang nagpapahirap sa pagsusulat. Ang tunay na pagsubok ay ang pagbasa sa isinulat ninyo. Kailangan ninyong magpanggap na isang neutral na mambabasa na walang alam sa nasa isip ninyo, kundi ang isinulat lamang ninyo.

Maaaring may mga taong ang mga kaisipan ay napakaperpektong nabuo kaya diretso itong dumadaloy sa mga salita. Ngunit wala pa akong nakilalang nakagagawa nito, at kung may makilala akong nagsabing kaya niya, tila ebidensya ito ng kanyang mga limitasyon sa halip na ng kanyang kakayahan. Sa katunayan, isa itong trope sa mga pelikula: ang lalaking nagsasabing may plano siya sa paggawa ng isang mahirap na bagay, at kapag tinanong pa, tinatapik ang kanyang ulo at sinasabing "Nandito lahat." Alam ng lahat ng nanonood ng pelikula kung ano ang ibig sabihin niyon. Sa pinakamainam, malabo at hindi kumpleto ang plano. Malamang na may hindi pa natutuklasang mali na tuluyang magpapawalang-bisa rito.

Sa mga larangang may tiyak na kahulugan, posibleng buuin nang ganap ang mga ideya sa isip. Halimbawa, nakapaglalaro ng chess ang mga tao sa kanilang isip. At nakagagawa ang mga matematiko ng kaunting matematika sa kanilang isip, bagaman tila hindi sila panatag sa isang patunay na lampas sa isang haba hangga't hindi ito naisusulat. Ngunit tila posible lang ito sa mga ideyang maipapahayag sa pormal na wika.

Ang dahilan kung bakit ako gumugol ng napakatagal sa pagtatatag ng medyo halatang puntong ito ay dahil humahantong ito sa isa pang puntong maaaring ikagulat ng marami. Kung ang pagsusulat ng inyong mga ideya ay laging ginagawa itong mas tiyak at mas kumpleto, wala pang taong hindi pa nagsulat tungkol sa isang paksa ang may ganap na nabuong mga ideya tungkol dito. At ang taong hindi kailanman nagsusulat ay walang ganap na nabuong ideya tungkol sa anumang di-simpleng bagay.

Pakiramdam nila ay mayroon, lalo na kung hindi nila nakagawiang suriin nang kritikal ang sarili nilang pag-iisip. Maaaring pakiramdam na kumpleto ang mga ideya. Kapag sinubukan ninyo lang ilagay ang mga ito sa mga salita ninyo natutuklasang hindi pala. Kaya kung hindi ninyo kailanman isasailalim ang inyong mga ideya sa pagsubok na iyon, hindi lang kayo hindi magkakaroon ng ganap na nabuong mga ideya, kundi hindi rin ninyo ito mapapansin.

Tiyak na hindi garantiya ang paglalagay ng mga ideya sa mga salita na tama ang mga ito. Malayo roon. Ngunit bagaman hindi ito sapat na kondisyon, kailangan ito."

Hindi pormalidad lang ang pagsusulat ng doc, at hindi parusa o mekanismo ng kontrol ang paghingi ng doc sa isang tao tungkol sa isang bagay. Ang pagsusulat ng doc ay paraan ng:

* paglalantad ng mga requirement at palagay, at

* paghubog ng malinaw na pangangatwiran mula sa mga requirement at palagay na iyon.

Kung wala ang hakbang na ito, kakaunti ang pag-asa ng ating software na maghatid ng mga resultang nais natin sa pangmatagalan.

Tandaan na hindi kailangang prosa ang anyo ng isang doc – sa ilang kaso, ang tamang format ng doc ay isang iminumungkahing API spec na may mga bullet point na listahan ng mga limitasyon, prinsipyo, o requirement. Ang layunin ng doc ay gawing kongkreto ang inyong pag-iisip at ibahagi ito sa iba.

Bilang huling kaisipan, hindi kailangang magsulat ng doc ang lahat dito. May mga taong gusto lang magsagawa, at maraming lugar para doon, ngunit kung gusto ninyo lang magsagawa, isasagawa ninyo ang plano, arkitektura, o implementasyong inilarawan sa doc ng iba. Masyadong masalimuot ang ating larangan, at masyadong malalaki ang ating mga ambisyon para bumuo ng software nang pabara-bara.
