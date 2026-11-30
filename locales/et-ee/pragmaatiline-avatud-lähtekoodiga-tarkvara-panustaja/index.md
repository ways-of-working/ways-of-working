# Pragmaatiline avatud lähtekoodiga tarkvara panustaja

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Väljavõte, keskendumiseks toimetatud.

Sisukord:

* Samm 0: Räägi juristidega
* Samm 1: Uuri olukorda
* Samm 2: Hangi hooldajate toetus
* Samm 3: Tee töö ära
* Samm 4: Tee ka muu töö
* Samm 5: Lõpusirge
* Samm 6: Vormista lõpp

Mul on vahel tunne, et palgalised programmeerijad kardavad avatud lähtekoodi parandada või laiendada mõne järgmise põhjuse või nende kombinatsiooni tõttu:

* Nad ei pea seda oma töö osaks.

* Nende tööandja ei pea seda nende töö osaks ja/või tal puudub vajalik õiguslik taristu ja tahe.

* Nad on varem pettunud tagasi lükatud või tähelepanuta jäetud muudatusettepanekute tõttu.

* Nad muretsevad kogu protsessiga kaasneva ajakulu pärast.

Need on mõistetavad takistused ja ma tahaksin neid maha võtta. Laiemalt on sellel juhendil kaks eesmärki.

Esiteks loodan innustada hoidma avatud lähtekoodiga tarkvara kehastatud jagatud teadmisi. Eriti kui töötad suuremahulises keskkonnas või võtad vara kasutusele paljulubavaid uusi tehnoloogiaid, on sul suurepärane võimalus märgata probleeme ja parendusvõimalusi, millest võidavad kõik.

Teiseks soovin pakkuda tegevuskava, kuidas seda tööd edukalt teha, ning panna paika ootused selle kohta, mida võid oodata sina ja mida oodatakse sinult. Olen aastate jooksul panustanud paljudesse projektidesse, tavaliselt järgides mustrit: leian koodi, mis lahendab 95% minu probleemist, ja panustan tagasi ülejäänud 5%. Olen töötanud põhjalikumalt ka ühes avatud lähtekoodiga kogukonnas, OpenStackis, kus avalikud panused ja hajutatud koordineerimine on tavapärane.


## Samm 0: Räägi juristidega

**Enne kui midagi muud teed, hangi oma õigusosakonna heakskiit.** Isegi kui panustad projekti, millel pole panustaja litsentsilepingut (Contributor License Agreement, CLA), on sul kohustus tagada, et sa ei lisa riski oma ettevõttele ega endale. Ideaalis lõpeb see vestlus heakskiiduga allkirjastada läbi vaadatud CLA-d; ettevõtte CLA-d (CCLA), kui projekt neid toetab, võimaldavad litsentse meeskonna uutele liikmetele ise vormistada ja on tunduvalt tulevikukindlamad kui ühe töötajaga seotud isiklikud CLA-d.

See võib olla üsna vaevarikas, kuid minu kogemuse järgi on see peamiselt ajaküsimus. Võib minna vaja kannatlikkust, et tutvustada kõigile huvigruppidele avatud lähtekoodile tagasi panustamise ärilist põhjendust ja võimalikke riske. Tavaliselt toetun järgmisele argumentatsioonile:

* Kasutame praegu avatud lähtekoodiga süsteemi X ja see pakub ärilist väärtust oma võimaluste ja kuluefektiivsuse kaudu, st tavaliselt on see tasuta – „nagu õlu“.

* Siiski ei suuda see ilma muudatusteta täita mõnda uut ärivajadust.

* Muutmisele kuluv vaev on väike võrreldes piirangust möödaminemisega.

* Meil pole vaja avalikustada oma suletud koodi ja me ei avalikusta seda.

* Koodi privaatne kohandamine (hargnemine ehk forkimine) toob kaasa pikaajalise hoolduskoormuse ja lisab riski. Tõenäoliselt muudetakse X-i tulevikus viisil, mis nõuab meie kohandusi märkimisväärselt ümber teha ja takistab meil seega turvauuenduste tegemist.

* Koodi avalik kohandamine vähendab seda riski ja (eriti kui X on valdkonnas tuntud) võib isegi meelitada uusi talente, suurendades ettevõtte nähtavust.

* X-i panustamine on seega ettevõtte huvides.

**Ma pole kunagi näinud selle argumendi läbikukkumist, kui motivatsiooni on piisavalt.** Kuid olen kindel, et erandeid on. Tasub meeles pidada, et sa ei argumenteeri töö tegeliku tegemise, ajakulu hindamise ega investeeringutasuvuse poolt; sa põhjendad võimalust. Siiski peaksid olema valmis tooma konkreetseid näiteid panuste liikide kohta, mida võiksid teha.

## Samm 1: Uuri olukorda

**Näen sageli, et arendajad jätavad selle sammu vahele ja esitavad kohe muudatuse.** See võib tekitada pettumust nii sinus kui ka hooldajates. Kiire pilk kehtivale panustamisprotsessile ja hooldajate olukorda panemine hoiab selliseid probleeme sageli ära.

**Milline on panustamisprotsess?** Kas pead kõigepealt CLA allkirjastama? Kas hoidlas (repo) on tõmbepäringud (pull request) teretulnud? Kas leiad näiteid väljastpoolt tulnud panustest? Kuidas hooldajad panustamistaotlusele reageerisid? Kas sellest on midagi õppida?

**Kui aktiivsed hooldajad on?** Kas nad vaatavad muudatusi läbi iga päev või tundub see juhuslikum? Kas märkad mustreid selles, kuidas ja millal nad päringutele vastavad? Kas kasutusel on jagatud hooldajate mudel või on üks omanik? Kui jagatud, siis kes tundub viimasel ajal kõige aktiivsem?

**Kui kaua see realistlikult aega võtab?** Kui suur on viivitus tõmbepäringu avamise ja selle liitmise vahel? Kui suur osa sellest on ootamine muudatuse autorile ja kui suur osa hooldajate tagasisidele? Mitu muudatust arvad vaja minevat ja kas need tuleb teha järjestikku? Nende põhjal saab tavaliselt umbkaudse hinnangu, kuid mul on ka rusikareegel: veaparanduse jõudmiseks arvesta kahe nädala kuni ühe kuuga ning suurema funktsionaalsuse puhul kolme kuu kuni aastaga. Suur osa sellest sõltub sellest, kui palju tähelepanu sa protsessi hoolitsemisele pühendad.

## Samm 2: Hangi hooldajate toetus

**Väikeste muudatuste puhul võib selle sammu tavaliselt vahele jätta.** Kuid kui kavatsed koodibaasis teha märkimisväärseid muudatusi, muudab siia aja investeerimine kogu protsessi palju sujuvamaks. Sinu eesmärk on leida vähemalt üks hooldaja, kes sinu muudatust toetab ja eest veab.

**Kohtu hooldajatega seal, kus nemad on.** Kas neil on Slacki kanal muudatuste koordineerimiseks ja info jagamiseks? Kahenädalane erihuvirühma (special interest group, SIG) kohtumine? E-posti listi? Selgita välja nende eelistatud suhtlusviis ja tutvusta end siis. Räägi veidi, kes sa oled ja miks soovid projekti panustada ning millist probleemi üritad lahendada.

**Järgi ametlikku ettepanekute protsessi.** Kui projektis on kasutusel ettepanekute süsteem (nt Kubernetes Enhancement Proposal [KEP]), uuri, kuidas ettepanekut esitada. Võid hooldajatega enne ettepaneku tegemist rääkida või neid pärast ettepaneku esitamist teavitada. Siiski pean „sooja üleandmist“ siin oluliseks: võta hooldajatega isiklikult ühendust ja anna teada, et oled arutelule avatud ja suhtud tõsiselt olulise panuse andmise protsessi alustamisse.

**Lepi kokku ulatuses ja pea dokumenteeritud jälge.** Kui jõuad hooldajatega vesteldes kokkuleppele, milline on sinu panuse ulatus ja, mis oluline, mida võib pidada ulatusest väljapoole jäävaks, kirjuta see kindlasti kuhugi avalikult üles. See võib anda konteksti teistele hooldajatele, kes tööd hiljem läbi vaatavad. Üldiselt peaks see info olema ka ettepanekudokumendis, kui selline protsess on olemas, kuid teised kirjed on siiski kasulikud.

## Samm 3: Tee töö ära

**Ära karda forkida.** Mõni võpatab sõna „fork“ peale. Isiklikult teen avatud lähtekoodi panuste kallal töötades alati projektist forki, teen muudatused seal ja kasutan forki mõnda aega sisemiselt. Sa teed kompromissi tarne kiiruse (muudatuse kohene kasutuselevõtt) ja hoolduskoormuse (oma forki kaasaskandmine uuendustes) vahel; minu töökohtades on esimene tavaliselt olulisem kui teine, olenevalt sellest, kui tihti ootad ülesvoolu (upstream) muudatusi sisse tõmbama. Sisemine forkimine lubab ka muudatusi päris keskkonnas karmilt proovile panna enne, kui need ülesvoolu esitad. Leian nii sageli vigu või saan parandada eksliku arusaama sellest, kuidas miski praktikas töötab.

**Tööta tagurpidi oma konkreetsest soovitud tulemusest.** Püüa leida üldine mehhanism, mis aitab selle tulemuse (ja võib-olla ka teiste) saavutada. Näiteks selles vanas webpacki muudatuses soovisin võimalust panna Giti commiti SHA webpackiga ehitatud failide nimedesse. Selle konkreetse juhtumi otse kodeerimise asemel pakkusin välja viisi, kuidas lubada pluginatel toetada uusi failinimemustri kohahoidjaid. See võimaldas mul oma vajaduse lahendada eraldi pluginas ja tundub, et see on aastate jooksul olnud kasulik ka teistele.

**Lisa teste.** Kui leidsid koodist vea, tähendab see tõenäoliselt, et selle käitumise jaoks polnud piisavalt head testi. Lisa test, mis ebaõnnestub ilma sinu muudatuseta ja õnnestub sinu muudatusega. Kui lisad uut funktsionaalsust, taga hea katvus. Hooldajad vastutavad lõpuks sinu koodi vigade eest ja sinu ülesanne on seda koormust võimalikult palju vähendada. Mõnikord puudub vajalike testide väljendamiseks sobiv testitaristu. Sel juhul küsi hooldajatelt nende arvamust, kuidas edasi minna; sageli on nad nõus väiksema testikatvusega, sest otsivad ise üldist lahendust koodi selle osa testimiseks.

**Hoia iga muudatus üks aatomlik muudatus.** „Muudatuse“ definitsioon on siin tõlgendatav. Kui töötad avatud lähtekoodiga projektis ulatuslikult ja realiseerid suurt funktsionaalsust, mis puudutab paljusid koodi osi, peaksid tõenäoliselt jaotama iga teostuse osa eraldi muudatuseks, mis puudutab koodibaasi alamosa. See töötab kõige paremini, kui sinu töö laiem kontekst on teada ja ametlikult jälgitav; kõigil projektidel pole sellist taristut. Mulle meeldib hoida oma muudatused piiritletud, et vähendada ülevaatajale kontekstikoormust. Näiteks suurema funktsionaalsuse kallal töötades tuvastasin kõigepealt ühe (üsna suure) refaktoreerimise, mis muudaks funktsionaalsuse realiseerimise lihtsamaks. Esitasin selle jaoks ühe muudatuse ja seejärel ühe muudatuse funktsionaalsuse minimaalseks teostuseks.

**Kui sinu aatomlik muudatus on ikka suur, jaga see iteratiivseteks commitideks.** Viimases näitemuudatuses jaotasin selle mitmeks commitiks, et seda oleks lihtsam üle vaadata ja mõttekäiku näha. Oleksin võinud need commitid jagada eraldi tõmbepäringuteks, kuid mulle tundus, et ülevaatajate kognitiivne koormus on väiksem, kui kõik on ühes tõmbepäringus, millele saab viidata ja mida saab iteratiivselt täiendada. Kui commitid on nii üles ehitatud, saad need hiljem alati eraldi päringuteks jagada.

**Hoia refaktoreerimine miinimumis.** Sul võib tekkida kiusatus koodi muid osi, mis sinu koodiga otseselt seotud pole, „puhtamaks teha“. See võib olla raske, kuid püüa neile impulssidele mitte järele anda. Iga tarbetu refaktoreerimine, eriti kui see puudutab koodi loetavust või stiili, suurendab ülevaataja tööd ja segab sõnumit selle kohta, mida sa oma muudatusega tegelikult saavutada püüad. Piira refaktoreerimine vaid sellega, mis on sinu muudatuse võimaldamiseks vajalik. Hiljem võid tagasi tulla ja refaktoreerimise teha, kui soovid. Muudatuspäringud on ka hea võimalus küsida hooldajatelt, mida nad sellisest refaktoreerimisest tulevikus arvaksid, mis annab sulle varase toetuse.

**Säilita tagasiühilduvus.** Avatud lähtekoodiga projekte kasutatakse laialdaselt ja sa ei saa teada kõiki viise, kuidas seda täna kasutatakse. Tõenäoliselt oled mõnikord kannatada saanud, kui teek muudab vaikekäitumist või API pinda ilma suure versiooniuuenduseta. Suured versioonid on avatud lähtekoodiga koodibaasi jaoks suured sammud ja kui seod oma muudatuse tagasiühilduvust murdva väljalaskega, pikendab see oluliselt aega, enne kui sinu muudatus kättesaadavaks saab. Seetõttu tee kõik selleks, et sinu tegevus ei murraks olemasolevat käitumist.

## Samm 4: Tee ka muu töö

**Kirjuta hea dokumentatsioon.** Peaksid kirjutama dokumentatsiooni kõigile uutele võimalustele, mida projekti lisad. Mõnikord tuleb lisada täiesti uus dokumentatsiooniosa! Ma ei usu, et pean dokumentatsiooni kasulikkust põhjendama ega seda, kui masendav võib olla, kui dokumentatsioon on halvasti puudu. Kui see ülesanne on sinu jaoks eriti raske, siis arvan, et suured keelemudelid (LLM-id) on tänapäeval dokumentatsiooni kirjutamises päris head ja võiksid olla hea tööriist funktsiooni toimimise kokkuvõtmiseks tarbitavamas vormis. Ma pole seda ise veel proovinud ja kirjutan kogu dokumentatsiooni endiselt käsitsi.

**Näited on samuti dokumentatsioon.** Tavaliselt on avatud lähtekoodi tehniline dokumentatsioon „tehnilise teatmiku“ tüüpi. See on aga vaid üks dokumentatsiooni liik. Näited lisavad „kuidas-teha“ maiku ja mõnikord on näitamine tõesti parem kui rääkimine. Kui lisad koodile uue funktsiooni, peaksid esitama mõned näited selle kasutamisest.

## Samm 5: Lõpusirge

**Võta hooldajatega ise ühendust.** Kasuta suurema muudatuse puhul neid kanaleid ja kontakte, mille lõid Sammus 2. Hooldajad võivad soovida sinu muudatust oma protsessi osana ametlikult arutada ja etteteatamine, et sinu muudatus on ülevaatuseks valmis, aitab neil otsustada, kuidas seda prioritiseerida. Väiksemate muudatuste puhul ma seda tavaliselt ei tee, sest mulle tundub veidi tüütu hooldajaid pingida millegi pärast, millest nad on muudatuspäringu enda kaudu juba sisuliselt teavitatud.

**Tuleta viisakalt perioodiliselt meelde, et suurendada nähtavust.** Kui mul on raskusi muudatuspäringule tähelepanu saamisega, ootan tavaliselt nädala või kaks ning pingin siis ilusasti mõnda hooldajat ja palun neil muudatusele pilk peale visata või anda teada, kas ma peaksin veel midagi tegema. Kui see esimesel korral ei aita, teen seda uuesti umbes nädala pärast. Kui möödub kuu või nii, hakkan olema leidlikum ja vaatan, kas saan neid kätte mõnel muul sobival avalikul sotsiaalkanalil. Ole alati viisakas ja kindlasti mitte pealetükkiv; kuigi arvad end projekti aitavat, võtad sa ka hooldajate aega ja tähelepanu.

**Niipea kui hooldajate tähelepanu saad, tegutse kohe.** Eriti suuremate päringute puhul püüa pärast koodi esmast ülevaatust tagasisidele vastata umbes ühe päeva jooksul. See hoiab muudatuse arutelu kõigi jaoks üsna värskena. Hooldaja kulutas just aega, et sinu tööst konteksti omandada, ja minu kogemuse järgi hindavad nad kommentaaridele kiiret reageerimist. Seda võib olla raske tasakaalustada, olenevalt sinu enda töökohustustest. Püüan seada ootused nii, et kui muudatus on lõppjärgus, peaks mul olema puhvriks eraldatud mõni tööaeg.

## Samm 6: Vormista lõpp

**Kui jõudsid siia, siis sinu muudatus võeti vastu!** Alati on suurepärane tunne (kergendus?), kui näed liitmise edukalt lõppevat. See ei juhtu alati — mul on mõned tõmbepäringud, mis on aastaid seisnud ja kogunud vaikselt kurbi „+1“ kommentaare. Pragmaatilise panustajana pole see eriti suur asi, sest see viitab tavaliselt sellele, et koodi areng on aeglane ja seetõttu pole oma forki hooldamine väga töömahukas.

**Täna hooldajaid, kes sinu koodi üle vaatasid.** Hooldajaks olemine on sageli tänamatu töö, nii et siiras aitäh läheb pikalt maksma. Õpin avatud lähtekoodi hooldajatega koodiülevaatustest sageli palju ja pean seda kingituseks. Võid jätta tänu oma muudatuse vestlusesse või pöörduda otse nende poole, olenevalt sellest, mis tundub varasemat suhtlust arvestades sobivam.

**Vähenda oma bussifaktorit.** Kas alustasid pikema seotud funktsioonide komplekti kallal tööd? Kui jah, siis dokumenteeri kuskil selgelt, millised on töö järgmised sammud. Võib juhtuda mida iganes. Sa võid sattuda teistesse tööülesannetesse, mis nõuavad kogu su tähelepanu, sind võidakse koondada või su ettevõte võib lõpetada sinu paigatud tarkvara kasutamise. Ometi võib keegi hiljem tulla ja soovida alustatu lõpule viia. See peaks olema võimalik ka sinu osaluseta.

**Too oma muudatused tagasi sisemiselt.** Kui oled töötanud koodi privaatse forki kallal, siis tööta selle nimel, et tuua oma muudatused tagasi oma forki. Võib-olla oled isegi teinud võimalikuks oma forki kasutamise täielikult lõpetada!
