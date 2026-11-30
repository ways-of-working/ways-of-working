# Inseneritöö kirjutamata seadused Stedis

See dokument kirjeldab Stedi insenerikultuuri nurgakive. Raamistikku järgides
võib tootearendus mõnikord täielikult seiskuda. Töö ise võib olla tüütu ja
masendav. Edasiminek võib võtta mitu korda rohkem aega kui teiste meetoditega.

See mõju on lühiajaline, ebaoluline ja lõppkokkuvõttes tähtsusetu. Raamistik
vastab meie pikaajalistele eesmärkidele; miski pole olulisem kui hoida kõigis
nendes mõõtmetes kõrget taset.

Just see ongi vahe põhimõtete ja eelistuste vahel: põhimõtted on see, mida
tehakse hinnast olenemata – kõik muu on pelgalt eelistus.

### Põhiseisukohad

* Vähenda pikaajalist operatiivset tüütut käsitööd.

* Kõrvalda raiskamine.

### Tavad

Järgmised tavad on kõigi meeskondade minimaalne ootus:

* Turvalisus on tööde nullpunkt.

  * Miski pole olulisem kui meie süsteemide turvamine.

* Eelista valveolekut.

  * Rakenda põhjalik ja pragmaatiline häirestamine ja alarmimine.

  * Häirete ja alarmide lähtetase peab olema null.

  * Eelista tööd, mis leevendab teavituste põhjuseid, kõigele muule peale
    turvalisuse.

* Määratle kogu infrastruktuur koodina.

  * Määratle kogu tootmiskeskkonna infrastruktuur koodina, alates ehitus- ja
    juurutuskonveieritest kuni operatiivsete töölaudadeni.

  * Automatiseeri sõltuvuste uuendamine ja tootmisse juurutamine.

  * Hoia kõik sõltuvused ajakohasena kõigis arhiveerimata hoidlates.

  * Sõltuvusi võib uuendada ükshaaval või partiidena, reaalajas või teatud
    viivitusega (turvalisuse või mugavuse pärast), kuid protsess peab olema
    automatiseeritud.

* Uuri teenuse mõõdikuid, ehitusaegu ja infrastruktuuri kulusid.

  * Vaata üle teenuse mõõdikud, ehitusajad ja infrastruktuuri kulud (nii
    päringu kohta kui ka kogukulu).

  * Eesmärk ei ole neid mõõdikuid piiramatu ja vähenevat tulu andva
    investeeringuga rangelt minimeerida, vaid tuua nähtavale konfiguratsiooni
    või teostuse vead, mis põhjustavad tarbetut raiskamist.

* Too valu ette.

  * Kui teenuse tulevik on kindel (st see jõuab või jõuab peagi üldkättesaadavuse
    etappi), too ette tehnilised probleemid, mis aja jooksul raskenevad (nt
    tagasiühilduvuseta muudatused; suured arhitektuurilised puudused).

### Tavade tavad

„Parim pingutus” on ebatõhus – kui „parim pingutus” oleks piisav, oleks kõik
juba paigas!

Selle asemel rakenda pideva parendamise mehhanisme – üldiselt: võimaluse korral
ennetavaid ja/või tuvastavaid kontrolle ning iga erandi puhul algpõhjuse
analüüsi protsessi.

## Komponentide valik

Võitluses entroopiaga kasutame komponenditüüpide jaoks järgmist prioriteetide
raamistikku:

* Hallatavad „serverita” primitiivid.

  * Kasuta hallatavaid serverita (määratlus: „kasutuspõhine hinnastamine, mis
    nõuab vähe või üldse mitte mahuplaneerimist”) primitiive kus iganes võimalik,
    isegi funktsionaalsuse arvelt.

  * Nende hallatavate teenuste valikus kasuta kõrgeima taseme primitiivi, mis
    antud kasutusjuhtumile sobib.

* Avatud lähtekoodiga teegid ja avatud standardid.

  * Kui sobivat hallatavat teenust ei leidu, kasuta avatud lähtekoodiga teeke ja
    võta kus iganes võimalik kasutusele avatud standardid.

* Meie oma kood ja vormingud.

  * Kui kõik muud võimalused on ammendatud, ehita see ise.

### Komponentide allikate valiku raamistik

* Optimeeri sidusat komponentide kogumit, mitte parimate lahenduste valimist
  igas kategoorias, isegi kui leidub veenvamaid või populaarsemaid alternatiive.

* Komponentide kogumi valimisel investeeri pidevalt kasvavatesse ökosüsteemidesse,
  mille on loonud kiire tempoga organisatsioonid, kelle filosoofia on Stediga
  kooskõlas. Praegused ökosüsteemid on AWS (infrastruktuur) ja GitHub
  (lähtekoodihaldus, ehitus ja juurutamine).

* Too uusi ökosüsteeme sisse selge piiri kohalt (nt GitHub lähtekoodihalduseks,
  ehitamiseks ja koodi juurutamiseks; AWS koodi käitamiseks), mitte süsteemi
  keskel. Näiteks ei kasutaks me PlanetScale'is majutatud andmebaasi muidu
  täielikult AWS-il põhinevas taustasüsteemis.

## Ümberkorraldused

Sageli leiame pärast alustamist või pärast valmimist sobivama viisi millegi
ehitamiseks (st sobivama ülalloetletud raamistiku järgi). Näiteks võime alustada
oma koodi kirjutamisest ja hiljem mõista, et kirjutatu sarnaneb mõne avatud
lähtekoodiga teegiga.

Kui ümberkorraldus:

* muutub ajas lihtsamaks, ootame, kuni see lihtsamaks muutub.

* muutub ajas raskemaks, teeme selle viivitamata.

Ümberkorralduse kaalumisel on üldine raamistik küsida: kui alustaksime täna uuesti
ja teaksime kõike, mida nüüd teame, kas ehitaksime selle selle uue kaalutava
viisiga? Kui jah, siis kas see muutub ajas lihtsamaks või raskemaks? Kui sa
ehitaksid selle uuel viisil ja see muutub ajas raskemaks, tee seda kohe.

Siiski on ulatuslikud külgmised migratsioonid (tõstmine-ja-viimine, mille
tulemuseks on funktsionaalselt samaväärne kliendikogemus) äärmiselt kulukad. Püüame
neid võimaluse korral vältida.


## Suhtlus


### Kompromisside arutamine

Nagu kõik tarkvaraehituse lähenemised, kaasnevad ka Stedi lähenemisega paljud
kompromissid – sealhulgas, kuid mitte ainult:

* Hallatavatel teenustel, avatud lähtekoodiga teekidel ja avatud standarditel on
  sageli järsk õppimiskõver ja kehv dokumentatsioon; need on sageli paindumatud
  ja neil puudub funktsionaalsus.

* Hallatavaid teenuseid on raskem testida, nende vastu on aeglasem iteratsioone
  teha ja neid on raskem diagnoosida; need on kallid ja nende arengukavad on
  ettearvamatud.

* Infrastruktuuri hoidmine koodina on tüütu ja valus.

* Automatiseeritud sõltuvuste uuendused on häirivad ja vigaderohked.

Needsamad kompromissid kerkivad üles ikka ja jälle; nende loetlemine igas
otsustuspunktis on häiriv ja demoraliseeriv. Selle asemel keskenda arutelud
leevendamisele. Näiteks:

* „Arvestades, et seda hallatavat teenust on raske ühiktestida, töötame välja
  plaani, kuidas saaksime enesekindlalt tarnida.”

* „Kuna pilvejuurutuse tagasisideahel on aeglasem kui kohalik arendus, peaksime
  investeerima tööriistadesse, mis seda kiirendavad.”

* „Selle AWS-i teegi dokumentatsioon on hõre ja aegunud, seega tagame, et
  panustame sellesse varakult ja sageli, enne kui kontekst kaob.”

* „See AWS-i teenus ei toeta funktsiooni, mida meil hiljem vaja läheb, seega
  kutsume kokku koosoleku AWS-i tootejuhiga, et uurida, kas see on nende
  arengukavas, enne kui hakkame seda ise ehitama.”

### Takistuste arutamine

Tehnoloogia areneb kiiresti. Kõik funktsioonid ja võimalused, mida täna
kasutame, olid kunagi olemas olemata; funktsioonid ja võimalused, mida täna pole,
võivad homme olemas olla. Kõige olulisem: funktsioonid ja võimalused, mis sinu
arvates täna puuduvad, võivad juba olemas olla.

Takistuse või näiliselt ummikseisu korral – näiteks kui paistab, et teatud
hallatav teenus või teek ei suuda midagi teha – tee vahet, kas oled lõplikult
tuvastanud, et midagi ei toetata, või oled ammendanud oma ideed, kuid pole
lõplikult tõestanud, et see on võimatu.

Teisisõnu: „tõendite puudumine” ei ole „puudumise tõendus”. Valed otsused
võimatuse kohta on meile äärmiselt kulukad, eriti sellepärast, et vale otsus
Stedi ühes nurgas levib kogu Stedisse.

Midagi on lõplikult tuvastatud siis, kui saad esitada lingi
algdokumentatsioonile, mis kinnitab, et see pole võimalik.

* Vastuvõetav: „Lambda ei saa töötada kauem kui 15 minutit – vt dokumentatsiooni:
  Function timeout – 900 seconds (15 minutes).”

* Vastuvõetamatu: „X-ray ei toeta kontodevahelisi jälgi [viide puudub].”

Kui oled proovinud mitmeid asju, kuid pole suutnud seda tööle saada, ei ole see
lõplik.

* Vastuvõetav: „Ma pole suutnud selle AWS-i ressurssi üürnikupõhise rolli kaudu
  lukustada. Siin on, mida olen proovinud…”

* Vastuvõetamatu: „Üürnikupõhine IAM-i juurdepääs ei tööta selle jaoks.”

Kui oled proovinud mitmeid asju ja pole suutnud midagi tööle saada, postita
kuhugi: „Ma ei ole suutnud seda tööle saada ja mul hakkavad ideed/aeg otsa
saama. Siin on, mida olen proovinud…” Kiireim viis siin usaldust kaotada on
valesti ja autoriteetselt kuulutada, et midagi pole võimalik, ilma et oleksid
teinud tööd, mis seda toetaks.

Teisalt, kui näed midagi võimatuks kuulutatuna ilma toetava dokumentatsioonita,
küsi dokumentatsiooni. Kui näed seda juhtumas ja ei küsi seda toetavat tööd,
oled langetanud meie tehnilise rangsuse latti.

### Kirjalik suhtlus

Meie standard „Kirjuta olulised asjad üles” ei tähenda „registreeri juba
tehtud tegevusi”.

Kirjutamise kõige olulisem ülesanne on olla mõtlemise tööriist. Sellest tuleneb,
et kirjutamine peaks peaaegu alati eelnema tegutsemisele, eriti tarkvaraarenduses.

Paul Graham selgitas seda ilusti essees, millest olen allpool katkendeid võtnud:

„Millestki kirjutamine, isegi millestki, mida hästi tunned, näitab tavaliselt, et
sa ei tundnud seda nii hästi, kui arvasid. Ideede sõnadesse panemine on range
proovikivi.

Kui oled midagi avaldanud, on kombeks, et kirjutatu oli see, mida mõtlesid enne
kirjutamist. Need olid sinu ideed ja nüüd oled need väljendanud. Kuid sa tead, et
see ei vasta tõele.

Kirjutamist ei tee nii nõudlikuks ainult see, et pead oma ideed konkreetsete
sõnadega fikseerima. Tõeline proovikivi on kirjutatu lugemine. Pead teesklema
neutraalset lugejat, kes ei tea midagi sellest, mis on sinu peas, vaid ainult
seda, mida kirjutasid.

Võib olla inimesi, kelle mõtted on nii täiuslikult vormunud, et need voolavad
otse sõnadeks. Kuid ma pole kunagi tundnud kedagi, kes seda suudaks, ja kui
kohtaksin kedagi, kes väidaks seda suutvat, tunduks see pigem tema piirangute kui
võimete tõendina. Tõepoolest, see on filmides tuntud kujund: tüüp, kes väidab, et
tal on plaan mõne raske asja tegemiseks, ja kes lisaküsimuste peale koputab
oma pähe ja ütleb: „See on kõik siin.” Kõik filmi vaatajad teavad, mida see
tähendab. Parimal juhul on plaan ebamäärane ja poolik. Väga tõenäoliselt on seal
mõni avastamata viga, mis muudab selle täielikult kehtetuks.

Täpselt määratletud valdkondades on võimalik moodustada terviklikke ideid
peas. Inimesed oskavad näiteks malet peas mängida. Ja matemaatikud suudavad
mingil määral matemaatikat peas teha, ehkki nad ei tundu olevat tõestuses kindlad
üle teatud pikkuse enne, kui selle üles kirjutavad. Kuid see paistab olevat
võimalik ainult ideedega, mida saab väljendada formaalses keeles.

Põhjus, miks olen nii kaua seda üsna ilmset punkti rajanud, on see, et see viib
teiseni, mis paljudele tundub šokeeriv. Kui ideede kirjapanek teeb need alati
täpsemaks ja täielikumaks, siis ükski inimene, kes pole teemast kirjutanud, ei
oma sellest täielikult kujunenud ideid. Ja see, kes ei kirjuta kunagi, ei oma
täielikult kujunenud ideid ühestki mittetriviaalsest asjast.

Neile tundub, nagu oleks neil need olemas, eriti kui nad pole harjunud oma
mõtlemist kriitiliselt uurima. Ideed võivad tunduda täielikud. Alles siis, kui
püüad neid sõnadesse panna, avastad, et need pole seda. Nii et kui sa ei allutaks
oma ideid kunagi sellele proovile, siis mitte ainult ei saa sul kunagi olema
täielikult kujunenud ideid, vaid sa ei saa seda ka kunagi aru.

Ideede sõnadesse panemine kindlasti ei garanteeri, et need on õiged. Kaugeltki
mitte. Kuid ehkki see pole piisav tingimus, on see vajalik.”

Dokumendi kirjutamine ei ole formaalne žest ja kellegi käest dokumendi küsimine
millegi kohta ei ole karistus ega kontrollimehhanism. Dokumendi kirjutamine on
viis:

* tuua nähtavale nõuded ja eeldused ning

* viia nendest nõuetest ja eeldustest tulenev arutluskäik selgeks.

Ilma selle sammuta pole meie tarkvaral lootustki pikas perspektiivis soovitud
tulemusi anda.

Pane tähele, et dokument ei pea tingimata olema proosavormis – mõnel juhul
võib dokumendi õige vorm olla pakutud API spetsifikatsioon koos täppisloenditega
piirangutest, põhimõtetest või nõuetest. Dokumendi eesmärk on teha oma mõtlemine
käegakatsutavaks ja jagada seda teistega.

Lõpumõttena: mitte kõik ei pea siin dokumente kirjutama. Mõni tahab lihtsalt
teostada ja selleks on samuti piisavalt ruumi – kuid kui tahad lihtsalt
teostada, siis teostad kellegi teise dokumendis kirjeldatud plaani, arhitektuuri
või teostust. Meie valdkond on liiga keeruline ja meie ambitsioonid liiga suured,
et tarkvara suvaliselt ehitada.
