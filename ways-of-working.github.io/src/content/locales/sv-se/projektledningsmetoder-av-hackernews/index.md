# Projektledningsmetoder - av deltagare på Hacker News

https://news.ycombinator.com/item?id=16377523

Sammanfattningar av kommentarer:

* Jag har gått igenom vattenfall, agilt, scrum, ”agilt”, ”scrum”, kanban och att-göra-listor. Ändå kan jag inte peka på en enskild projektledningsstil som en universallösning. Jag har dock insett att följande förutsättningar ökar sannolikheten för framgång: små team av skräckinjagande kloka, ansvarstagande människor som får ett väl formulerat mål (inte en lösning) och lämnas ifred utan störningar. Utan detta hamnar man nästan alltid i mikrostyrningens fälla.

* Agilt är fortfarande rätt väg att gå, och även om många organisationer har börjat bli mer agila är de fortfarande långt ifrån att vara agila. Enligt min mening är Scrum en del av problemet och den sämsta av alla agila metoder. Dess styrka är förvisso att det är mycket väl definierat vad man måste genomföra för att ”göra” Scrum, men som det agila manifestet säger innebär agilitet att värdera ”individer och interaktioner framför processer och verktyg”.

* Gör inga ”projekt” alls. Låt i stället allt vara antingen en ”förbättring” eller ett ”fel”, nedbrutet i den minsta driftsättningsbara biten. Dessa kan ha teman (epics), etiketter och beroenden. Prioritera i samråd med verksamheten, men planera inte mer än några månader framåt.

* SAFe både införlivar direkt utvärdering och förbättring av processen *och* erkänner att den lämpliga utgångspunkten för processen skiljer sig mellan olika organisationer och uppgifter, och även inom ramverket dikterar det inte processen på låg nivå i teamen, fast det beskriver vilka processkombinationer som är vanliga, så det verkar, så långt en färdig startprocess kan vara det, vara en ganska robust konkret implementation av värderingarna i det agila manifestet.

* Jag gillar WhatsApps tillvägagångssätt. Anställ kloka människor. Om ett fel hittas, undersök och åtgärda det på stört. Ha en backlogg med noll fel. Minimalt programvaruavtryck: lägg inte in programvara du inte behöver i din stack. Inget QA-team, inget vattenfall, inga kanbans, inga scrums. Många små, enkla driftsättningar.

* Jag använder ett kanbanliknande angreppssätt kompletterat med ett verktyg som är mer än Trello. Clubhouse är min personliga favorit. En trend/inställning som borde ha slagit igenom (men ännu inte har gjort det) är http://asyncmanifesto.org/ . I allmänhet är den ett måste om någon andel av ditt utvecklingsteam arbetar på distans.

* För en företagskund som en bank, eller för en blandad hårdvaru- och mjukvarumiljö, kan du se Kanban/agilt för små delteam, men själva projektet drivs under Prince2. Prince2 är ganska flexibelt när det gäller att låta dig köra enskilda uppgifter som du vill, men förvänta dig inte att kunna omforma krav i farten utan att behöva motivera hur det påverkar ”affärsnyttan”.

* Jag har börjat praktisera Getting Things Done (GTD) och har hittills tyckt att det är bra. Jag rekommenderar att du skaffar David Allens två böcker. Det tar en helg att gå igenom dem ordentligt och ytterligare några dagar att ändra arbetssätt.

* Kanban. Rätt gjort låter det produktägaren eller chefen omprioritera dynamiskt så länge uppgifterna inte är påbörjade, det blottlägger var resurs- eller processproblem orsakar flaskhalsar och det är inte lika mycket ceremoni. ... Kanban är definitivt mycket bättre än Scrum. ... Ett av stegen i Kanban-processen, innan programvaran går till produktion, är UAT. Om gränsen för pågående arbete (WIP) i UAT överstiger ett definierat tröskelvärde är det dags att göra en demo och påminna de som ska göra det slutliga godkännandet.

* Agile och Scrum (stort A/S) har bleknat till agilt och scrum (litet a/s). Den ”enda sanna och heliga processen” har bleknat till en uppsättning processer som organisationen itererar på. Processen ska anpassas till teamet/organisationen. Teamet/organisationen ska inte anpassas till processen. Personligen har jag haft god framgång med en blandning av kanban, med flerdelad uppskattning och Monte Carlo-simuleringar för att prognostisera slutdatum. Hittills har det fungerat bra och hanterat förändring samtidigt som det går att förutsäga färdigställandetider.

*  Titta på OKR:er för att knyta ihop långsiktig planering med kortsiktiga leveranser: https://blog.realkinetic.com/okr-process-489891e6b6a8

* För stora insatser har jag alltid hållit fast vid ”definiera vattenfall, bygg agilt”. Om man inte på allvar hamrar på i förväg om alla tänkbara vägar som intressenter vill utforska i en slutprodukt och får dem fullt uppräknade och granskade innan den första kodraden ens skrivs, då bör den ”agila” delen helt enkelt vara att byta riktning på vilka av dessa saker som anses mest kritiska för att leverera en minimalt gångbar produkt utifrån var man befinner sig i det övergripande arbetet.

* För projekt som tjänst (som konsultverksamhet) använd kanban, men inkludera epics och sprintar där epics kommuniceras till kunden som bara ”faser” och sprintar är interna för utvecklingsteamet. Din projektledare (PM) bör också kunna göra åtminstone en del lösningsarbete. De bästa projekten jag har arbetat i var de där projektledaren också var lösningsarkitekt (SA). Varje projekt får en teknisk ledare (TL). Det är PM/SA:s högra hand och kontaktperson. TL hanterar design och implementation av SA:s vision. TL hanterar också uppgiftsfördelningen till utvecklingsteamet och är deras eskaleringspunkt. TL måste kunna ställa sig framför kunden och förklara teknisk jargong på ett sätt som kunden förstår. Jag har sett detta fungera mycket bra inom konsultverksamhet för projekt med budget på 2–3 miljoner dollar.

* Viktiga frågor är: Har ni distribuerade team eller samlokaliserade team? Hur mogna är teammedlemmarna, hur många års erfarenhet av IT har de, och av att arbeta tillsammans? Vilka samarbets- och kommunikationsutmaningar finns i nuläget mellan teammedlemmar, inom team samt mellan team och ledning? Om du lägger tid på att analysera dessa frågor har du goda chanser att lyckas.
