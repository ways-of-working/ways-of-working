# Pragmatični doprinositelj otvorenom kodu

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Izvadci uređeni radi fokusa.

Sadržaj:

* Korak 0: Razgovarajte s pravnom službom
* Korak 1: Upoznajte teren
* Korak 2: Osigurajte potporu održavatelja
* Korak 3: Obavite posao
* Korak 4: Obavite ostali posao
* Korak 5: Cilj
* Korak 6: Zaključite

Ponekad imam dojam da se plaćeni programeri klone ispravljanja ili proširivanja otvorenog koda zbog neke kombinacije sljedećeg:

* Ne smatraju da je to dio njihova posla.

* Njihov poslodavac ne smatra da je to dio njihova posla i/ili nema potrebnu pravnu infrastrukturu i volju.

* U prošlosti su bili frustrirani odbijenim ili zanemarenim zahtjevima za izmjene.

* Brine ih koliko vremena zahtijeva cijeli proces.

To su razumljive prepreke koje bih želio srušiti. Šire gledano, ovaj vodič ima dva cilja.

Prvo, nadam se da ću potaknuti njegovanje zajedničkog znanja koje otvoreni kod predstavlja. Osobito ako radite u okruženjima većeg opsega ili ste rani korisnici obećavajućih novih tehnologija, imate sjajnu priliku uočiti probleme i područja poboljšanja koja mogu koristiti svima.

Drugo, želim pružiti priručnik za uspješno obavljanje ovakvog posla i postaviti očekivanja o tome što možete očekivati i što će se očekivati od vas. Doprinosio sam mnogim projektima tijekom godina, općenito slijedeći obrazac: pronađem kod koji rješava 95 % mog problema i vratim preostalih 5 % kao doprinos. Radio sam i opsežnije u jednoj zajednici otvorenog koda, OpenStacku, u kojoj su javni doprinosi i distribuirana koordinacija uobičajeni.


## Korak 0: Razgovarajte s pravnom službom

**Prije bilo čega drugog, zatražite odobrenje svoje pravne službe.** Čak i ako doprinosite projektu koji nema Ugovor o licenci doprinositelja (CLA), dužni ste osigurati da ne unosite rizik u svoju tvrtku ili sebe. U idealnom slučaju, ovaj razgovor rezultira odobrenjem za potpisivanje pregledanih CLA-ova; korporativni CLA-ovi (CCLA), ako ih projekt podržava, mogu omogućiti samostalno licenciranje novih članova vašeg tima i mnogo su otporniji na budućnost od pojedinačnih CLA-ova vezanih uz jednog zaposlenika.

Ovo može biti donekle naporna bitka, ali prema mom iskustvu uglavnom je to bitka s vremenom. Možda će vam trebati strpljenja da sve dionike provedete kroz poslovni slučaj za vraćanje doprinosa otvorenom kodu i sve moguće rizike. Obično se oslanjam na sljedeću argumentaciju:

* Trenutačno koristimo sustav otvorenog koda X, koji nam daje poslovnu vrijednost kroz mogućnosti i isplativost, tj. obično je besplatan -- „kao pivo”.

* Ipak, ne može podnijeti neki novi poslovni slučaj upotrebe bez izmjena.

* Trud za izmjenu malen je u odnosu na zaobilaženje ograničenja.

* Ne moramo i nećemo otkrivati vlasnički kod.

* Privatno prilagođavanje koda (forkanje) uvodi dugoročno opterećenje održavanja i povećava rizik. Vjerojatno je da će se X u budućnosti promijeniti na način koji zahtijeva znatnu preradu naših prilagodbi i tako nas blokira u provedbi sigurnosnih nadogradnji.

* Javno prilagođavanje koda smanjuje taj rizik i (osobito ako je X poznat u industriji) može čak privući nove talente povećanjem vidljivosti tvrtke.

* Doprinos projektu X stoga je u najboljem interesu poslovanja.

**Nikada nisam vidio da ova argumentacija ne uspije uz dovoljno motivacije.** No siguran sam da postoje iznimke. Valja zapamtiti da se ne zalažete za stvarno obavljanje posla niti za procjenu uloženog vremena ili povrata ulaganja; zalažete se za mogućnost. Ipak biste trebali biti spremni navesti konkretne primjere vrste doprinosa koje biste mogli dati.

## Korak 1: Upoznajte teren

**Često vidim da programeri preskaču ovaj korak i odmah šalju izmjenu.** To može dovesti do frustracije i za vas i za održavatelje. Brza provjera definiranog procesa doprinošenja i stavljanje u kožu održavatelja često sprječava takve probleme.

**Kakav je proces doprinošenja?** Trebate li prvo potpisati CLA? Jesu li pull requestovi dobrodošli u repozitoriju? Možete li pronaći primjere doprinosa izvana? Kako su održavatelji odgovorili na zahtjev za doprinos? Možete li iz toga nešto naučiti?

**Koliko su održavatelji aktivni?** Pregledavaju li izmjene svakodnevno ili se čini da je to sporadično? Možete li uočiti obrasce u tome kako i kada odgovaraju na upite? Postoji li model zajedničkog održavanja ili jedan vlasnik? Ako je zajednički, tko se čini najaktivnijim u posljednje vrijeme?

**Koliko će to realno trajati?** Kolika je latencija između otvaranja pull requesta i njegova spajanja? Koliko od toga čini čekanje autora izmjene, a koliko povratna informacija održavatelja? Koliko ćete izmjena morati napraviti i trebaju li se raditi uzastopno? Iz toga obično možete dobiti okvirnu procjenu, ali imam i heuristiku: očekujte od dva tjedna do mjesec dana da ispravak greške bude primljen, a od tri mjeseca do godinu dana za veći rad na značajkama. Mnogo toga ovisi o tome koliko pažnje posvećujete njegovanju procesa.

## Korak 2: Osigurajte potporu održavatelja

**Za male izmjene ovaj korak obično možete preskočiti.** No ako razmišljate o značajnijim promjenama kodne baze, ulaganje vremena ovdje učinit će cijeli proces mnogo glađim. Vaš je cilj pronaći barem jednog održavatelja koji će pomoći zagovarati vašu promjenu.

**Dođite do održavatelja tamo gdje jesu.** Imaju li Slack kanal koji koriste za koordinaciju promjena i dijeljenje informacija? Dvotjedni sastanak posebne interesne skupine (SIG)? Mailing listu? Saznajte koji je njihov preferirani način komunikacije, a zatim se predstavite. Ukratko opišite tko ste, zašto ste zainteresirani za doprinos projektu i koji problem pokušavate riješiti.

**Slijedite formalni proces prijedloga.** Ako projekt koristi sustav prijedloga (npr. Kubernetes Enhancement Proposal [KEP]), saznajte kako se prijedlog podnosi. S održavateljima možete razgovarati prije podnošenja prijedloga ili ih obavijestiti nakon što ste ga podnijeli. I dalje mislim da je ovdje važna „topla primopredaja”, to jest da se osobno obratite održavateljima kako biste im dali do znanja da ste otvoreni za razgovor i da ozbiljno namjeravate krenuti u proces značajnog doprinosa.

**Dogovorite opseg i vodite pisani trag.** Ako u razgovorima s održavateljima postignete dogovor o opsegu svog doprinosa i, što je važno, o tome što se smatra izvan opsega, obavezno to negdje javno zapišite. To može pomoći u davanju konteksta drugim održavateljima koji bi kasnije mogli pregledavati rad. Općenito, ta bi informacija trebala biti i u dokumentu prijedloga, ako takav proces postoji, ali je ipak korisno imati i druge zapise.

## Korak 3: Obavite posao

**Ne bojte se forkati.** Neki ljudi se zgroze na riječ „fork”. Osobno, kada radim na doprinosima otvorenom kodu, uvijek forkam projekt, tamo napravim izmjene i neko vrijeme koristim fork interno. Radite kompromis između brzine isporuke (odmah iskorištavanje vaše izmjene) i opterećenja održavanja (nošenje vašeg forka kroz nadogradnje); na mojim radnim mjestima prvo obično pretegne nad drugim, ovisno o tome koliko često očekujete preuzimati promjene iz izvornog projekta. Interno forkanje također vam omogućuje da svoje promjene isprobate u stvarnom okruženju prije nego što izmjene pošaljete izvornom projektu. Tako često pronađem greške ili mogu ispraviti pogrešne pretpostavke o tome kako nešto funkcionira u praksi.

**Radite unatrag od svog konkretnog željenog ishoda.** Nastojte pronaći generički mehanizam koji pomaže postići taj ishod (a možda i druge). Na primjer, u ovoj staroj webpack izmjeni željeli smo način da se Git commit SHA stavi u naziv datoteka koje gradi webpack. Umjesto da izričito kodiram taj slučaj, predložio sam način da dodaci pružaju podršku za nove rezervirana mjesta u obrascima naziva datoteka. To mi je omogućilo da svoje potrebe riješim u zasebnom dodatku, a čini se da je tijekom godina bilo korisno i drugima.

**Dodajte testove.** Ako ste pronašli grešku u nekom kodu, to vjerojatno znači da nije postojao dovoljno dobar test za to ponašanje. Dodajte test koji pada bez vaše izmjene, a prolazi s njom. Ako dodajete novu funkcionalnost, osigurajte dobru pokrivenost. Održavatelji će u konačnici biti odgovorni za greške u vašem kodu, a vaš je posao smanjiti taj teret koliko god možete. Ponekad se dogodi da ne postoji odgovarajuća testna infrastruktura za izražavanje testova koji su vam potrebni. U tom slučaju obratite se održavateljima i pitajte ih za mišljenje kako nastaviti; često će biti u redu s manjom pokrivenošću testovima jer rade na pronalaženju generičkog rješenja za testiranje tog dijela koda.

**Svaka izmjena neka bude jedna atomska promjena.** Definicija „promjene” ovdje je otvorena za tumačenje. Ako opsežno radite na projektu otvorenog koda i implementirate veliku značajku koja zahvaća mnoga područja koda, vjerojatno biste svaki dio implementacije trebali razbiti u zasebnu izmjenu usmjerenu na podskup kodne baze. To najbolje funkcionira ako je širi kontekst vašeg rada poznat i formalno praćen; nemaju svi projekti takvu infrastrukturu. Volim svoje izmjene držati ograničenima kako bih smanjio kontekstualno opterećenje recenzenta. Na primjer, radeći na većoj značajci, prvo sam identificirao jedan (prilično velik) refaktoring koji bih mogao napraviti i koji bi olakšao implementaciju značajke. Poslao sam jednu izmjenu za tu promjenu, a zatim jednu izmjenu za minimalnu implementaciju značajke.

**Ako je vaša atomska promjena i dalje velika, razbijte je na iterativne commitove.** U potonjem primjeru izmjene razbio sam je na nekoliko commitova kako bih olakšao pregled i uvid u tijek razmišljanja. Mogao sam te commitove razdvojiti u zasebne pull requestove, ali činilo mi se da smanjuje kognitivno opterećenje (recenzentima) kada je sve u jednom pull requestu na koji se može pozivati i koji se može iterirati. Uvijek ga kasnije možete razdvojiti na zasebne zahtjeve ako su commitovi tako strukturirani.

**Refaktoriranje svedite na minimum.** Možda ćete biti u iskušenju „počistiti” druga područja koda koja nisu izravno povezana s vašim kodom. Možda je teško, ali trebali biste pokušati ne popuštati tim porivima. Svako nepotrebno refaktoriranje, osobito ono koje se tiče čitljivosti ili stila koda, povećava posao koji recenzent mora obaviti i remeti poruku onoga što zapravo želite postići svojom izmjenom. Refaktoriranje svedite samo na ono što je nužno da bi vaša promjena bila moguća. Kasnije se možete vratiti i napraviti refaktoriranje ako želite. Zahtjevi za izmjene također su dobra prilika da pitate održavatelje što bi mislili o takvom refaktoriranju u budućnosti, čime možete dobiti ranu potporu.

**Sačuvajte kompatibilnost unatrag.** Projekti otvorenog koda široko se koriste i ne možete znati sve načine na koje se danas koriste. Vjerojatno ste se u nekom trenutku opekli na biblioteci koja je promijenila zadano ponašanje ili svoje API sučelje bez povećanja glavne verzije. Glavne verzije veliki su koraci za kodnu bazu otvorenog koda i ako svoju promjenu vežete uz izdanje s razbijajućim promjenama, drastično ćete povećati vrijeme dok vaša promjena ne postane dostupna. Stoga nastojte osigurati da sve što učinite ne naruši postojeće ponašanje.

## Korak 4: Obavite ostali posao

**Napišite dobru dokumentaciju.** Trebali biste napisati dokumentaciju za svaku novu mogućnost koju dodajete projektu. Ponekad treba dodati cijeli novi odjeljak dokumentacije! Mislim da ne moram dokazivati prednosti dokumentacije i koliko je frustrirajuće kada joj ozbiljno nedostaje. Ako vam je taj zadatak posebno težak, pretpostavljam da su LLM-ovi danas prilično dobri u pisanju dokumentacije i mogli bi biti dobar alat za sažimanje načina rada značajke u lakše probavljivom obliku. Ovo još nisam sam isprobao i svu dokumentaciju i dalje pišem ručno.

**Primjeri su također dokumentacija.** Tehnička dokumentacija za otvoreni kod obično je „tehnički priručnik”. No to je samo jedna vrsta dokumentacije. Primjeri dodaju više „kako to učiniti” karaktera, a ponekad je pokazivanje doista bolje od pričanja. Ako dodajete još jednu značajku kodu, trebali biste dati nekoliko primjera kako je koristiti.

## Korak 5: Cilj

**Proaktivno se obratite održavateljima.** Koristite kanale i veze koje ste uspostavili u koraku 2 ako je riječ o većoj promjeni. Održavatelji će možda željeti formalno razgovarati o vašoj promjeni kao dijelu vlastitih procesa, a upozorenje da je vaša izmjena spremna za pregled može im pomoći odrediti prioritet. Za manje promjene to obično ne radim jer mislim da je pomalo dosadno slati poruku održavateljima zbog nečega o čemu su već bili obaviješteni putem samog zahtjeva za izmjenu.

**Ljubazno se povremeno javite kako biste povećali vidljivost.** Ako imam problema da itko pogleda moj zahtjev za izmjenu, obično pričekam tjedan ili dva, a zatim ljubazno kontaktiram nekoliko održavatelja i zamolim ih da bace pogled na izmjenu ili da mi kažu trebam li učiniti još nešto. Ako to prvi put ne uspije, ponovim za otprilike tjedan dana. Ako prođe mjesec dana ili tako nešto, počnem biti kreativniji i pokušam ih pronaći na drugom prikladnom javnom društvenom kanalu. Uvijek budite ljubazni i nikako nametljivi; iako mislite da pomažete projektu, ujedno oduzimate vrijeme i pažnju održavateljima.

**Čim dobijete pažnju održavatelja, uskočite u akciju.** Osobito kod većih zahtjeva, ako dobijete prvi pregled svog koda, pokušajte odgovoriti na povratnu informaciju u roku od otprilike jednog dana. Tako razgovor o izmjeni ostaje svjež svima. Održavatelj je upravo potrošio vrijeme gradeći kontekst o vašem radu pregledavajući vaš kod, a prema mom iskustvu cijene brzo postupanje po komentarima. To može biti teško uskladiti ovisno o vašim obvezama na poslu. Pokušavam postaviti očekivanja da bih, kada je izmjena u završnoj fazi, trebao imati nešto radnog vremena odvojenog kao pričuvu.

## Korak 6: Zaključite

**Ako ste stigli dovde, vaša je izmjena prihvaćena!** Uvijek je sjajan osjećaj (olakšanja?) kada vidite da se spajanje uspješno završilo. To se ne događa uvijek -- imam neke pull requestove koji godinama stoje i skupljaju tanak niz tužnih komentara „+1”. Kao pragmatičan doprinositelj, to i nije velik problem jer obično znači da kod sporo evoluira pa nije previše posla održavati vlastiti fork.

**Zahvalite održavateljima koji su pregledali vaš kod.** Biti održavatelj često je nezahvalan zadatak, pa smatram da iskrena zahvala puno znači. Često puno naučim iz pregleda koda s održavateljima otvorenog koda i to doživljavam kao dar. Zahvalu možete jednostavno ostaviti u razgovoru o izmjeni ili se obratiti izravno, što god vam se čini prikladnijim s obzirom na vašu dotadašnju komunikaciju.

**Smanjite svoj faktor autobusa.** Jeste li započeli rad na duljem nizu povezanih značajki? Ako jeste, pobrinite se da negdje jasno dokumentirate koji su sljedeći koraci tog rada. Moglo bi se dogoditi mnogo toga. Mogli biste se uključiti u druge radne obveze koje zahtijevaju svu vašu pažnju, mogli biste dobiti otkaz, vaša bi tvrtka mogla posve prestati koristiti softver koji ste izmijenili. Ipak, netko bi kasnije mogao poželjeti dovršiti ono što ste vi započeli. To bi trebalo biti moguće bez vašeg sudjelovanja.

**Vratite svoje izmjene interno.** Ako ste radili na privatnom forku koda, nastojte svoje promjene vratiti u svoj fork. Možda ste čak omogućili da potpuno prestanete koristiti svoj fork!
