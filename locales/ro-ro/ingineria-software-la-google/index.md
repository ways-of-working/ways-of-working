# Ingineria software la Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Catalogăm și descriem practicile cheie de inginerie software de la Google.

Depozitul de cod sursă:

* Cea mai mare parte a codului Google este stocată într-un singur depozit unificat de cod sursă și este accesibilă tuturor inginerilor.

* Aproape toată dezvoltarea are loc la „vârful” (head) depozitului, nu pe ramuri.

* Sisteme automate rulează teste frecvent.

* Arborii de cod au responsabili, iar orice modificare a codului dintr-un arbore trebuie aprobată de un responsabil.

Sistemul de build:

* Pașii individuali de build trebuie să fie „ermetici”: depind doar de intrările lor declarate.

* Pașii individuali de build sunt deterministi, deci rezultatele pot fi păstrate în cache „în cloud”, iar rebuild-urile sunt rapide.

* Fiecare subarbore poate avea verificări presubmit.

Revizuirea codului:

* Google a construit instrumente web excelente pentru revizuirea codului.​

* Toate modificările aduse depozitului principal de cod sursă TREBUIE să fie revizuite de cel puțin un alt inginer.

* Discuțiile de revizuire a codului pentru fiecare proiect sunt copiate automat într-o listă de corespondență a proiectului.

* Există o secțiune „experimentală” a depozitului în care cerințele obișnuite de revizuire a codului nu sunt impuse.

* Inginerii sunt încurajați să păstreze fiecare modificare individuală mică.

* Provocările mai mari sunt de preferat împărțite în modificări mai mici, care pot fi revizuite ușor dintr-o singură trecere.

Testarea:

* Testarea unitară este puternic încurajată și larg practicată.

* Testarea de integrare și testarea de regresie sunt, de asemenea, larg practicate.

* Verificările presubmit pot fi impuse automat ca parte a procesului de revizuire și de commit.

* Testarea de încărcare înainte de implementare este, de asemenea, de rigoare la Google.

* Google dispune de instrumente automate pentru măsurarea acoperirii testelor.

Urmărirea defectelor:

* Urmărim defecte, cereri de funcționalități, probleme ale clienților și procese (cum ar fi lansările sau eforturile de curățare).
