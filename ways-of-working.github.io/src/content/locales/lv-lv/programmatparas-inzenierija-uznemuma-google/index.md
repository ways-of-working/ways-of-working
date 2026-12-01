# Programmatūras inženierija uzņēmumā Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Mēs uzskaitām un aprakstām Google galvenās programmatūras inženierijas prakses.

Pirmkoda krātuve:

* Lielākā daļa Google koda tiek glabāta vienā vienotā pirmkoda krātuvē, un tā ir pieejama visiem inženieriem.

* Gandrīz visa izstrāde notiek krātuves "galvā" (head), nevis zaros.

* Automatizētas sistēmas bieži palaiž testus.

* Koda kokiem ir īpašnieki, un jebkuras izmaiņas kodā kokā ir jāapstiprina īpašniekam.

Būvēšanas sistēma:

* Atsevišķiem būvēšanas soļiem jābūt "hermētiskiem": tie ir atkarīgi tikai no savām deklarētajām ievaddatiem.

* Atsevišķi būvēšanas soļi ir deterministiski, tāpēc rezultātus var kešot "mākonī" un pārbūves ir ātras.

* Katram apakškokam var būt pirmsiesniegšanas pārbaudes.

Koda pārskatīšana:

* Google ir izveidojis teicamus tīmekļa balstītus koda pārskatīšanas rīkus.​

* Visas izmaiņas galvenajā pirmkoda krātuvē OBLIGĀTI jāpārskata vismaz vienam citam inženierim.

* Katra projekta koda pārskatīšanas diskusijas tiek automātiski kopētas uz projekta adresātu sarakstu.

* Krātuvē ir "eksperimentālā" sadaļa, kurā parastās koda pārskatīšanas prasības netiek piemērotas.

* Inženieri tiek mudināti turēt katru atsevišķu izmaiņu nelielu.

* Lielākas problēmas vēlams sadalīt mazākās izmaiņās, kuras var viegli pārskatīt vienā piegājienā.

Testēšana:

* Vienību testēšana tiek stingri ieteikta un plaši praktizēta.

* Integrācijas testēšana un regresijas testēšana arī tiek plaši praktizēta.

* Pirmsiesniegšanas pārbaudes var tikt automātiski ieviestas kā daļa no koda pārskatīšanas un iesniegšanas procesa.

* Slodzes testēšana pirms izvietošanas arī ir obligāta prakse uzņēmumā Google (de rigueur).

* Google ir automatizēti rīki testu pārklājuma mērīšanai.

Kļūdu izsekošana:

* Mēs izsekojam kļūdas, funkciju pieprasījumus, klientu problēmas un procesus (piemēram, laidienus vai sakopšanas darbus).
