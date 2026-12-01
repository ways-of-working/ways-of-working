# Pragmatiskais atvērtā koda līdzdalībnieks

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Fragmenti, rediģēti, lai saglabātu fokusu.

Saturs:

* 0. solis: Aprunāties ar juristiem
* 1. solis: Iepazīt situāciju
* 2. solis: Iegūt uzturētāju atbalstu
* 3. solis: Veikt darbu
* 4. solis: Veikt pārējo darbu
* 5. solis: Finiša taisne
* 6. solis: Pabeigt darbu

Man dažkārt šķiet, ka algoti programmētāji izvairās labot vai paplašināt atvērto kodu kādu no šo iemeslu dēļ vai to kombinācijas:

* Viņi nedomā, ka tas ietilpst viņu darbā.

* Viņu darba devējs nedomā, ka tas ietilpst viņu darbā, un/vai tam nav nepieciešamās juridiskās infrastruktūras un gribas.

* Viņi iepriekš ir bijuši vīlušies par noraidītiem vai ignorētiem ielāpu pieprasījumiem.

* Viņi uztraucas par laika patēriņu visā procesā.

Šie šķēršļi ir saprotami, un es vēlos tos mazināt. Plašāk raugoties, šim ceļvedim ir divi mērķi.

Pirmkārt, es ceru veicināt kopīgo zināšanu attīstīšanu, ko atvērtā koda programmatūra pārstāv. Īpaši, ja strādājat lielākas apjoma vidēs vai esat daudzsološu jaunu tehnoloģiju agrīnais lietotājs, jums ir lieliska iespēja pamanīt problēmas un uzlabojumu jomas, kas var noderēt visiem.

Otrkārt, es vēlos sniegt rokasgrāmatu, kā sekmīgi veikt šādu darbu, un noteikt cerības par to, ko varat sagaidīt jūs un ko sagaidīs no jums. Gadu gaitā esmu devis ieguldījumu daudzos projektos, parasti sekojot modelim: atrodu kodu, kas atrisina 95 % manas problēmas, un atdodu atpakaļ atlikušos 5 %. Esmu arī plašāk strādājis vienā atvērtā koda kopienā, OpenStack, kur publiski ieguldījumi un izkliedēta koordinācija ir ierasta prakse.


## 0. solis: Aprunāties ar juristiem

**Pirms darāt jebko citu, saņemiet sava juridiskā departamenta apstiprinājumu.** Pat ja dodat ieguldījumu projektā, kuram nav līdzdalībnieka licences līguma (Contributor License Agreement, CLA), jums ir pienākums nodrošināt, ka nepaaugstināt riskus savam uzņēmumam vai sev. Ideālā gadījumā šīs sarunas rezultātā tiek saņemts apstiprinājums parakstīt izskatītos CLA; uzņēmuma CLA (CCLA), ja projekts tos atbalsta, ļauj jaunajiem komandas locekļiem licences kārtot pašiem, un tie ir daudz ilgtspējīgāki nekā atsevišķi CLA, kas piesaistīti vienam darbiniekam.

Tā var būt zināma cīņa pret straumi, taču, pēc mana pieredzes, tā lielākoties ir laika jautājums. Jums var būt nepieciešams pacietīgi izskaidrot visām ieinteresētajām pusēm biznesa pamatojumu ieguldījumam atpakaļ atvērtajā kodā un iespējamos riskus. Es parasti balstos uz šādu argumentāciju:

* Pašlaik mēs izmantojam atvērtā koda sistēmu X, un tā sniedz biznesa vērtību ar savām iespējām un izmaksu efektivitāti, proti, parasti tā ir bezmaksas — „kā alus”.

* Tomēr tā bez modifikācijām nevar apkalpot kādu jaunu biznesa gadījumu.

* Modifikācijas pūles ir nelielas salīdzinājumā ar ierobežojuma apiešanu.

* Mums nav nepieciešams atklāt īpašumtiesību kodu un mēs to nedarīsim.

* Koda privāta pielāgošana (atzarošana, forking) rada ilgtermiņa uzturēšanas slogu un palielina risku. Visticamāk, X nākotnē tiks mainīts tā, ka mūsu pielāgojumus nāksies ievērojami pārstrādāt, un tas liks šķēršļus drošības atjauninājumiem.

* Koda publiska pielāgošana samazina šo risku un (īpaši, ja X ir plaši pazīstams nozarē) var pat palīdzēt piesaistīt jaunus talantus, palielinot uzņēmuma redzamību.

* Tāpēc ieguldījums X ir uzņēmuma interesēs.

**Es nekad neesmu redzējis, ka šis arguments neizdodas, ja ir pietiekama motivācija.** Taču esmu pārliecināts, ka izņēmumi ir. Jāatceras, ka jūs neiestājaties par pašu darba veikšanu un neaplēšat laika patēriņu vai ieguldījuma atdevi; jūs aizstāvat iespēju. Tomēr jums jābūt gatavam sniegt konkrētus piemērus par ieguldījumiem, ko varētu veikt.

## 1. solis: Iepazīt situāciju

**Redzu, ka izstrādātāji bieži izlaiž šo soli un uzreiz iesniedz ielāpu.** Tas var radīt vilšanos gan jums, gan uzturētājiem. Ātra jebkura noteiktā ieguldījumu procesa pārbaude un iejušanās uzturētāju lomā bieži vien novērš šādas problēmas.

**Kāds ir ieguldījumu process?** Vai vispirms jāparaksta CLA? Vai repozitorijā ir gaidīti pull request? Vai varat atrast piemērus ar ieguldījumiem no malas? Kā uzturētāji reaģēja uz ieguldījuma pieprasījumu? Ko no tā varat mācīties?

**Cik aktīvi ir uzturētāji?** Vai viņi pārskata ielāpus katru dienu, vai tas šķiet neregulārāk? Vai pamanāt kādas likumsakarības tajā, kā un kad viņi atbild uz jautājumiem? Vai ir koplietots uzturētāju modelis, vai ir viens īpašnieks? Ja koplietots, kurš nesen šķiet visaktīvākais?

**Cik ilgi tas reāli aizņems?** Cik ilgs ir intervāls starp pull request atvēršanu un tā sapludināšanu? Cik daudz no tā ir gaidīšana uz ielāpa autoru un cik daudz — uz uzturētāju atsauksmēm? Cik ielāpu, jūsuprāt, būs jāiesniedz, un vai tie jāveic secīgi? No tā parasti var iegūt aptuvenu novērtējumu, taču man ir arī praktisks noteikums: kļūdas labojumam gaidiet no divām nedēļām līdz vienam mēnesim, bet lielākam jaunas funkcionalitātes darbam — no trim mēnešiem līdz gadam. Liela daļa ir atkarīga no tā, cik lielu uzmanību veltāt procesa uzraudzībai.

## 2. solis: Iegūt uzturētāju atbalstu

**Nelielām izmaiņām šo soli parasti var izlaist.** Taču, ja domājat veikt jebkādas būtiskas izmaiņas kodu bāzē, šeit ieguldītais laiks padarīs visu procesu daudz vienmērīgāku. Jūsu mērķis ir atrast vismaz vienu uzturētāju, kas palīdzēs atbalstīt jūsu izmaiņas.

**Sastopiet uzturētājus tur, kur viņi atrodas.** Vai viņiem ir Slack kanāls, ko viņi izmanto izmaiņu koordinēšanai un informācijas apmaiņai? Reizi divās nedēļās notiekoša īpašo interešu grupas (SIG) sanāksme? E-pasta saraksts? Noskaidrojiet viņu vēlamo saziņas veidu un tad iepazīstieties. Pastāstiet nedaudz par sevi, kāpēc vēlaties dot ieguldījumu projektā un kādu problēmu cenšaties atrisināt.

**Ievērojiet formālo priekšlikumu procesu.** Ja projekts izmanto priekšlikumu sistēmu (piemēram, Kubernetes Enhancement Proposal [KEP]), uzziniet, kā iesniegt priekšlikumu. Varat runāt ar uzturētājiem pirms priekšlikuma izteikšanas vai paziņot viņiem pēc priekšlikuma iesniegšanas. Es joprojām uzskatu, ka „siltā nodošana” šeit ir svarīga — personīgi sazināties ar uzturētājiem, lai paziņotu, ka esat atvērts diskusijai un nopietni vēlaties uzsākt būtiska ieguldījuma veikšanas procesu.

**Vienojieties par apjomu un saglabājiet pierakstus.** Ja sarunās ar uzturētājiem vienojaties par jūsu ieguldījuma apjomu un, kas ir svarīgi, par to, ko var uzskatīt par ārpus apjoma, noteikti to pierakstiet kaut kur publiski. Tas var palīdzēt sniegt kontekstu citiem uzturētājiem, kuri darbu varētu pārskatīt vēlāk. Parasti šai informācijai jābūt arī priekšlikuma dokumentā, ja šāds process pastāv, taču tomēr ir noderīgi turēt arī citus pierakstus.

## 3. solis: Veikt darbu

**Nebaidieties veidot atzarojumu (fork).** Daži cilvēki nodrebinās, dzirdot vārdu „fork”. Personīgi, kad strādāju pie ieguldījumiem atvērtajā kodā, es vienmēr izveidoju projekta atzarojumu, tur veicu ielāpus un kādu laiku izmantoju atzarojumu iekšēji. Jūs izvēlaties starp piegādes ātrumu (nekavējoties izmantot savu ielāpu) un uzturēšanas slogu (nest savu atzarojumu cauri jauninājumiem); manās darbavietās pirmais parasti uzvar otro atkarībā no tā, cik bieži gaidāt ienest izmaiņas no avota. Iekšēja atzarošana arī ļauj izmēģināt savas izmaiņas reālā vidē, pirms iesniedzat ielāpus augšupvērsti. Tādā veidā es bieži atrodu kļūdas vai varu labot maldīgus pieņēmumus par to, kā kaut kas darbojas praksē.

**Strādājiet atpakaļvērstā virzienā no sava konkrētā vēlamā rezultāta.** Strādājiet, lai atrastu vispārīgu mehānismu, kas palīdz sasniegt šo rezultātu (un, iespējams, citus). Piemēram, šajā vecajā webpack ielāpā es vēlējos veidu, kā ievietot Git komita SHA webpack veidoto failu nosaukumos. Tā vietā, lai kodētu šo gadījumu tieši, es ierosināju veidu, kā ļaut spraudņiem nodrošināt atbalstu jauniem failu nosaukumu modeļa vietturiem. Tas ļāva man apmierināt savas vajadzības atsevišķā spraudnī, un, šķiet, gadu gaitā tas ir bijis noderīgs arī citiem.

**Pievienojiet testus.** Ja esat atradis kļūdu kādā kodā, tas, iespējams, nozīmē, ka šai uzvedībai nebija pietiekami laba testa. Pievienojiet testu, kas neizdodas bez jūsu ielāpa un izdodas ar jūsu ielāpu. Ja pievienojat jaunu funkcionalitāti, pārliecinieties, ka tai ir laba aptvere. Uzturētāji galu galā būs atbildīgi par kļūdām jūsu kodā, un jūsu uzdevums ir šo slogu samazināt, cik vien iespējams. Dažkārt gadās, ka nav piemērotas testēšanas infrastruktūras, lai izteiktu nepieciešamos testus. Tādā gadījumā vērsieties pie uzturētājiem, lai pajautātu viņu viedokli par to, kā rīkoties; bieži viņi samierināsies ar mazāku testu aptveri, jo paši strādā pie vispārīga risinājuma šī koda aspekta testēšanai.

**Katram ielāpam jābūt vienai atomārai izmaiņai.** „Izmaiņas” definīcija šeit ir atvērta interpretācijai. Ja plaši strādājat atvērtā koda projektā un ieviešat lielu funkciju, kas skar daudzas koda daļas, jums, iespējams, jāsadala katra ieviešanas daļa atsevišķā ielāpā, kas attiecas uz kodu bāzes apakškopu. Tas darbojas vislabāk, ja jūsu darba plašākais konteksts ir zināms un formāli izsekots; ne visiem projektiem ir šāda infrastruktūra. Es cenšos ielāpu apjomu turēt šauru, lai samazinātu pārskatītāja konteksta slogu. Piemēram, strādājot pie lielākas funkcijas, es vispirms identificēju vienu (diezgan lielu) pārstrādi, kas atvieglotu funkcijas ieviešanu. Es iesniedzu vienu ielāpu šai izmaiņai un pēc tam vienu ielāpu minimālajai funkcijas ieviešanai.

**Ja jūsu atomārā izmaiņa joprojām ir liela, sadaliet to iteratīvos komitos.** Pēdējā piemēra ielāpā es to sadalīju vairākos komitos, lai atvieglotu pārskatīšanu un ļautu redzēt domāšanas gaitu. Es varēju šos komitus sadalīt atsevišķos pull request, taču man šķita, ka pārskatītājiem kognitīvais slogs ir mazāks, ja viss ir vienā pull request, uz kuru var atsaukties un kuru var iteratīvi uzlabot. Vēlāk vienmēr varat to sadalīt atsevišķos pieprasījumos, ja komiti ir tā strukturēti.

**Pārstrādi turiet minimālu.** Jūs varat justies kārdināts „sakopt” citas koda daļas, kas nav tieši saistītas ar jūsu kodu. Tas var būt grūti, taču jums jācenšas šiem impulsiem nepiekāpties. Jebkura nevajadzīga pārstrāde, īpaši attiecībā uz koda lasāmību vai stilu, palielina pārskatītāja darbu un traucē ziņojumam par to, ko ar ielāpu patiesībā cenšaties panākt. Samaziniet pārstrādi tikai līdz tam, kas nepieciešams, lai jūsu izmaiņas būtu iespējamas. Vēlāk varat atgriezties un veikt pārstrādi, ja vēlaties. Ielāpu pieprasījumi ir arī laba iespēja pajautāt uzturētājiem, ko viņi domātu par šādu pārstrādi nākotnē, tādējādi iegūstot agrīnu atbalstu.

**Saglabājiet atpakaļsaderību.** Atvērtā koda projektus plaši izmanto, un jūs nevarat zināt visus veidus, kā tos šobrīd lieto. Jūs, visticamāk, esat kādreiz cietis no tā, ka bibliotēka maina noklusējuma uzvedību vai API virsmu bez galvenās versijas maiņas. Galvenās versijas ir lieli soļi atvērtā koda kodu bāzei, un, ja piesienat savas izmaiņas pie lauzošu izmaiņu laidiena, jūsu izmaiņu pieejamība ievērojami aizkavēsies. Tāpēc strādājiet, lai nodrošinātu, ka viss, ko darāt, nesalauž esošo uzvedību.

## 4. solis: Veikt pārējo darbu

**Rakstiet labu dokumentāciju.** Jums jāraksta dokumentācija jebkurām jaunajām iespējām, ko pievienojat projektam. Dažkārt jāpievieno pavisam jauna dokumentācijas sadaļa! Es nedomāju, ka man jāpierāda dokumentācijas ieguvumi un cik nomākta var būt situācija, kad dokumentācijas ļoti trūkst. Ja šis uzdevums jums ir īpaši grūts, domāju, ka lielie valodu modeļi mūsdienās diezgan labi raksta dokumentāciju un varētu būt labs rīks, lai apkopotu, kā funkcija darbojas, patērētājam ērtākā formātā. Es pats vēl neesmu to izmēģinājis un joprojām visu dokumentāciju rakstu ar roku.

**Piemēri arī ir dokumentācija.** Parasti tehniskā dokumentācija atvērtajam kodam ir „tehniskās uzziņas” veida. Taču tas ir tikai viens dokumentācijas veids. Piemēri piešķir vairāk „kā to izdarīt” raksturu, un dažkārt parādīt patiešām ir labāk nekā stāstīt. Ja pievienojat kodam vēl vienu funkciju, jums jāsniedz daži piemēri, kā to izmantot.

## 5. solis: Finiša taisne

**Proaktīvi sazinieties ar uzturētājiem.** Izmantojiet tos kanālus un kontaktus, ko izveidojāt 2. solī, ja izmaiņas ir lielākas. Uzturētāji var vēlēties formāli pārrunāt jūsu izmaiņas kā daļu no saviem procesiem, un brīdinājums, ka jūsu ielāps ir gatavs pārskatīšanai, var palīdzēt viņiem noteikt tā prioritāti. Mazākām izmaiņām es to parasti nedaru, jo uzskatu, ka ir nedaudz kaitinoši vienkārši pingot uzturētājus par kaut ko, par ko viņi jau būtībā tika informēti ar paša ielāpa pieprasījumu.

**Pieklājīgi periodiski atgādiniet, lai palielinātu redzamību.** Ja man ir grūtības piesaistīt uzmanību ielāpa pieprasījumam, es parasti nogaidu nedēļu vai divas un tad laipni pingoju dažus uzturētājus, lūdzot viņus, lūdzu, ieskatīties ielāpā vai pateikt, vai man vēl kas jādara. Ja tas nepalīdz pirmajā reizē, es to daru vēlreiz pēc apmēram nedēļas. Ja paiet apmēram mēnesis, es sāku būt radošāks un mēģinu sazināties ar viņiem citā piemērotā publiskā sociālajā kanālā. Vienmēr esiet pieklājīgs un nekādā gadījumā neesiet uzstājīgs; pat ja domājat, ka palīdzat projektam, jūs arī aizņemat uzturētāju laiku un uzmanību.

**Tiklīdz saņemat uzturētāju uzmanību, rīkojieties nekavējoties.** Īpaši lielākiem pieprasījumiem, ja saņemat pirmo koda pārskatījumu, mēģiniet atbildēt uz atsauksmēm apmēram dienas laikā. Tas uztur ielāpa sarunu visiem svaigu atmiņā. Uzturētājs tikko ir pavadījis laiku, veidojot kontekstu par jūsu darbu, pārskatot jūsu kodu, un, pēc mana pieredzes, viņi novērtē ātru komentāru izpildi. To var būt grūti līdzsvarot atkarībā no jūsu pašu darba saistībām. Es cenšos noteikt cerības, ka tad, kad ielāps ir noslēguma posmā, man jābūt atvēlētam darba laikam kā buferim.

## 6. solis: Pabeigt darbu

**Ja esat nonācis līdz šeit, jūsu ielāps tika pieņemts!** Vienmēr ir lieliska sajūta (atvieglojums?), kad redzat, ka sapludināšana sekmīgi pabeigta. Tā notiek ne vienmēr — man ir daži pull request, kas stāv gadiem ilgi un uzkrāj nelielu straumi skumju „+1” komentāru. Kā pragmatiskam līdzdalībniekam tas nav liels jautājums, jo tas parasti norāda, ka kods attīstās lēni, un tāpēc nav pārāk liels darbs uzturēt savu atzarojumu.

**Pateicieties uzturētājiem, kas pārskatīja jūsu kodu.** Uzturētāja darbs bieži ir nepateicīgs, tāpēc uzskatu, ka sirsnīga pateicība daudz ko nozīmē. Es bieži daudz mācos no koda pārskatīšanas ar atvērtā koda uzturētājiem un uzskatu to par dāvanu. Varat vienkārši atstāt pateicību sava ielāpa sarunā vai sazināties tieši — kā šķiet piemērotāk, ņemot vērā jūsu iepriekšējo saziņu ar viņiem.

**Samaziniet savu autobusa faktoru (bus factor).** Vai sākāt darbu pie garākas saistītu funkciju kopas? Ja tā, noteikti skaidri dokumentējiet kaut kur nākamos darba soļus. Var notikt daudz kas. Jūs varat iesaistīties citās darba saistībās, kas aizņem visu jūsu uzmanību, jūs varat tikt atlaists, jūsu uzņēmums var pavisam pārtraukt izmantot programmatūru, kuru laboji. Tomēr kāds vēlāk var vēlēties pabeigt to, ko jūs sākāt. Tam jābūt iespējamam bez jūsu līdzdalības.

**Atgrieziet savus ielāpus iekšēji.** Ja strādājāt pie privāta koda atzarojuma, strādājiet, lai savas izmaiņas atgrieztu atpakaļ savā atzarojumā. Varbūt jums pat izdevies pavisam pārtraukt atzarojuma izmantošanu!
