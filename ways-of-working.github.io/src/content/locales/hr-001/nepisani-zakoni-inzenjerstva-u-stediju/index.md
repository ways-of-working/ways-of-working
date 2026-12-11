# Nepisani zakoni inženjerstva u Stediju

Ovaj dokument bilježi temelje Stedijeve inženjerske kulture. Kao posljedica slijeđenja ovog okvira, razvoj proizvoda ponekad može doći do potpunog zastoja. Sam rad može biti zamoran i frustrirajuć. Napredak može trajati višestruko dulje nego kada bismo koristili druge metode.

Taj je utjecaj kratkoročan, zanemariv i naposljetku nebitan. Okvir je usklađen s našim dugoročnim ambicijama; ništa nije važnije od održavanja visoke razine u ovim dimenzijama.

To je razlika između načela i sklonosti: načela su ono što činite bez obzira na cijenu - sve ostalo je samo sklonost.

### Ključne postavke

* Svedite dugoročni operativni napor na minimum.

* Uklonite rasipanje.

### Prakse

Sljedeće prakse predstavljaju apsolutni minimum očekivanja od svih timova:

* Sigurnost je posao broj nula.

  * Ništa nije važnije od osiguravanja naših sustava.

* Dajte prednost dežurstvima (on-call).

  * Uvedite temeljito, pragmatično uzbunjivanje i alarmiranje.

  * Očekuje se da je osnovna razina upozorenja i alarma nula.

  * Dajte prednost radu na otklanjanju uzroka poziva iznad svega ostalog, osim sigurnosti.

* Definirajte svu infrastrukturu kao kod.

  * Definirajte svu produkcijsku infrastrukturu kao kod, od cjevovoda za izgradnju i isporuku do operativnih nadzornih ploča.

  * Automatizirajte ažuriranje ovisnosti i isporuke u produkciju.

  * Održavajte sve ovisnosti ažurnima u svim nearhiviranim repozitorijima.

  * Ovisnosti se mogu ažurirati pojedinačno ili u skupinama, u stvarnom vremenu ili s određenim odgodom (radi sigurnosti ili praktičnosti), ali proces mora biti automatiziran.

* Istražujte metrike servisa, vrijeme izgradnje i troškove infrastrukture.

  * Pregledavajte metrike servisa, vrijeme izgradnje i troškove infrastrukture (i po zahtjevu i ukupnu potrošnju).

  * Cilj nije strogo minimizirati te metrike neograničenim ulaganjem koje donosi sve manje koristi, nego otkriti nedostatke u konfiguraciji ili implementaciji koji uzrokuju nepotrebno rasipanje.

* Povucite bol unaprijed.

  * Kada je budućnost servisa osigurana (to jest, kada dosegne ili će uskoro dosegnuti GA), povucite unaprijed tehničke probleme koji s vremenom postaju teži (npr. promjene koje nisu unatrag kompatibilne; veći arhitektonski nedostaci).

### Prakse za prakse

"Najbolji trud" je neučinkovit - da je "najbolji trud" sve što je potrebno, sve bi već bilo na mjestu!

Umjesto toga, uvedite mehanizme za stalno poboljšavanje - općenito: preventivne kontrole i/ili detektivne kontrole gdje god je moguće, s procesom analize temeljnog uzroka za sve iznimke.

## Odabir komponenti

U borbi protiv entropije koristimo sljedeći okvir prioriteta za vrste komponenti:

* Upravljani, "serverless" primitivi.

  * Koristite upravljane, serverless (definirano kao "naplata prema korištenju uz malo ili nimalo planiranja kapaciteta") primitive gdje god je moguće, čak i po cijenu funkcionalnosti.

  * Unutar tih opcija upravljanih servisa koristite primitiv najviše razine koji odgovara pojedinom slučaju uporabe.

* Biblioteke otvorenog koda i otvoreni standardi.

  * Tamo gdje se ne može naći prikladan upravljani servis, koristite biblioteke otvorenog koda i usvajajte otvorene standarde gdje god je moguće.

* Vlastiti kod i formati.

  * Kada su sve druge mogućnosti iscrpljene, izgradite sami.

### Okvir odabira za izvore komponenti

* Optimizirajte za povezan skup komponenti umjesto odabira najboljih u svakoj kategoriji, čak i kada postoje privlačnije ili popularnije alternative.

* Pri odabiru skupa komponenti ulažite u ekosustave koji se neprestano nadograđuju, a koje grade organizacije velike brzine i filozofski usklađene sa Stedijem. Trenutni ekosustavi uključuju AWS (infrastruktura) i GitHub (izvorni kod, izgradnja i isporuka).

* Nove ekosustave uvodite na jasnoj granici (npr. GitHub za izvorni kod, izgradnju i isporuku koda; AWS za pokretanje koda), a ne usred sustava. Na primjer, ne bismo koristili bazu podataka hostiranu na PlanetScaleu u inače potpuno AWS-ovom backendu.

## Refaktoriranja

Često uočimo prikladnije načine izgradnje nečega (to jest prikladnije prema gore navedenom okviru) nakon što smo započeli ili nakon što smo završili. Na primjer, možemo započeti pisanjem vlastitog koda, a tek poslije shvatiti da je ono što smo napisali slično nekoj biblioteci otvorenog koda.

Kada refaktoriranje:

* s vremenom postaje lakše, pričekat ćemo da postane lakše.

* s vremenom postaje teže, učinit ćemo to bez odgode.

Općenito, okvir pri razmatranju refaktoriranja jest pitati: ako bismo danas počeli iznova znajući sve što sada znamo, bismo li to izgradili na ovaj novi način koji razmatramo? Ako da, hoće li s vremenom postati lakše ili teže? Ako biste to izgradili na novi način, a s vremenom će postati teže, učinite to sada.

To je rečeno, opsežne lateralne migracije (prebacivanje postojećeg sustava koje rezultira funkcionalno ekvivalentnim korisničkim iskustvom) iznimno su skupe. Nastojimo ih izbjegavati kada je moguće.


## Komunikacija


### Rasprava o kompromisima

Kao i svi pristupi izgradnji softvera, Stedijev pristup donosi mnoge kompromise - uključujući, ali zasigurno ne ograničavajući se na:

* Upravljani servisi, biblioteke otvorenog koda i otvoreni standardi često imaju strmu krivulju učenja i slabu dokumentaciju; često su nefleksibilni i nedostaje im funkcionalnosti.

* Upravljane servise teže je testirati, sporije se iterira nad njima i teže ih je dijagnosticirati; skupi su i imaju nepredvidive planove razvoja.

* Održavanje infrastrukture kao koda je zamorno i mučno.

* Automatizirana ažuriranja ovisnosti ometaju i sklona su pogreškama.

Isti će se kompromisi pojavljivati iznova i iznova; nabrajanje na svakom raskrižju ometa i demoralizira. Umjesto toga usmjerite rasprave na ublažavanje. Na primjer:

* "S obzirom na to da će ovaj upravljani servis biti teško testirati jediničnim testovima, osmislimo plan kako možemo isporučivati s pouzdanjem."

* "Budući da je povratna petlja isporuke u oblaku sporija od lokalnog razvoja, trebali bismo uložiti u alate za njezino ubrzanje."

* "Dokumentacija u ovoj AWS biblioteci je škrta i zastarjela, pa osigurajmo da joj doprinosimo rano i često prije nego što izgubimo kontekst."

* "Ovaj AWS servis ne podržava značajku koja će nam trebati kasnije, pa zakažimo sastanak s AWS-ovim PM-om kako bismo vidjeli je li u njihovu planu razvoja prije nego što je sami izgradimo."

### Rasprava o preprekama

Tehnologija se brzo razvija. Sve značajke i funkcionalnosti koje danas koristimo u jednom trenutku nisu postojale; značajke i funkcionalnosti koje danas ne postoje sutra bi mogle postojati. Najvažnije, značajke i funkcionalnosti za koje mislite da danas ne postoje možda već postoje.

Kada naiđete na prepreku ili naizgled slijepu ulicu - na primjer, kada se čini da određeni upravljani servis ili biblioteka ne može nešto učiniti - napravite razliku između slučaja kada ste definitivno utvrdili da nešto nije podržano i slučaja kada ste iscrpili ideje koje ste smislili, ali niste definitivno dokazali da to nije moguće.

Drugim riječima: "Odsutnost dokaza" nije "dokaz odsutnosti". Pogrešni zaključci o nemogućnosti iznimno su skupi za nas, osobito zato što se pogrešan zaključak iz jednog kutka Stedija proširi na cijeli Stedi.

Nešto je definitivno kada možete dati poveznicu na izvornu dokumentaciju koja potvrđuje da to nije moguće.

* Prihvatljivo: "Lambda ne može raditi dulje od 15 minuta - vidi dokumentaciju: Function timeout - 900 sekundi (15 minuta)."

* Neprihvatljivo: "X-ray ne podržava praćenje između računa [bez citata]."

Kada ste isprobali niz stvari, ali niste uspjeli da nešto proradi, to nije definitivno.

* Prihvatljivo: "Nisam uspio zaključati ovaj AWS resurs putem uloge ograničene na zakupca. Evo što sam isprobao..."

* Neprihvatljivo: "Pristup IAM-a ograničen na zakupca neće funkcionirati za ovo."

Ako ste isprobali niz stvari i niste uspjeli da nešto proradi, objavite negdje: "Nisam uspio ovo pokrenuti i ponestaje mi ideja/vremena. Evo što sam isprobao..." Najbrži način da izgubite vjerodostojnost jest lažno i autoritativno proglasiti da nešto nije moguće, a da niste obavili posao koji to potkrepljuje.

S druge strane, ako vidite da je nešto proglašeno nemogućim bez prateće dokumentacije, zatražite dokumentaciju. Ako vidite da se to događa, a ne zatražite rad koji to potkrepljuje, spustili ste našu ljestvicu tehničke rigoroznosti.

### Pisana komunikacija

Naš standard "Zapisujte važne stvari" ne znači "bilježite već poduzete radnje".

Najvažnija funkcija pisanja jest alat za razmišljanje. Iz toga slijedi da bi pisanje gotovo uvijek trebalo prethoditi djelovanju, osobito u razvoju softvera.

Paul Graham je to lijepo objasnio u eseju iz kojega sam u nastavku preuzeo odlomke:

"Pisanje o nečemu, čak i o nečemu što dobro poznajete, obično vam pokaže da to niste znali tako dobro kako ste mislili. Izražavanje ideja riječima je stroga provjera.

Kada nešto objavite, konvencija je da je ono što ste napisali bilo ono što ste mislili prije nego što ste to napisali. To su bile vaše ideje, a sada ste ih izrazili. Ali znate da to nije istina.

Nije samo obveza da ideje oblikujete u određene riječi ono što pisanje čini tako zahtjevnim. Prava provjera je čitanje onoga što ste napisali. Morate se pretvarati da ste neutralan čitatelj koji ne zna ništa o onome što vam je u glavi, samo ono što ste napisali.

Možda postoje ljudi čije su misli toliko savršeno oblikovane da jednostavno teku ravno u riječi. Ali nikada nisam upoznao nikoga tko to može, a kada bih upoznao nekoga tko kaže da može, to bi se činilo dokazom njegovih ograničenja, a ne sposobnosti. Doista, to je trop u filmovima: tip koji tvrdi da ima plan za neki težak pothvat i koji, kada ga se dodatno ispituje, lupne se po glavi i kaže "Sve je ovdje gore." Svi koji gledaju film znaju što to znači. U najboljem slučaju plan je nejasan i nepotpun. Vrlo vjerojatno postoji neka neotkrivena mana koja ga potpuno poništava.

U precizno definiranim područjima moguće je oblikovati potpune ideje u glavi. Ljudi, na primjer, mogu igrati šah u glavi. I matematičari mogu dio matematike raditi u glavi, iako se čini da nisu sigurni u dokaz iznad određene duljine dok ga ne zapišu. Ali čini se da je to moguće samo s idejama koje možete izraziti formalnim jezikom.

Razlog zbog kojeg sam toliko dugo utvrđivao ovu prilično očitu točku jest to što vodi do druge koju će mnogi ljudi smatrati šokantnom. Ako zapisivanje vaših ideja uvijek čini da su one preciznije i potpunije, onda nitko tko nije pisao o nekoj temi nema potpuno oblikovane ideje o njoj. A netko tko nikada ne piše nema potpuno oblikovane ideje ni o čemu netrivijalnom.

Njima se čini da imaju, osobito ako nemaju naviku kritički preispitivati vlastito razmišljanje. Ideje se mogu činiti potpunima. Tek kada ih pokušate izraziti riječima otkrivate da nisu. Dakle, ako svoje ideje nikada ne podvrgnete toj provjeri, ne samo da nikada nećete imati potpuno oblikovane ideje, nego to nikada nećete ni shvatiti.

Izražavanje ideja riječima zasigurno nije jamstvo da će biti ispravne. Daleko od toga. Ali iako nije dovoljan uvjet, jest nužan."

Pisanje dokumenta nije formalna gesta, a traženje dokumenta od nekoga o nečemu nije kazna ni mehanizam kontrole. Pisanje dokumenta način je za:

* iznošenje zahtjeva i pretpostavki na vidjelo, i

* postizanje jasnoće zaključivanja koje proizlazi iz tih zahtjeva i pretpostavki.

Bez ovog koraka naš softver ima malo nade da će dugoročno donijeti rezultate koje želimo.

Imajte na umu da dokument ne mora nužno imati oblik proze - u nekim slučajevima pravi oblik dokumenta može biti predložena specifikacija API-ja s popisima ograničenja, načela ili zahtjeva. Cilj dokumenta je konkretizirati vaše razmišljanje i podijeliti ga s drugima.

Za kraj, ne moraju svi ovdje pisati dokumente. Neki ljudi žele samo izvršavati i za to ima dovoljno mjesta - ali ako želite samo izvršavati, izvršavat ćete plan, arhitekturu ili implementaciju opisanu u tuđem dokumentu. Naša je domena previše složena, a naše ambicije prevelike da bismo gradili softver nasumce.
