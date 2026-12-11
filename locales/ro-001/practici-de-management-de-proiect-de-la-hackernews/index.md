# Practici de management de proiect - de la participanții Hacker News

https://news.ycombinator.com/item?id=16377523

Rezumate ale comentariilor:

* Am trecut prin waterfall, agile, scrum, „agile”, „scrum”, kanban, liste de sarcini. Totuși, nu pot indica un singur stil de management de proiect ca soluție miraculoasă. Totuși, mi-am dat seama că următoarele condiții îmbunătățesc probabilitatea de succes: echipe mici formate din oameni foarte deștepți și responsabili, cărora li se dă un obiectiv bine formulat (nu o soluție) și sunt lăsați în pace, fără distrageri. Dacă nu se întâmplă așa, aproape întotdeauna cazi în capcana micromanagementului.

* Agile este în continuare calea de urmat și, deși multe organizații au început să devină mai agile, sunt încă departe de a fi agile. După părerea mea, Scrum face parte din problemă și este cea mai slabă dintre toate metodele agile. Punctul său forte este cu siguranță că este foarte bine definit ce trebuie să implementezi pentru a „face” Scrum, dar, așa cum afirmă manifestul agile, a fi agil înseamnă a prețui „Indivizii și interacțiunile mai mult decât procesele și uneltele”.

* Nu faceți deloc „proiecte”. În schimb, totul este fie o „îmbunătățire”, fie un „defect”, descompus în cea mai mică porțiune implementabilă. Acestea pot avea teme (epice), etichete și dependențe. Prioritizați în consultare cu partea de business, dar nu planificați cu mai mult de câteva luni înainte.

* SAFe încorporează direct evaluarea și îmbunătățirea procesului *și* recunoaște că punctul de plecare potrivit al procesului diferă între organizații și sarcini, iar chiar în cadrul său nu dictează procesul de nivel scăzut al echipei, deși descrie ce combinații de procese sunt frecvente, așa că pare, în măsura în care poate fi un proces de pornire prefabricat, o implementare concretă destul de robustă a valorilor Manifestului Agile.

* Îmi place abordarea WhatsApp. Angajează oameni deștepți. Dacă se găsește un bug, investighează-l și rezolvă-l pe loc. Păstrează un backlog cu 0 bug-uri. Amprentă software minimă: nu pune în stack software de care nu ai nevoie. Fără echipă de QA, fără waterfall, fără kanban, fără scrum. Multe implementări mici și simple.

* Merg pe o abordare de tip Kanban, completată de o unealtă care este mai mult decât Trello. Clubhouse este favorita mea personală. De asemenea, o tendință/mentalitate care ar fi trebuit să se impună (dar încă nu s-a impus) este http://asyncmanifesto.org/ . În general, este obligatorie dacă un anumit procent din echipa ta de dezvoltare lucrează de la distanță.

* Pentru un client enterprise, precum o bancă, sau pentru un mediu mixt hardware/software, poți vedea Kanban/Agile pentru mici subechipe, dar proiectul propriu-zis va rula sub Prince2. Prince2 este destul de flexibil în a te lăsa să conduci sarcinile individuale așa cum dorești, dar nu te aștepta să poți remodela cerințele din mers fără a justifica cum afectează acest lucru „business case”-ul.

* Am început să practic Getting Things Done (GTD) și l-am găsit excelent până acum. Vă recomand să luați cele două cărți ale lui David Allen. Durează un weekend să le parcurgeți corect și încă câteva zile pentru a vă schimba abordarea.

* Kanban. Făcut corect, permite product owner-ului sau managerului să rearanjeze prioritățile dinamic, atâta timp cât acestea nu sunt în lucru, scoate la iveală unde problemele de resurse sau de proces creează blocaje și nu are la fel de multă ceremonie. ... Kanban este cu siguranță mult mai bun decât Scrum. ... Unul dintre pașii procesului Kanban, înainte ca software-ul să ajungă în producție, este UAT. Dacă limita WIP pentru UAT depășește un prag definit, este timpul pentru o demonstrație și pentru a-i bate la cap pe cei care trebuie să dea aprobarea finală.

* Agile și Scrum (cu A/S mare) s-au transformat în agile și scrum (cu a/s mic). „Unicul Proces Adevărat și Sfânt” s-a transformat într-un set de procese pe care organizația le iterează. Procesul trebuie adaptat echipei/organizației. Echipa/organizația nu trebuie adaptată procesului. Personal, am avut noroc cu o combinație de kanban, cu estimare în mai multe părți și simulări Monte-Carlo pentru a proiecta datele de finalizare. Până acum a funcționat bine și gestionează schimbarea, permițând în același timp prezicerea duratelor de finalizare.

*  Aruncați o privire la OKR-uri pentru a lega planificarea pe termen lung de livrabilele pe termen scurt: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Pentru eforturi mari, am susținut mereu „definește waterfall, construiește agile”. Dacă nu insiști serios de la început asupra tuturor direcțiilor pe care părțile interesate vor să le exploreze într-un produs final și nu le listezi complet și nu le validezi înainte de a scrie prima linie de cod, atunci partea „agile” ar trebui să constea pur și simplu în schimbarea direcției privind care dintre acele lucruri sunt considerate cele mai critice pentru livrarea unui produs minim viabil, în funcție de stadiul în care te afli în efortul general.

* Pentru proiecte ca serviciu (precum consultanța) folosiți kanban, dar încorporați epice și sprinturi, unde epicele sunt comunicate clientului doar ca „faze”, iar sprinturile sunt interne echipei de dezvoltare. Project Manager-ul (PM) ar trebui să poată face cel puțin puțină proiectare de soluții. Cele mai bune proiecte la care am lucrat au fost cele în care PM-ul era și Solution Architect (SA). Fiecare proiect primește un tech lead (TL). Acesta este omul de încredere al PM/SA. TL se ocupă de proiectarea și implementarea viziunii SA. De asemenea, gestionează delegarea sarcinilor către echipa de dezvoltare și este punctul lor de escaladare. TL trebuie să poată sta în fața clientului și să explice jargonul tehnic într-un mod pe care clientul îl înțelege. Am văzut că cele de mai sus funcționează foarte bine în consultanță pentru proiecte cu bugete în intervalul de 2-3 milioane de dolari.

* Întrebările importante sunt: Aveți echipe distribuite sau echipe colocate? Maturitatea membrilor echipei, anii de experiență în IT, experiența de lucru împreună? Provocările actuale de colaborare și comunicare între membrii echipei, între echipe și între echipe și management? Dacă petreceți timp analizând aceste întrebări, aveți șanse bune de succes.
