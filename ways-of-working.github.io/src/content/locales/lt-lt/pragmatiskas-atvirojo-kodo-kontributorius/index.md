# Pragmatiškas atvirojo kodo kontributorius

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Ištrauka, redaguota siekiant aiškesnio fokuso.

Turinys:

* 0 žingsnis: pasikalbėkite su teisininkais
* 1 žingsnis: susipažinkite su aplinka
* 2 žingsnis: gaukite prižiūrėtojų palaikymą
* 3 žingsnis: atlikite darbą
* 4 žingsnis: atlikite kitą darbą
* 5 žingsnis: finišo tiesioji
* 6 žingsnis: užbaikite

Kartais jaučiu, kad samdomi programuotojai vengia taisyti ar plėsti atvirąjį kodą dėl kai kurių iš šių priežasčių:

* Jie nemano, kad tai yra jų darbo dalis.

* Jų darbdavys nemano, kad tai yra jų darbo dalis, ir (arba) neturi tam reikalingos teisinės infrastruktūros ir valios.

* Praeityje jie buvo nusivylę atmestais ar ignoruotais pataisų prašymais.

* Jie nerimauja dėl viso proceso užimamo laiko.

Šios kliūtys yra suprantamos, ir norėčiau jas padėti įveikti. Plačiau žvelgiant, šiuo vadovu siekiu dviejų tikslų.

Pirma, tikiuosi paskatinti puoselėti bendras žinias, kurias atstovauja atvirojo kodo programinė įranga. Ypač jei dirbate didesnio masto aplinkose arba pirmieji išbandote perspektyvias naujas technologijas, turite puikią galimybę pastebėti problemas ir tobulintinas sritis, kurios gali būti naudingos visiems.

Antra, siekiu pateikti veiksmų planą, kaip sėkmingai atlikti tokį darbą, ir nusakyti, ko galite tikėtis ir ko bus tikimasi iš jūsų. Per daugelį metų prisidėjau prie daugelio projektų, paprastai laikydamasis tokio modelio: randu kodą, kuris išsprendžia 95 % mano problemos, o likusius 5 % grąžinu bendruomenei. Taip pat plačiau dirbau vienoje atvirojo kodo bendruomenėje, OpenStack, kurioje vieši indėliai ir paskirstytas koordinavimas yra įprasta tvarka.


## 0 žingsnis: pasikalbėkite su teisininkais

**Prieš darydami bet ką kita, gaukite savo teisės skyriaus pritarimą.** Net jei prisidedate prie projekto, kuris neturi Kontributoriaus licencijos sutarties (angl. Contributor License Agreement, CLA), jūs privalote užtikrinti, kad nesukeliate rizikos savo įmonei ar sau. Idealiu atveju šio pokalbio rezultatas yra leidimas pasirašyti peržiūrėtas CLA sutartis; įmonės CLA (CCLA), jei projektas jas palaiko, leidžia naujiems jūsų komandos nariams licencijas susitvarkyti savarankiškai ir yra daug tvaresnės nei individualios CLA, susietos su vienu darbuotoju.

Tai gali būti nelengva kova, tačiau mano patirtimi, dažniausiai tai tik laiko klausimas. Gali prireikti kantrybės, kol visiems suinteresuotiesiems asmenims išaiškinsite verslo argumentus už grąžinimą atvirajam kodui ir galimas rizikas. Aš paprastai remiuosi tokiu argumentu:

* Šiuo metu naudojame atvirojo kodo sistemą X, ir ji teikia verslo vertę savo galimybėmis ir ekonomiškumu, t. y. dažniausiai ji nemokama, „kaip alus“.

* Vis dėlto be modifikacijų ji negali aptarnauti tam tikro naujo verslo atvejo.

* Modifikavimo pastangos yra nedidelės, palyginti su apribojimo apėjimu.

* Mums nereikia ir mes neatskleisime nuosavybinio kodo.

* Privatus kodo pritaikymas (šakojimas, angl. fork) sukuria ilgalaikę priežiūros naštą ir didina riziką. Tikėtina, kad ateityje X bus pakeista taip, kad mūsų pritaikymus reikės iš esmės perdaryti, ir tai užblokuos mūsų galimybę atlikti saugumo atnaujinimus.

* Viešas kodo pritaikymas mažina šią riziką ir (ypač jei X yra gerai žinoma pramonėje) gali net padėti pritraukti naujų talentų didindamas įmonės žinomumą.

* Todėl prisidėti prie X yra verslo interesais.

**Nesu matęs, kad šis argumentas nepasiteisintų, jei motyvacijos pakanka.** Tačiau esu tikras, kad išimčių pasitaiko. Verta prisiminti, kad jūs nesiginčijate dėl paties darbo atlikimo ir nevertinate laiko sąnaudų ar investicijų grąžos; jūs įrodinėjate pačios galimybės naudingumą. Vis dėlto turėtumėte būti pasirengę pateikti konkrečių pavyzdžių, kokio pobūdžio indėlį galėtumėte įnešti.

## 1 žingsnis: susipažinkite su aplinka

**Dažnai matau, kad programuotojai praleidžia šį žingsnį ir iškart pateikia pataisą.** Tai gali sukelti nusivylimą tiek jums, tiek prižiūrėtojams. Greita bet kokio apibrėžto indėlio proceso peržiūra ir pasidėjimas į prižiūrėtojų vietą dažnai padeda išvengti šių problemų.

**Koks yra indėlio procesas?** Ar pirmiausia reikia pasirašyti CLA? Ar saugykloje laukiami pull request'ai? Ar galite rasti pavyzdžių, kai indėlį įnešė pašaliniai asmenys? Kaip prižiūrėtojai reagavo į indėlio prašymą? Ar galite iš to ko nors pasimokyti?

**Kiek aktyvūs yra prižiūrėtojai?** Ar jie peržiūri pataisas kasdien, ar tai vyksta labiau epizodiškai? Ar pastebite kokių nors dėsningumų, kaip ir kada jie atsako į klausimus? Ar yra bendros priežiūros modelis, ar vienas savininkas? Jei bendras, kuris prižiūrėtojas pastaruoju metu atrodo aktyviausias?

**Kiek tai realiai užtruks?** Kokia delsa nuo pull request atidarymo iki jo sujungimo? Kiek tos delsos priklauso nuo pataisos autoriaus, o kiek nuo prižiūrėtojų grįžtamojo ryšio? Kiek pataisų, jūsų manymu, reikės parengti ir ar jas reikia daryti nuosekliai? Iš to paprastai galima gauti apytikslį įvertį, tačiau turiu ir euristiką: tikėkitės nuo dviejų savaičių iki mėnesio, kol bus priimtas klaidos ištaisymas, ir nuo trijų mėnesių iki metų didelei naujai funkcijai. Daug kas priklauso nuo to, kiek dėmesio skiriate proceso priežiūrai.

## 2 žingsnis: gaukite prižiūrėtojų palaikymą

**Nedideliems pakeitimams šį žingsnį paprastai galima praleisti.** Tačiau jei svarstote atlikti reikšmingų kodo bazės pakeitimų, čia investuotas laikas gerokai palengvins visą procesą. Jūsų tikslas yra rasti bent vieną prižiūrėtoją, kuris padėtų palaikyti jūsų pakeitimą.

**Susitikite su prižiūrėtojais ten, kur jie yra.** Ar jie turi Slack kanalą pakeitimams derinti ir informacijai dalytis? Ar kas dvi savaites vykstantį specialaus intereso grupės (SIG) susitikimą? Ar el. pašto konferenciją? Išsiaiškinkite, koks jų pageidaujamas bendravimo būdas, ir prisistatykite. Trumpai papasakokite, kas esate, kodėl norite prisidėti prie projekto ir kokią problemą bandote spręsti.

**Laikykitės formalaus pasiūlymų proceso.** Jei projektas naudoja pasiūlymų sistemą (pvz., Kubernetes patobulinimų pasiūlymą [KEP]), išsiaiškinkite, kaip pateikti pasiūlymą. Galite pasikalbėti su prižiūrėtojais prieš teikdami pasiūlymą arba informuoti juos jį pateikę. Vis dėlto manau, kad „šiltas perdavimas“ čia svarbus: susisiekite su prižiūrėtojais asmeniškai ir pranešite, kad esate atviri diskusijai ir rimtai ketinate imtis reikšmingo indėlio proceso.

**Susitarkite dėl apimties ir išsaugokite pėdsaką.** Jei per pokalbius su prižiūrėtojais susitariate, kokia bus jūsų indėlio apimtis ir, svarbiausia, kas laikoma už apimties ribų, užrašykite tai viešai prieinamoje vietoje. Tai gali padėti suteikti kontekstą kitiems prižiūrėtojams, kurie vėliau peržiūrės darbą. Paprastai ši informacija turėtų būti ir pasiūlymo dokumente, jei toks procesas egzistuoja, tačiau papildomi įrašai vis tiek naudingi.

## 3 žingsnis: atlikite darbą

**Nebijokite šakoti (fork).** Kai kurie žmonės krūptelėja išgirdę žodį „fork“. Aš pats, dirbdamas su indėliais atvirajam kodui, visada išsišakoju projektą, darau pataisas ten ir kurį laiką naudoju šaką viduje. Jūs renkatės kompromisą tarp pristatymo greičio (savo pataisą galite naudoti iškart) ir priežiūros naštos (šaką reikia nešti per atnaujinimus); mano darbovietėse pirmasis paprastai nusveria antrąjį, priklausomai nuo to, kaip dažnai tikitės perimti pakeitimus iš pagrindinio projekto. Vidinis šakojimas taip pat leidžia išbandyti pakeitimus tikroje aplinkoje, prieš pateikiant pataisas pagrindiniam projektui. Taip dažnai randu klaidų arba galiu ištaisyti klaidingas prielaidas apie tai, kaip kažkas veikia praktikoje.

**Dirbkite atgaline tvarka nuo savo konkretaus norimo rezultato.** Stenkitės rasti bendrą mechanizmą, padedantį pasiekti tą rezultatą (ir galbūt kitus). Pavyzdžiui, šioje senoje webpack pataisoje norėjau būdo įtraukti Git commit SHA į webpack sukurtų failų pavadinimus. Užuot šį atvejį užkodavęs tiesiogiai, pasiūliau būdą, leidžiantį įskiepiams palaikyti naujus failų pavadinimų šablonų vietaženklius. Tai leido man patenkinti savo poreikį atskirame įskiepyje, ir, atrodo, per metus tai pravertė ir kitiems.

**Pridėkite testų.** Jei radote kodo klaidą, tai tikriausiai reiškia, kad tam elgesiui nebuvo pakankamai gero testo. Pridėkite testą, kuris nepavyksta be jūsų pataisos ir pavyksta su ja. Jei pridedate naujos funkcijos, užtikrinkite gerą aprėptį. Galiausiai už klaidas jūsų kode atsakys prižiūrėtojai, o jūsų darbas yra kuo labiau sumažinti šią naštą. Kartais nėra tinkamos testavimo infrastruktūros jums reikalingiems testams išreikšti. Tokiu atveju kreipkitės į prižiūrėtojus ir paklauskite jų nuomonės, kaip elgtis; dažnai jie sutinka su mažesne testų aprėptimi, nes dirba prie bendro sprendimo, kaip testuoti tą kodo dalį.

**Kiekviena pataisa turi būti vienas atominis pakeitimas.** „Pakeitimo“ apibrėžimas čia palieka vietos interpretacijai. Jei intensyviai dirbate atvirojo kodo projekte ir įgyvendinate didelę funkciją, apimančią daug kodo sričių, tikriausiai kiekvieną įgyvendinimo dalį turėtumėte išskaidyti į atskirą pataisą, skirtą kodo bazės pogrupiui. Tai geriausiai veikia, kai platesnis jūsų darbo kontekstas yra žinomas ir formaliai sekamas; ne visi projektai turi tokią infrastruktūrą. Pats mėgstu riboti pataisų apimtį, kad sumažinčiau recenzento konteksto apkrovą. Pavyzdžiui, dirbdamas prie didesnės funkcijos, pirmiausia nustatydavau vieną (gana didelį) refaktoringą, kuris palengvintų funkcijos įgyvendinimą. Pateikiau vieną pataisą šiam pakeitimui, o tada vieną pataisą minimaliam funkcijos įgyvendinimui.

**Jei atominis pakeitimas vis tiek didelis, išskaidykite jį į iteracinius commit'us.** Paskutiniame pavyzdyje pataisą suskaidžiau į kelis commit'us, kad būtų lengviau peržiūrėti ir matyti mąstymo eigą. Galėjau juos išskaidyti į atskirus pull request'us, bet man atrodė, kad recenzentams kognityvinė našta mažesnė, kai viskas yra viename pull request, į kurį galima remtis ir kurį galima iteruoti. Jei commit'ai taip sudėlioti, vėliau visada galite padalyti į atskirus prašymus.

**Refaktoringą sumažinkite iki minimumo.** Gali kilti pagunda „sutvarkyti“ kitas kodo vietas, tiesiogiai nesusijusias su jūsų kodu. Tai gali būti sunku, bet stenkitės šiems impulsams nepasiduoti. Bet koks nereikalingas refaktoringas, ypač susijęs su kodo skaitomumu ar stiliumi, padidina recenzento darbą ir išblukina žinią, ką iš tikrųjų bandote pasiekti savo pataisa. Apribokite refaktoringą tik tuo, kas būtina jūsų pakeitimui įgyvendinti. Vėliau galėsite sugrįžti ir atlikti refaktoringą, jei norėsite. Pataisų prašymai taip pat yra gera proga paklausti prižiūrėtojų, ką jie manytų apie tokį refaktoringą ateityje, ir taip iš anksto gauti jų palaikymą.

**Išsaugokite atgalinį suderinamumą.** Atvirojo kodo projektai plačiai naudojami, ir jūs negalite žinoti visų būdų, kaip jie šiandien naudojami. Tikriausiai kada nors nukentėjote, kai biblioteka pakeitė numatytąjį elgesį ar savo API paviršių nepakeitusi pagrindinės versijos numerio. Pagrindinės versijos yra dideli žingsniai atvirojo kodo bazei, ir jei savo pakeitimą susiejate su nesuderinamų pakeitimų išleidimu, jo pasiekiamumas labai uždelsiamas. Todėl stenkitės užtikrinti, kad tai, ką darote, nesugadintų esamo elgesio.

## 4 žingsnis: atlikite kitą darbą

**Parašykite gerą dokumentaciją.** Turėtumėte parašyti dokumentaciją visoms naujoms galimybėms, kurias pridedate prie projekto. Kartais tenka pridėti visiškai naują dokumentacijos skyrių! Manau, nereikia įrodinėti dokumentacijos naudos ir to, kaip erzina, kai jos labai trūksta. Jei ši užduotis jums ypač sunki, spėju, kad didieji kalbos modeliai (LLM) šiais laikais gana gerai rašo dokumentaciją ir gali būti geras įrankis santraukoms, kaip veikia funkcija, parengti lengviau suvokiama forma. Pats to dar nebandžiau ir visą dokumentaciją teberašau ranka.

**Pavyzdžiai taip pat yra dokumentacija.** Paprastai techninė atvirojo kodo dokumentacija yra „techninio žinyno“ tipo. Tačiau tai tik vienas dokumentacijos tipas. Pavyzdžiai suteikia daugiau „kaip tai padaryti“ pobūdžio, ir kartais parodyti iš tiesų yra geriau nei papasakoti. Jei pridedate dar vieną funkciją, turėtumėte pateikti keletą jos naudojimo pavyzdžių.

## 5 žingsnis: finišo tiesioji

**Aktyviai susisiekite su prižiūrėtojais.** Jei pakeitimas didesnis, naudokitės 2 žingsnyje užmegztais kanalais ir ryšiais. Prižiūrėtojai gali norėti aptarti jūsų pakeitimą formaliai pagal savo procesus, o įspėjimas, kad pataisa paruošta peržiūrai, gali padėti jiems nuspręsti dėl prioriteto. Mažesniems pakeitimams paprastai to nedarau, nes manau, kad gana erzina rašyti prižiūrėtojams dėl dalyko, apie kurį jie iš esmės jau buvo informuoti pačiu pataisos prašymu.

**Mandagiai periodiškai priminkite apie save, kad padidintumėte matomumą.** Jei sunkiai sulaukiu bet kieno dėmesio pataisos prašymui, paprastai palaukiu savaitę ar dvi, tada maloniai parašau keliems prižiūrėtojams ir paprašau, kad jie, prašom, pažvelgtų į pataisą arba pasakytų, ar dar ką nors turėčiau padaryti. Jei pirmą kartą nepavyksta, pakartoju maždaug po savaitės. Jei praeina apie mėnuo, imu kūrybiškiau ieškoti būdų su jais susisiekti kitame tinkamame viešame socialiniame kanale. Visada būkite mandagūs ir tikrai niekada nebūkite įkyrūs; nors manote, kad padedate projektui, jūs taip pat atimate prižiūrėtojų laiką ir dėmesį.

**Vos sulaukę prižiūrėtojų dėmesio, imkitės veiksmų.** Ypač didesniems prašymams, jei gavote pirmąją kodo peržiūrą, stenkitės į grįžtamąjį ryšį atsakyti per dieną ar panašiai. Tai išlaiko pataisos pokalbį gaivų visiems. Prižiūrėtojas ką tik praleido laiką, kurdamas supratimą apie jūsų darbą peržiūrėdamas kodą, ir mano patirtimi, jie vertina greitą atsaką į komentarus. Tai gali būti sunku suderinti su savo paties darbo įsipareigojimais. Stengiuosi iš anksto aptarti, kad pataisai artėjant prie galutinių etapų, turėčiau turėti atseikėto darbo laiko atsargą.

## 6 žingsnis: užbaikite

**Jei pasiekėte šį etapą, jūsų pataisa buvo priimta!** Visada puiku (o gal palengvėjimas?) matyti sėkmingai įvykusį sujungimą. Taip nutinka ne visada: turiu pull request'ų, kurie guli jau metų metus ir renka retus liūdnus „+1“ komentarus. Pragmatiškam kontributoriui tai nėra didelė problema, nes paprastai tai rodo, kad kodas vystosi lėtai, todėl nėra labai sunku prižiūrėti savo šaką.

**Padėkokite prižiūrėtojams, peržiūrėjusiems jūsų kodą.** Būti prižiūrėtoju dažnai yra nedėkingas darbas, todėl manau, kad nuoširdus padėkos žodis labai daug reiškia. Iš atvirojo kodo prižiūrėtojų atliekamų kodo peržiūrų dažnai daug išmokstu ir tai laikau dovana. Galite tiesiog palikti padėką savo pataisos pokalbyje arba susisiekti tiesiogiai, atsižvelgdami į tai, kas atrodo tinkamiau pagal ankstesnį bendravimą su jais.

**Sumažinkite savo „autobuso faktorių“ (angl. bus factor).** Ar pradėjote ilgesnį susijusių funkcijų darbą? Jei taip, aiškiai kur nors dokumentuokite, kokie yra kiti darbo žingsniai. Gali nutikti daug ką. Galite įsitraukti į kitus darbo įsipareigojimus, kurie atims visą jūsų dėmesį, galite būti atleisti, jūsų įmonė gali apskritai nustoti naudoti programinę įrangą, kurią pataisėte. Vis dėlto kas nors vėliau gali norėti užbaigti tai, ką pradėjote. Tai turėtų būti įmanoma be jūsų dalyvavimo.

**Grąžinkite savo pataisas į vidų.** Jei dirbote su privačia kodo šaka, pasistenkite savo pakeitimus perkelti atgal į savo šaką. Gal net pavyko visai atsisakyti savo šakos!
