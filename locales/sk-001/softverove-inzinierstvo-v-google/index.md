# Softvérové inžinierstvo v Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Zostavujeme prehľad kľúčových postupov softvérového inžinierstva v Google a opisujeme ich.

Zdrojový repozitár:

* Väčšina kódu Google je uložená v jedinom spoločnom repozitári zdrojového kódu a je prístupná všetkým inžinierom.

* Takmer všetok vývoj prebieha na „hlavičke“ (head) repozitára, nie vo vetvách.

* Automatizované systémy často spúšťajú testy.

* Stromy kódu majú vlastníkov a každú zmenu kódu v strome musí schváliť vlastník.

Systém zostavovania:

* Jednotlivé kroky zostavenia musia byť „hermetické“: závisia iba od svojich deklarovaných vstupov.

* Jednotlivé kroky zostavenia sú deterministické, takže výsledky sa dajú ukladať do medzipamäte „v cloude“ a opakované zostavenia sú rýchle.

* Každý podstrom môže mať kontroly pred odovzdaním (presubmit).

Revízia kódu:

* Google vytvoril výborné webové nástroje na revíziu kódu.

* Všetky zmeny v hlavnom repozitári zdrojového kódu MUSÍ skontrolovať aspoň jeden ďalší inžinier.

* Diskusie k revízii kódu pre každý projekt sa automaticky kopírujú do e-mailovej konferencie projektu.

* V repozitári existuje „experimentálna“ časť, v ktorej sa bežné požiadavky na revíziu kódu nevynucujú.

* Inžinierov podporujeme v tom, aby každú jednotlivú zmenu udržiavali malú.

* Väčšie úlohy sa podľa možnosti rozdeľujú na menšie zmeny, ktoré sa dajú ľahko skontrolovať naraz.

Testovanie:

* Jednotkové testovanie sa dôrazne podporuje a široko praktizuje.

* Široko sa praktizuje aj integračné a regresné testovanie.

* Kontroly pred odovzdaním (Presubmit Checks) sa môžu automaticky vynucovať ako súčasť revízie kódu a procesu odovzdania zmien.

* Záťažové testovanie pred nasadením je v Google tiež samozrejmosťou.

* Google má automatizované nástroje na meranie pokrytia testami.

Sledovanie chýb:

* Sledujeme chyby, požiadavky na funkcie, problémy zákazníkov a procesy (napríklad vydania alebo čistiace práce).
