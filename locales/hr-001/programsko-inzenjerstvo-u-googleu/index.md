# Programsko inženjerstvo u Googleu

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Katalogiziramo i opisujemo Googleove ključne prakse programskog inženjerstva.

Izvorno spremište:

* Većina Googleova koda pohranjena je u jedinstvenom, objedinjenom spremištu izvornog koda i dostupna je svim inženjerima.

* Gotovo sav razvoj odvija se na „vrhu” (head) spremišta, a ne na granama.

* Automatizirani sustavi često pokreću testove.

* Stabla koda imaju vlasnike, a svaku promjenu koda u stablu mora odobriti vlasnik.

Sustav za izgradnju:

* Pojedinačni koraci izgradnje moraju biti „hermetični”: ovise samo o svojim deklariranim ulazima.

* Pojedinačni koraci izgradnje su deterministički, pa se rezultati mogu pohranjivati u predmemoriju „u oblaku”, a ponovne izgradnje su brze.

* Svako podstablo može imati provjere prije predaje (presubmit).

Pregled koda:

* Google je izgradio izvrsne web-alate za pregled koda.​

* Sve promjene u glavnom spremištu izvornog koda MORA pregledati barem još jedan inženjer.

* Rasprave o pregledu koda za svaki projekt automatski se kopiraju na popis e-pošte projekta.

* Postoji „eksperimentalni” dio spremišta u kojem se uobičajeni zahtjevi pregleda koda ne provode.

* Inženjere se potiče da svaku pojedinačnu promjenu drže malom.

* Veće izazove poželjno je razložiti na manje promjene koje se lako mogu pregledati u jednom prolazu.

Testiranje:

* Jedinično testiranje snažno se potiče i široko prakticira.

* Integracijsko i regresijsko testiranje također se široko prakticiraju.

* Provjere prije predaje mogu se automatski provoditi kao dio procesa pregleda koda i predaje promjena.

* Testiranje opterećenja prije isporuke također je u Googleu obvezno (de rigueur).

* Google ima automatizirane alate za mjerenje pokrivenosti testovima.

Praćenje grešaka:

* Pratimo greške, zahtjeve za značajkama, probleme korisnika i procese (kao što su izdanja ili napori čišćenja).
