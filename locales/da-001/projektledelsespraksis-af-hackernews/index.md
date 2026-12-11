# Projektledelsespraksis - af deltagere på Hacker News

https://news.ycombinator.com/item?id=16377523

Sammendrag af kommentarer:

* Jeg har prøvet vandfald, agile, scrum, ”agile”, ”scrum”, kanban og to do-lister. Alligevel kan jeg ikke pege på en enkelt projektledelsesstil som den magiske løsning. Jeg er dog kommet til at indse, at følgende betingelser forbedrer sandsynligheden for succes: små teams af skræmmende kloge, ansvarlige folk, som får et velformuleret mål (ikke en løsning) og får lov at arbejde uforstyrret. Mangler det, falder man næsten altid i mikrostyringens fælde.

* Agile er stadig vejen frem, og selv om mange organisationer er begyndt at blive mere agile, er de stadig langt fra at være agile. Efter min mening er Scrum en del af problemet og den værste af alle agile metoder. Dets styrke er bestemt, at det er meget veldefineret, hvad man skal implementere for at ”gøre” Scrum, men som det agile manifest siger, betyder det at være agil at værdsætte ”Individer og interaktioner frem for processer og værktøjer”.

* Lav slet ikke ”projekter”. Alt er i stedet enten en ”forbedring” eller en ”fejl”, nedbrudt til den mindste udrulbare enhed. De kan have temaer (epics), labels og afhængigheder. Prioritér i samråd med forretningen, men planlæg ikke mere end nogle få måneder frem.

* SAFe indarbejder både direkte proceseevaluering og -forbedring *og* anerkender, at det passende procesudgangspunkt er forskelligt for forskellige organisationer og opgaver, og selv i sit rammeværk dikterer det ikke teamprocessen på detaljeniveau, men beskriver, hvilke proceskombinationer der er almindelige, så det ser ud til, så vidt en færdigpakket udgangspunktsproces kan være det, at være en ret robust konkret implementering af værdierne i det agile manifest.

* Jeg kan lide WhatsApp-tilgangen. Ansæt kloge folk. Hvis der findes en fejl, så undersøg og ret den med det samme. Hav en backlog med 0 fejl. Minimalt softwareaftryk: sæt ikke software i din stak, du ikke har brug for. Intet QA-team, intet vandfald, ingen kanbans, ingen scrums. Mange små, enkle udrulninger.

* Jeg går efter en Kanban-lignende tilgang suppleret med et værktøj, der er mere end Trello. Clubhouse er min personlige favorit. En tendens/tankegang, der burde have slået igennem (men endnu ikke har), er http://asyncmanifesto.org/ . Generelt er den et must, hvis en hvilken som helst andel af dit udviklingsteam arbejder remote.

* Til en virksomhedskunde som en bank eller et blandet hardware/software-miljø kan man se Kanban/Agile i små underteams, men selve projektet kører under Prince2. Prince2 er ret fleksibel med hensyn til at lade dig køre enkelte opgaver, som du vil, men forvent ikke at kunne omforme kravene løbende uden at skulle begrunde, hvordan det påvirker ”business casen”.

* Jeg er begyndt at praktisere Getting Things Done (GTD) og har indtil videre fundet det rigtig godt. Jeg anbefaler, at du anskaffer David Allens to bøger. Det tager en weekend at gennemgå dem ordentligt og nogle dage mere at skifte tilgang.

* Kanban. Gjort rigtigt giver det produktejeren eller lederen mulighed for at omrokere prioriteter dynamisk, så længe de ikke er i gang, det viser, hvor ressource- eller procesproblemer skaber en flaskehals, og der er ikke så meget ceremoni. ...  Kanban er klart meget bedre end Scrum. ... Et af trinnene i Kanban-processen, før software går i produktion, er UAT. Hvis UAT's WIP-grænse kommer over en fastsat tærskel, er det tid til at lave en demo og presse de folk, der skal give den endelige godkendelse.

* Agile og Scrum (stort A/S) er blevet til agile og scrum (småt a/s). Den ”ene sande og hellige proces” er blevet til et sæt processer, som organisationen iterer på. Processen skal tilpasses teamet/organisationen. Teamet/organisationen skal ikke tilpasses processen. Personligt har jeg haft held med en blanding af kanban med flerdelt estimering og Monte Carlo-simuleringer til at forudsige færdiggørelsesdatoer. Indtil videre har det fungeret godt, og man kan håndtere forandring og samtidig forudsige færdiggørelsestider.

*  Se på OKR'er til at knytte længerefristet planlægning sammen med kortere leverancer: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Til store indsatser har jeg altid fulgt ”definér vandfald, byg agilt”. Hvis man ikke hamrer løs forud på alle de mulige veje, som interessenterne vil udforske i et slutprodukt, og får dem fuldt opført og gennemgået, før den første kodelinje overhovedet er skrevet, så bør den ”agile” del blot bestå i at skifte retning med hensyn til, hvilke af disse ting der anses for mest kritiske for at levere et minimum viable product ud fra, hvor man aktuelt er i den samlede indsats.

* Til projekter som service (som konsulentarbejde) brug kanban, men indfør epics og sprints, hvor epics kommunikeres til kunden som blot ”faser”, og sprints er interne for udviklerteamet. Din projektleder (PM) bør også kunne lave i det mindste noget løsningsdesign. De bedste projekter, jeg har arbejdet på, var dem, hvor PM'en også var løsningsarkitekt (SA). Hvert projekt får en tech lead (TL). Det er PM'ens/SA'ens højre hånd og go-to-person. TL'en håndterer design og implementering af SA'ens vision. TL'en styrer også uddelegeringen af opgaver til udviklerteamet og fungerer som deres eskalationspunkt. TL'en skal kunne stille sig op foran kunden og forklare teknisk jargon, så kunden forstår det. Jeg har set ovenstående fungere meget godt i konsulentarbejde for projekter i budgetintervallet 2-3 mio. dollar.

* Vigtige spørgsmål er: Har I distribuerede teams eller teams på samme lokation? Hvor modne er teammedlemmerne, hvor mange års erfaring har de i it, og hvor længe har de arbejdet sammen? Hvilke samarbejds- og kommunikationsudfordringer er der aktuelt mellem teammedlemmer, inden for og mellem teams og med ledelsen? Hvis du bruger tid på at analysere disse spørgsmål, har du gode chancer for succes.
