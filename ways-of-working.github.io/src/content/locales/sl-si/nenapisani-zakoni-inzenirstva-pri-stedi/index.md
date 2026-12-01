# Nenapisani zakoni inženirstva pri Stedi

Ta dokument povzema temelje inženirske kulture podjetja Stedi. Zaradi upoštevanja tega okvira se lahko razvoj izdelkov včasih ustavi z drsečim zvokom zavor. Samo delo je lahko dolgočasno in frustrirajoče. Napredek lahko traja večkrat dlje, kot bi trajal z drugimi metodami.

Ta vpliv je kratkoročen, nepomemben in navsezadnje nepomemben. Okvir je usklajen z našimi dolgoročnimi ambicijami; nič ni pomembnejše od ohranjanja visoke ravni na teh področjih.

To je razlika med načeli in preferencami: načela so tisto, kar storite ne glede na ceno - vse drugo je le preferenca.

### Ključna načela

* Zmanjšajte dolgoročno operativno garanje.

* Odpravite zapravljanje.

### Prakse

Naslednje prakse predstavljajo minimalno pričakovanje od vseh ekip:

* Varnost je naloga številka nič.

  * Nič ni pomembnejše od zavarovanja naših sistemov.

* Dajte prednost dežurstvu.

  * Uvedite temeljito, pragmatično opozarjanje in alarmiranje.

  * Izhodišče za opozorila in alarme naj bo nič.

  * Delo za odpravo vzrokov klicev dežurnih postavite pred vse drugo, razen varnosti.

* Vso infrastrukturo opredelite kot kodo.

  * Vso produkcijsko infrastrukturo opredelite kot kodo, od cevovodov za gradnjo in uvajanje do operativnih nadzornih plošč.

  * Avtomatizirajte posodobitve odvisnosti in uvajanja v produkcijo.

  * Vse odvisnosti ohranjajte posodobljene v vseh nearhiviranih repozitorijih.

  * Odvisnosti se lahko posodabljajo posamično ali v skupinah, v realnem času ali z določeno zamudo (zaradi varnosti ali udobja), vendar mora biti postopek avtomatiziran.

* Preiskujte metrike storitev, čase gradnje in stroške infrastrukture.

  * Pregledujte metrike storitev, čase gradnje in stroške infrastrukture (tako na zahtevo kot skupno porabo).

  * Cilj ni strogo zmanjševati teh metrik z neomejenimi naložbami, ki prinašajo padajoče donose, temveč odkriti napake v konfiguraciji ali izvedbi, ki povzročajo nepotrebno zapravljanje.

* Potegnite bolečino naprej.

  * Ko je prihodnost storitve zagotovljena (torej ko doseže ali bo kmalu dosegla GA), potegnite naprej tehnične težave, ki sčasoma postajajo težje (npr. nezdružljive spremembe, večje arhitekturne pomanjkljivosti).

### Prakse za prakse

"Po svojih najboljših močeh" ni učinkovito - če bi zadostovalo "po svojih najboljših močeh", bi bilo vse že na svojem mestu!

Namesto tega uvedite mehanizme za nenehno izboljševanje - na splošno: preventivne in/ali detektivske kontrole, kjer je to mogoče, s postopkom analize temeljnih vzrokov za vse izjeme.

## Izbira komponent

V boju proti entropiji uporabljamo naslednji okvir določanja prednosti za vrste komponent:

* Upravljani, "brezstrežniški" primitivi.

  * Kjer je le mogoče, uporabljajte upravljane, brezstrežniške (opredeljene kot "cenovni model glede na uporabo z malo ali nič načrtovanja zmogljivosti") primitive, tudi na račun funkcionalnosti.

  * Znotraj teh možnosti upravljanih storitev uporabite primitiv najvišjega reda, ki ustreza dani uporabi.

* Odprtokodne knjižnice in odprti standardi.

  * Kjer ni mogoče najti primerne upravljane storitve, uporabite odprtokodne knjižnice in sprejmite odprte standarde, kjer je le mogoče.

* Naša lastna koda in formati.

  * Ko so vse druge možnosti izčrpane, to zgradimo sami.

### Okvir izbire za vire komponent

* Optimizirajte za usklajen nabor komponent, namesto da izbirate najboljše v svojem razredu, tudi kadar obstajajo bolj privlačne ali priljubljene alternative.

* Pri izbiri nabora komponent vlagajte v nenehno kopičeče se ekosisteme, ki jih gradijo hitre organizacije, filozofsko usklajene s podjetjem Stedi. Trenutni ekosistemi vključujejo AWS (infrastruktura) in GitHub (izvorna koda, gradnja in uvajanje).

* Nove ekosisteme uvajajte na jasni meji (npr. GitHub za izvorno kodo, gradnjo in uvajanje kode; AWS za izvajanje kode), ne sredi sistema. Na primer, v sicer povsem AWS zaledju ne bi uporabili zbirke podatkov, gostovane pri PlanetScale.

## Preoblikovanja

Pogosto ugotovimo ustreznejše načine gradnje nečesa (torej ustreznejše glede na zgoraj navedeni okvir), potem ko smo že začeli ali ko smo končali. Na primer, morda začnemo s pisanjem lastne kode, nato pa kasneje ugotovimo, da je to, kar smo napisali, podobno neki odprtokodni knjižnici.

Kadar bo preoblikovanje:

* sčasoma lažje, počakamo, da bo lažje.

* sčasoma težje, ga izvedemo brez odlašanja.

Na splošno je okvir pri razmisleku o preoblikovanju vprašati se: če bi začeli znova danes in vedeli vse, kar vemo zdaj, ali bi to zgradili na ta novi način, ki ga obravnavamo? Če da, ali bo sčasoma lažje ali težje? Če bi to zgradili na novi način in bo sčasoma težje, to storite zdaj.

Kljub temu so obsežne lateralne migracije (prenos, ki ima za posledico funkcionalno enakovredno uporabniško izkušnjo) izjemno drage. Če je mogoče, se jim poskušamo izogniti.


## Komunikacija


### Razpravljanje o kompromisih

Kot vsi pristopi k gradnji programske opreme ima tudi pristop podjetja Stedi številne kompromise - med drugim, vendar zagotovo ne le:

* Upravljane storitve, odprtokodne knjižnice in odprti standardi imajo pogosto strmo krivuljo učenja in slabo dokumentacijo; pogosto so toge in jim manjka funkcionalnosti.

* Upravljane storitve je težje testirati, počasneje je iterirati z njimi in jih je težje diagnosticirati; so drage in imajo nepredvidljive načrte razvoja.

* Vzdrževanje infrastrukture kot kode je dolgočasno in boleče.

* Avtomatizirane posodobitve odvisnosti so moteče in nagnjene k napakam.

Ti isti kompromisi se bodo pojavljali znova in znova; naštevanje na vsakem razpotju je moteče in demoralizirajoče. Namesto tega osredotočite razprave na ublažitev. Na primer:

* "Glede na to, da bo to upravljano storitev težko enotno testirati, pripravimo načrt, kako lahko z zaupanjem dobavimo."

* "Ker je povratna zanka uvajanja v oblaku počasnejša od lokalnega razvoja, bi morali vlagati v orodja za pospešitev."

* "Dokumentacija v tej knjižnici AWS je skopa in zastarela, zato poskrbimo, da bomo zgodaj in pogosto prispevali nazaj, preden izgubimo kontekst."

* "Ta storitev AWS ne podpira funkcije, ki jo bomo potrebovali v prihodnje, zato dogovorimo sestanek z AWS PM, da vidimo, ali je na njihovem načrtu razvoja, preden jo zgradimo sami."

### Razpravljanje o ovirah

Tehnologija se hitro razvija. Vse funkcije in funkcionalnosti, ki jih uporabljamo danes, nekoč niso obstajale; funkcije in funkcionalnosti, ki jih danes ni, morda jutri obstajajo. Najpomembneje pa je, da funkcije in funkcionalnosti, za katere mislite, da danes ne obstajajo, morda že obstajajo.

Ko naletite na oviro ali navidezno slepo ulico - na primer, ko se zdi, da neka upravljana storitev ali knjižnica nečesa ne zmore - ločite med primerom, ko ste dokončno ugotovili, da nekaj ni podprto, in primerom, ko ste izčrpali ideje, ki ste se jih domislili, vendar niste dokončno dokazali, da to ni mogoče.

Z drugimi besedami: "odsotnost dokaza" ni "dokaz odsotnosti". Napačne ugotovitve nemožnosti so za nas izjemno drage, zlasti ker se napačna ugotovitev v enem kotičku podjetja Stedi razširi na celotno podjetje.

Nekaj je dokončno, ko lahko navedete povezavo do izvorne dokumentacije, ki potrjuje, da to ni mogoče.

* Sprejemljivo: "Lambda ne more teči dlje kot 15 minut - glej dokumentacijo: Function timeout - 900 seconds (15 minutes)."

* Nesprejemljivo: "X-ray ne podpira sledi med računi [brez navedbe vira]."

Ko ste poskusili več stvari, a vam ni uspelo, da bi delovalo, to ni dokončno.

* Sprejemljivo: "Nisem mogel zakleniti tega vira AWS prek vloge, omejene na najemnika. Tukaj je, kaj sem poskusil ..."

* Nesprejemljivo: "Dostop IAM, omejen na najemnika, za to ne bo deloval."

Če ste poskusili več stvari in vam ni uspelo, da bi nekaj delovalo, objavite kje: "Nisem mogel doseči, da bi to delovalo, in mi zmanjkuje idej/časa. Tukaj je, kaj sem poskusil ..." Najhitrejši način za izgubo verodostojnosti je napačno in avtoritativno razglasiti, da nekaj ni mogoče, ne da bi opravili delo, ki to podpira.

Po drugi strani pa, če vidite, da je nekaj razglašeno za nemogoče brez podporne dokumentacije, prosite za dokumentacijo. Če to opazite in ne zahtevate dokazov, ste znižali našo raven tehnične strogosti.

### Pisna komunikacija

Naš standard "Pomembne stvari zapišite" ne pomeni "beležite že izvedena dejanja".

Najpomembnejša funkcija pisanja je orodje za razmišljanje. Iz tega sledi, da bi moralo pisanje skoraj vedno prehajati dejanje, zlasti pri razvoju programske opreme.

Paul Graham je to lepo razložil v eseju, iz katerega sem spodaj povzel odlomke:

"Pisanje o nečem, tudi o nečem, kar dobro poznate, vam običajno pokaže, da tega niste poznali tako dobro, kot ste mislili. Oblikovanje idej v besede je stroga preizkušnja.

Ko nekaj objavite, je konvencija, da je to, kar ste napisali, to, kar ste mislili, preden ste napisali. To so bile vaše ideje in zdaj ste jih izrazili. Toda veste, da to ni res.

Ni samo to, da se morate zavezati določenim besedam, kar naredi pisanje tako zahtevno. Prava preizkušnja je branje tega, kar ste napisali. Pretvarjati se morate, da ste nevtralen bralec, ki nič ne ve o tem, kar je v vaši glavi, ampak samo to, kar ste napisali.

Morda obstajajo ljudje, katerih misli so tako popolnoma oblikovane, da kar tečejo naravnost v besede. Toda nikoli nisem poznal nikogar, ki bi to zmogel, in če bi srečal nekoga, ki bi trdil, da zmore, bi se mi zdelo to dokaz njegovih omejitev in ne sposobnosti. Pravzaprav je to v filmih trop: tip, ki trdi, da ima načrt za neko težko stvar, in ki ob nadaljnjem spraševanju potrka po glavi in reče "Vse je tu zgoraj". Vsi, ki gledajo film, vedo, kaj to pomeni. V najboljšem primeru je načrt nejasen in nepopoln. Zelo verjetno obstaja kakšna neodkrita napaka, ki ga popolnoma razveljavi.

V natančno opredeljenih domenah je mogoče v glavi oblikovati popolne ideje. Ljudje lahko na primer igrajo šah v glavi. In matematiki lahko nekaj matematike opravijo v glavi, čeprav se zdi, da si niso na jasnem glede dokaza nad določeno dolžino, dokler ga ne zapišejo. Toda to se zdi mogoče le pri idejah, ki jih lahko izrazite v formalnem jeziku.

Razlog, zakaj sem porabil toliko časa za utemeljitev te precej očitne točke, je, da vodi do druge, ki jo bodo mnogi ljudje našli šokantno. Če zapisovanje idej vedno naredi te bolj natančne in popolne, potem nihče, ki ni pisal o neki temi, nima popolnoma oblikovanih idej o njej. In nekdo, ki nikoli ne piše, nima popolnoma oblikovanih idej o ničemer netrivialnem.

Njim se zdi, da jih imajo, zlasti če niso vajeni kritično preučevati lastnega razmišljanja. Ideje se lahko zdijo popolne. Šele ko jih poskusite izraziti v besedah, odkrijete, da niso. Če torej svojih idej nikoli ne podvržete tej preizkušnji, ne boste le nikoli imeli popolnoma oblikovanih idej, ampak tega tudi nikoli ne boste opazili.

Izražanje idej v besedah zagotovo ne jamči, da bodo prave. Daleč od tega. Toda čeprav ni zadosten pogoj, je nujen."

Pisanje dokumenta ni formalno dejanje in prošnja nekoga za dokument o čem ni kazen ali mehanizem nadzora. Pisanje dokumenta je način:

* razkrivanja zahtev in predpostavk ter

* ustvarjanja jasnosti razmišljanja, ki izhaja iz teh zahtev in predpostavk.

Brez tega koraka naša programska oprema nima veliko upanja, da bo dolgoročno dosegala rezultate, ki jih želimo.

Upoštevajte, da dokument ni nujno v obliki proze - v nekaterih primerih je prava oblika dokumenta predlagana specifikacija API z označenimi seznami omejitev, načel ali zahtev. Cilj dokumenta je udejanjiti vaše razmišljanje in ga deliti z drugimi.

Za konec: vsi tukaj ne bi smeli pisati dokumentov. Nekateri ljudje želijo preprosto izvajati in tudi za to je dovolj prostora - toda če želite samo izvajati, boste izvajali načrt, arhitekturo ali implementacijo, opisano v dokumentu nekoga drugega. Naša domena je preveč zapletena in naše ambicije preveliki, da bi programsko opremo gradili samovoljno.
