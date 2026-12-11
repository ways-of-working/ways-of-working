# Nerakstītie inženierijas likumi uzņēmumā Stedi

Šis dokuments fiksē Stedi inženierijas kultūras pamatakmeņus. Ievērojot šo ietvaru, produkta izstrāde dažkārt var pilnībā apstāties. Pats darbs var būt apnicīgs un nogurdinošs. Progress var prasīt daudzkārt vairāk laika nekā citas metodes izmantojot.

Šī ietekme ir īslaicīga, nebūtiska un galu galā nesvarīga. Ietvars atbilst mūsu ilgtermiņa ambīcijām; nekas nav svarīgāks par augstas latiņas uzturēšanu šajos aspektos.

Tā ir atšķirība starp principiem un vēlmēm: principi ir tas, ko dari neatkarīgi no izmaksām - viss pārējais ir tikai vēlme.

### Galvenie pamatprincipi

* Samazināt ilgtermiņa operacionālo rutīnu.

* Novērst izšķērdību.

### Prakses

Šīs prakses ir minimālās cerības no visām komandām:

* Drošība ir nulles darbs.

  * Nekas nav svarīgāks par mūsu sistēmu aizsardzību.

* Piešķirt prioritāti dežūrām.

  * Ieviest rūpīgu, pragmatisku brīdināšanu un trauksmes signālus.

  * Brīdinājumu un trauksmes signālu bāzes līmenim jābūt nullei.

  * Prioritizēt darbu, kas novērš izsaukumu cēloņus, pār visu citu, izņemot drošību.

* Visu infrastruktūru definēt kā kodu.

  * Definēt visu produkcijas infrastruktūru kā kodu, sākot no būvēšanas un izvietošanas konveijeriem līdz operacionālajiem paneļiem.

  * Automatizēt atkarību atjaunināšanu un izvietošanu produkcijā.

  * Uzturēt visas atkarības aktuālas visos neārhivētajos repozitorijos.

  * Atkarības var atjaunināt pa vienai vai pa grupām, reāllaikā vai ar zināmu aizkavi (drošības vai ērtības dēļ), taču procesam jābūt automatizētam.

* Pētīt pakalpojumu metrikas, būvēšanas laikus un infrastruktūras izmaksas.

  * Pārskatīt pakalpojumu metrikas, būvēšanas laikus un infrastruktūras izmaksas (gan par pieprasījumu, gan kopējos izdevumus).

  * Mērķis nav stingri samazināt šos rādītājus ar neierobežotiem ieguldījumiem, kuriem ir mazinoša atdeve, bet gan atklāt konfigurācijas vai īstenojuma trūkumus, kas rada nevajadzīgu izšķērdību.

* Pievilkt sāpi tuvāk.

  * Kad pakalpojuma nākotne ir droša (tas ir, kad tas sasniedz vai drīz sasniegs GA), pievilkt tuvāk tehniskās problēmas, kas laika gaitā kļūst grūtākas (piemēram, atpakaļ nesaderīgas izmaiņas; lieli arhitektūras trūkumi).

### Prakses praksēm

"Labākā piepūle" ir neefektīva - ja ar "labāko piepūli" pietiktu, viss jau būtu paveikts!

Tā vietā ieviesiet nepārtrauktas uzlabošanas mehānismus - parasti: kur vien iespējams, preventīvas un/vai atklājošas kontroles, ar pamatcēloņu analīzes procesu jebkuriem izņēmumiem.

## Komponentu izvēle

Cīņā pret entropiju mēs komponentu veidiem izmantojam šādu prioritāšu ietvaru:

* Pārvaldīti "bezserveru" primitīvi.

  * Kur vien iespējams, izmantot pārvaldītus, bezserveru (definēti kā "uz lietojumu balstīta cenu veidošana, kurai nav vai gandrīz nav vajadzīga jaudas plānošana") primitīvus, pat funkcionalitātes zaudējuma dēļ.

  * Šajās pārvaldīto pakalpojumu iespējās izmantot augstākā līmeņa primitīvu, kas der konkrētajam lietošanas gadījumam.

* Atvērtā koda bibliotēkas un atvērtie standarti.

  * Ja piemērotu pārvaldītu pakalpojumu atrast nevar, kur vien iespējams, izmantot atvērtā koda bibliotēkas un pieņemt atvērtos standartus.

* Mūsu pašu kods un formāti.

  * Kad visas pārējās iespējas ir izsmeltas, uzbūvēt to paši.

### Komponentu avotu izvēles ietvars

* Optimizēt saskaņotu komponentu kopumu, nevis izvēlēties labākos katrā kategorijā, pat ja pastāv pārliecinošākas vai populārākas alternatīvas.

* Izvēloties komponentu kopu, ieguldīt nepārtraukti augošās ekosistēmās, ko veido ātrdarbīgas organizācijas, kuras filozofiski saskan ar Stedi. Pašreizējās ekosistēmas ir AWS (infrastruktūra) un GitHub (versiju kontrole, būvēšana un izvietošana).

* Jaunas ekosistēmas ieviest skaidrā robežā (piemēram, GitHub koda versiju kontrolei, būvēšanai un izvietošanai; AWS koda izpildei), nevis sistēmas vidū. Piemēram, mēs neizmantotu PlanetScale mitinātu datubāzi citādi pilnībā AWS aizmugursistēmā.

## Pārstrukturēšana

Mēs bieži atrodam piemērotākus veidus, kā kaut ko būvēt (tas ir, piemērotākus saskaņā ar iepriekš minēto ietvaru), pēc tam, kad esam sākuši vai pat pabeiguši. Piemēram, mēs varam sākt ar sava koda rakstīšanu, lai vēlāk saprastu, ka uzrakstītais ir līdzīgs kādai atvērtā koda bibliotēkai.

Ja pārstrukturēšana:

* laika gaitā kļūs vieglāka, mēs pagaidīsim, līdz tā kļūs vieglāka.

* laika gaitā kļūs grūtāka, mēs to darīsim bez kavēšanās.

Parasti ietvars, apsverot pārstrukturēšanu, ir uzdot jautājumu: ja mēs šodien sāktu no jauna, zinot visu, ko zinām tagad, vai mēs to būvētu šajā jaunajā apsvērtajā veidā? Ja jā, vai tas laika gaitā kļūs vieglāk vai grūtāk? Ja jūs to būvētu jaunajā veidā un laika gaitā tas kļūs grūtāk, dariet to tagad.

Tomēr liela mēroga horizontālas migrācijas (pārcelšana, kuras rezultātā klienta pieredze ir funkcionāli līdzvērtīga) ir ārkārtīgi dārgas. Mēs cenšamies no tām izvairīties, kad vien iespējams.


## Komunikācija


### Kompromisu apspriešana

Tāpat kā visām programmatūras būvēšanas pieejām, arī Stedi pieejai ir daudz kompromisu - tostarp, bet noteikti ne tikai:

* Pārvaldītajiem pakalpojumiem, atvērtā koda bibliotēkām un atvērtajiem standartiem bieži ir stāva mācīšanās līkne un vāja dokumentācija; tie bieži ir nelokāmi un tiem trūkst funkcionalitātes.

* Pārvaldītos pakalpojumus ir grūtāk testēt, lēnāk iterēt un grūtāk diagnosticēt; tie ir dārgi un to attīstības plāni ir neparedzami.

* Infrastruktūras uzturēšana kā koda ir apnicīga un sāpīga.

* Automatizēti atkarību atjauninājumi novērš uzmanību un ir kļūdaini.

Šie paši kompromisi parādīsies atkal un atkal; to uzskaitīšana katrā krustpunktā novērš uzmanību un demoralizē. Tā vietā koncentrējiet diskusijas uz mazināšanu. Piemēram:

* "Tā kā šo pārvaldīto pakalpojumu būs grūti vienībtestēt, izstrādāsim plānu, kā varam piegādāt ar pārliecību."

* "Tā kā mākoņa izvietošanas atgriezeniskā saite ir lēnāka nekā lokālajā izstrādē, mums jāiegulda rīkos, lai to paātrinātu."

* "Dokumentācija šajā AWS bibliotēkā ir skopa un novecojusi, tāpēc pārliecināsimies, ka sniedzam savu ieguldījumu agri un bieži, pirms zaudējam kontekstu."

* "Šis AWS pakalpojums neatbalsta šo funkciju, kas mums būs vajadzīga vēlāk, tāpēc ieplānosim sanāksmi ar AWS produktu vadītāju, lai noskaidrotu, vai tā ir viņu attīstības plānā, pirms būvējam to paši."

### Šķēršļu apspriešana

Tehnoloģijas attīstās strauji. Visu funkciju un funkcionalitāti, ko izmantojam šodien, kādreiz nebija; funkcijas un funkcionalitāte, kuras šodien nav, rīt var būt. Vissvarīgākais: funkcijas un funkcionalitāte, kas jūsuprāt šodien nepastāv, iespējams, jau pastāv.

Saskaroties ar šķērsli vai šķietamu strupceļu - piemēram, kad šķiet, ka kāds pārvaldīts pakalpojums vai bibliotēka kaut ko nespēj - nošķiriet gadījumu, kad esat galīgi noskaidrojis, ka kaut kas netiek atbalstīts, no gadījuma, kad esat izsmēlis idejas, kas jums ienākušas prātā, bet neesat galīgi pierādījis, ka tas nav iespējams.

Citiem vārdiem sakot: "pierādījumu trūkums" nav "trūkuma pierādījums". Maldīgi secinājumi par neiespējamību mums ir ārkārtīgi dārgi, jo īpaši tāpēc, ka maldīgs secinājums vienā Stedi stūrī izplatās uz visu Stedi.

Kaut kas ir galīgs, kad varat sniegt saiti uz avota dokumentāciju, kas apstiprina, ka tas nav iespējams.

* Pieņemami: "Lambda nevar darboties ilgāk par 15 minūtēm - skatiet dokumentāciju: Function timeout - 900 seconds (15 minutes)."

* Nepieņemami: "X-ray neatbalsta starpkontu trasējumus [bez atsauces]."

Ja esat izmēģinājis vairākas lietas, bet nav izdevies panākt, lai tas darbojas, tas nav galīgs secinājums.

* Pieņemami: "Man nav izdevies nobloķēt šo AWS resursu ar nomnieka līmeņa lomu. Lūk, ko esmu mēģinājis..."

* Nepieņemami: "Nomnieka līmeņa IAM piekļuve šeit nederēs."

Ja esat izmēģinājis vairākas lietas un nav izdevies panākt, lai kaut kas darbojas, ierakstiet kaut kur: "Man nav izdevies panākt, lai tas darbojas, un man izsīkst idejas/laiks. Lūk, ko esmu mēģinājis..." Ātrākais veids, kā zaudēt uzticamību, ir maldīgi un autoritatīvi pasludināt, ka kaut kas nav iespējams, nebūdams paveicis darbu, lai to pamatotu.

No otras puses, ja redzat, ka kaut kas tiek pasludināts par neiespējamu bez atbalstošas dokumentācijas, prasiet dokumentāciju. Ja redzat, ka tas notiek, un neprasāt pamatojumu, jūs esat pazeminājis mūsu tehniskās rūpības latiņu.

### Rakstiska komunikācija

Mūsu standarts "Pierakstiet svarīgās lietas" nenozīmē "reģistrēt jau veiktās darbības".

Rakstīšanas svarīgākā funkcija ir būt domāšanas rīkam. No tā izriet, ka rakstīšanai gandrīz vienmēr jānotiek pirms darbības, jo īpaši programmatūras izstrādē.

Pols Greiems (Paul Graham) to labi izskaidroja esejā, no kuras zemāk esmu pārņēmis fragmentus:

"Rakstīšana par kaut ko, pat par kaut ko, ko labi pārzini, parasti parāda, ka to nezināji tik labi, kā domāji. Ideju pārvēršana vārdos ir stingrs pārbaudījums.

Kad kaut ko publicē, pieņemts, ka tas, ko uzrakstīji, bija tas, ko domāji pirms rakstīšanas. Tās bija tavas idejas, un tagad tu tās esi izteicis. Bet tu zini, ka tā nav taisnība.

Rakstīšanu tik prasīgu nepadara tikai nepieciešamība piesaistīt idejas konkrētiem vārdiem. Īstais pārbaudījums ir izlasīt uzrakstīto. Jāiztēlojas, ka esi neitrāls lasītājs, kas neko nezina par to, kas ir tavā galvā, tikai to, ko tu uzrakstīji.

Var būt cilvēki, kuru domas ir tik perfekti izveidotas, ka tās vienkārši plūst tieši vārdos. Bet es nekad neesmu pazinis nevienu, kas to spētu, un, ja satiktu kādu, kas saka, ka spēj, tas šķistu viņa ierobežojumu, nevis spēju pierādījums. Patiešām, tas ir kino klišeja: puisis, kurš apgalvo, ka viņam ir plāns kādas grūtas lietas veikšanai, un kurš, kad viņam jautā tālāk, uzsit pa galvu un saka: "Tas viss ir šeit augšā." Ikviens, kas skatās filmu, zina, ko tas nozīmē. Labākajā gadījumā plāns ir neskaidrs un nepilnīgs. Ļoti iespējams, ka ir kāds neatklāts trūkums, kas to pilnībā padara nederīgu.

Precīzi definētās jomās ir iespējams izveidot pilnīgas idejas savā galvā. Cilvēki, piemēram, var spēlēt šahu galvā. Un matemātiķi var zināmā mērā veikt matemātiku galvā, lai gan šķiet, ka viņi nejūtas droši par pierādījumu, kas pārsniedz noteiktu garumu, kamēr to nepieraksta. Taču tas šķiet iespējams tikai ar idejām, ko var izteikt formālā valodā.

Iemesls, kāpēc esmu tik ilgi pamatojis šo diezgan acīmredzamo faktu, ir tas, ka tas noved pie cita, ko daudzi atradīs šokējošu. Ja idejas pierakstīšana vienmēr padara tās precīzākas un pilnīgākas, tad neviens, kas nav rakstījis par tēmu, nav pilnībā izveidojis idejas par to. Un kāds, kas nekad nerakstī, nav pilnībā izveidojis idejas ne par ko nenozīmīgu.

Viņiem šķiet, ka tās ir, īpaši, ja viņi nav ieraduši kritiski pārbaudīt savu domāšanu. Idejas var justies pilnīgas. Tikai mēģinot tās pārvērst vārdos, atklāj, ka tās tādas nav. Tāpēc, ja jūs nekad nepakļaujat savas idejas šim pārbaudījumam, jums ne tikai nekad nebūs pilnībā izveidotu ideju, bet jūs to arī nekad nepamanīsiet.

Ideju pārvēršana vārdos noteikti negarantē, ka tās būs pareizas. Tālu no tā. Bet, lai gan tas nav pietiekams nosacījums, tas ir nepieciešams."

Dokumenta rakstīšana nav formāls žests, un lūgt kādam dokumentu par kādu tēmu nav sods vai kontroles mehānisms. Dokumenta rakstīšana ir veids, kā:

* atklāt prasības un pieņēmumus, un

* panākt argumentācijas skaidrību, kas izriet no šīm prasībām un pieņēmumiem.

Bez šī soļa mūsu programmatūrai ir maz cerību ilgtermiņā sniegt vēlamos rezultātus.

Ņemiet vērā, ka dokumentam nav obligāti jābūt proza formā - dažos gadījumos pareizais dokumenta formāts var būt ierosināta API specifikācija ar aizzīmju sarakstiem ar ierobežojumiem, principiem vai prasībām. Dokumenta mērķis ir konkretizēt jūsu domāšanu un dalīties ar to ar citiem.

Nobeigumā: ne visiem šeit jārakstīs dokumenti. Daži cilvēki vienkārši vēlas izpildīt, un tam ir pietiekami daudz vietas - taču, ja jūs vēlaties tikai izpildīt, jūs izpildīsiet plānu, arhitektūru vai īstenojumu, kas aprakstīts kāda cita dokumentā. Mūsu joma ir pārāk sarežģīta, un mūsu ambīcijas ir pārāk lielas, lai būvētu programmatūru jebkā.
