# Softwarové inženýrství ve Googlu

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Shrnujeme a popisujeme klíčové postupy softwarového inženýrství ve Googlu.

Zdrojový repozitář:

* Většina kódu Googlu je uložena v jediném sjednoceném repozitáři zdrojového kódu a je přístupná všem inženýrům.

* Téměř veškerý vývoj probíhá na „hlavě“ (head) repozitáře, ne ve větvích.

* Automatizované systémy často spouštějí testy.

* Stromy kódu mají vlastníky a každou změnu kódu ve stromu musí schválit vlastník.

Systém sestavování:

* Jednotlivé kroky sestavení musí být „hermetické“: závisejí pouze na svých deklarovaných vstupech.

* Jednotlivé kroky sestavení jsou deterministické, takže výsledky lze ukládat do mezipaměti „v cloudu“ a opakovaná sestavení jsou rychlá.

* Každý podstrom může mít kontroly před odevzdáním (presubmit).

Revize kódu:

* Google vytvořil vynikající webové nástroje pro revize kódu.​

* Všechny změny hlavního repozitáře zdrojového kódu MUSÍ zrevidovat alespoň jeden další inženýr.

* Diskuse k revizím kódu každého projektu se automaticky kopírují do e-mailové konference projektu.

* V repozitáři existuje „experimentální“ část, kde se běžné požadavky na revizi kódu nevynucují.

* Inženýry vedeme k tomu, aby každá jednotlivá změna byla malá.

* Větší úkoly se přednostně rozdělují na menší změny, které lze snadno zrevidovat najednou.

Testování:

* Unit testování je důrazně podporováno a široce praktikováno.

* Široce se praktikuje také integrační a regresní testování.

* Kontroly před odevzdáním lze automaticky vynucovat jako součást procesu revize a odevzdání kódu.

* Zátěžové testování před nasazením je v Googlu také nezbytností.

* Google má automatizované nástroje pro měření pokrytí testy.

Sledování chyb:

* Sledujeme chyby, požadavky na funkce, problémy zákazníků a procesy (například vydání nebo úklidové činnosti).
