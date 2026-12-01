# Programų inžinerija Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Apibūdiname ir aprašome pagrindines Google programų inžinerijos praktikas.

Šaltinio kodo saugykla:

* Didžioji dalis Google kodo laikoma vienoje bendroje šaltinio kodo saugykloje, prie kurios prieigą turi visi inžinieriai.

* Beveik visa kūryba vyksta saugyklos „viršūnėje“ (head), o ne šakose.

* Automatizuotos sistemos dažnai paleidžia testus.

* Kodo medžiai turi savininkus, ir bet kokius medžio kodo pakeitimus turi patvirtinti savininkas.

Kūrimo sistema:

* Atskiri kūrimo žingsniai turi būti „hermetiški“: jie priklauso tik nuo deklaruotų įvesties duomenų.

* Atskiri kūrimo žingsniai yra deterministiniai, todėl rezultatus galima talpinti „debesyje“, o pakartotiniai kūrimai yra greiti.

* Kiekvienas pomedis gali turėti patikras prieš pateikimą.

Kodo peržiūra:

* Google sukūrė puikius internetinius kodo peržiūros įrankius.

* Visus pagrindinės šaltinio kodo saugyklos pakeitimus PRIVALO peržiūrėti bent vienas kitas inžinierius.

* Kiekvieno projekto kodo peržiūros diskusijos automatiškai kopijuojamos į projekto pašto konferenciją.

* Saugykloje yra „eksperimentinė“ dalis, kurioje įprasti kodo peržiūros reikalavimai netaikomi.

* Inžinieriai skatinami kiekvieną pakeitimą išlaikyti mažą.

* Didesnius uždavinius pageidautina skaidyti į mažesnius pakeitimus, kuriuos būtų galima lengvai peržiūrėti iš karto.

Testavimas:

* Vienetų testavimas yra labai skatinamas ir plačiai taikomas.

* Integracinis ir regresinis testavimas taip pat plačiai taikomi.

* Patikros prieš pateikimą gali būti automatiškai vykdomos kaip kodo peržiūros ir įtraukimo proceso dalis.

* Apkrovos testavimas prieš diegimą Google taip pat yra privalomas.

* Google turi automatizuotus įrankius testų aprėpčiai matuoti.

Klaidų sekimas:

* Sekame klaidas, funkcijų užklausas, klientų problemas ir procesus (pavyzdžiui, išleidimus ar tvarkymo darbus).
