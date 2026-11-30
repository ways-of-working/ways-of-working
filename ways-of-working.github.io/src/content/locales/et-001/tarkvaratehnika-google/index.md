# Tarkvaratehnika Google'is

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Me kataloogime ja kirjeldame Google'i peamisi tarkvaratehnika töövõtteid.

Lähtekoodihoidla:

* Enamik Google'i koodist on hoiustatud ühes ühtses lähtekoodihoidlas ja see on kättesaadav kõigile inseneridele.

* Peaaegu kogu arendus toimub hoidla „peas“ (head), mitte harudes.

* Automatiseeritud süsteemid käivitavad teste sageli.

* Koodipuudel on omanikud ja kõik koodipuu muudatused peab omanik heaks kiitma.

Ehitussüsteem:

* Üksikud ehitusastmed peavad olema „hermeetilised“: need sõltuvad ainult oma deklareeritud sisenditest.

* Üksikud ehitusastmed on deterministlikud, seega on tulemused „pilves“ vahemällu salvestatavad ja uuesti ehitamine on kiire.

* Igal alampuul võivad olla enne-esitamise kontrollid (presubmit checks).

Koodiülevaatus:

* Google on loonud suurepärased veebipõhised koodiülevaatuse tööriistad.​

* Kõiki muudatusi põhilähtekoodihoidlas PEAB üle vaatama vähemalt üks teine insener.

* Iga projekti koodiülevaatuse arutelud kopeeritakse automaatselt projekti postiloendisse.

* Hoidlas on „eksperimentaalne“ osa, kus tavapäraseid koodiülevaatuse nõudeid ei rakendata.

* Insenere julgustatakse hoidma iga üksikut muudatust väikesena.

* Suuremad väljakutsed jaotatakse eelistatavalt väiksemateks muudatusteks, mida saab hõlpsasti ühe korraga üle vaadata.

Testimine:

* Ühiktestimist (unit testing) soovitatakse tungivalt ja seda tehakse laialdaselt.

* Integratsioonitestimist ja regressioonitestimist tehakse samuti laialdaselt.

* Enne-esitamise kontrolle (Presubmit Checks) saab automaatselt jõustada koodiülevaatuse ja kinnitamise protsessi osana.

* Koormustestimine enne kasutuselevõttu on Google'is samuti kohustuslik tava (de rigueur).

* Google'il on automatiseeritud tööriistad testidega katvuse mõõtmiseks.

Vigade jälgimine:

* Me jälgime vigu, funktsioonipäringuid, klienditeemasid ja protsesse (näiteks väljalaskeid või koristustöid).
