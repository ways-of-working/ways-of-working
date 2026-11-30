# Hugbúnaðargerð hjá Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Við skráum og lýsum helstu starfsvenjum Google í hugbúnaðargerð.

Frumkóðageymslan:

* Mestur hluti kóða Google er geymdur í einni sameinaðri frumkóðageymslu sem allir verkfræðingar hafa aðgang að.

* Nánast öll þróun fer fram á „höfði“ geymslunnar, ekki á greinum.

* Sjálfvirk kerfi keyra prófanir oft.

* Kóðatré hafa eigendur og allar breytingar á kóða í trénu verða að vera samþykktar af eiganda.

Byggingarkerfið:

* Einstök byggingarskref verða að vera „lokuð“: þau byggja aðeins á yfirlýstum inntökum sínum.

* Einstök byggingarskref eru ákvörðuð (deterministic), þannig að niðurstöður má geyma í skyndiminni „í skýinu“ og endurbyggingar eru hraðar.

* Hvert undirtré getur haft athuganir fyrir innsendingu.

Kóðarýni:

* Google hefur smíðað frábær vefbundin tól fyrir kóðarýni.​

* Allar breytingar á aðalfrumkóðageymslunni VERÐA að vera rýndar af að minnsta kosti einum öðrum verkfræðingi.

* Umræður um kóðarýni fyrir hvert verkefni eru sjálfkrafa afritaðar á póstlista verkefnisins.

* Í geymslunni er „tilraunahluti“ þar sem hefðbundnum kröfum um kóðarýni er ekki framfylgt.

* Verkfræðingar eru hvattir til að hafa hverja breytingu litla.

* Stærri áskorunum er helst skipt upp í smærri breytingar sem auðvelt er að rýna í einu lagi.

Prófanir:

* Einingaprófanir eru eindregið hvattar og víða stundaðar.

* Samþættingarprófanir og aðhvarfsprófanir eru einnig víða stundaðar.

* Athugunum fyrir innsendingu má framfylgja sjálfvirkt sem hluta af kóðarýni og innsendingarferli.

* Álagsprófanir fyrir uppsetningu eru líka sjálfsagðar hjá Google.

* Google hefur sjálfvirk tól til að mæla prófunarþekju.

Villuskráning:

* Við skráum villur, óskir um nýja eiginleika, vandamál viðskiptavina og ferla (svo sem útgáfur eða tiltektarverkefni).
