# Praktyki zarządzania projektami - według uczestników Hacker News

https://news.ycombinator.com/item?id=16377523

Streszczenia komentarzy:

* Przeszedłem przez waterfall, agile, scrum, "agile", "scrum", kanban, listy zadań. Mimo to nie potrafię wskazać jednego stylu zarządzania projektami, który byłby srebrną kulą. Zrozumiałem jednak, że prawdopodobieństwo sukcesu zwiększają następujące warunki: małe zespoły złożone z piekielnie zdolnych, odpowiedzialnych osób, którym postawiono dobrze sformułowany cel (nie rozwiązanie) i zostawiono je w spokoju, bez rozpraszaczy. Bez tego prawie zawsze wpada się w pułapkę mikrozarządzania.

* Agile nadal jest drogą do celu i choć wiele organizacji zaczęło być bardziej zwinnych, wciąż daleko im do prawdziwej zwinności. Moim zdaniem Scrum jest częścią problemu i najgorszą ze wszystkich metod zwinnych. Jego siłą jest na pewno to, że bardzo dobrze zdefiniowano, co trzeba wdrożyć, aby "robić" Scrum, ale jak mówi manifest agile, bycie zwinnym oznacza cenienie "Ludzi i interakcji ponad procesy i narzędzia".

* Nie rób w ogóle "projektów". Zamiast tego wszystko jest albo "usprawnieniem", albo "defektem", rozbitym na najmniejszą możliwą do wdrożenia porcję. Mogą one mieć motywy (epiki), etykiety i zależności. Ustalaj priorytety w porozumieniu z biznesem, ale nie planuj dalej niż na kilka miesięcy.

* SAFe bezpośrednio uwzględnia ocenę i usprawnianie procesu *oraz* dostrzega, że odpowiedni punkt wyjścia procesu jest inny dla różnych organizacji i różnych zadań, a nawet w swoich ramach nie narzuca procesu zespołu na niskim poziomie, choć opisuje, jakie kombinacje procesów są powszechne, więc wydaje się na tyle, na ile może to być gotowy proces startowy, dość solidną, konkretną realizacją wartości manifestu agile.

* Podoba mi się podejście WhatsAppa. Zatrudniaj mądrych ludzi. Jeśli znajdzie się błąd, zbadaj go i napraw od razu. Miej zero błędów w backlogu. Minimalny ślad oprogramowania: nie wrzucaj do swojego stosu oprogramowania, którego nie potrzebujesz. Bez zespołu QA, bez waterfall, bez kanbanów, bez scrumów. Dużo małych, prostych wdrożeń.

* Wybieram podejście zbliżone do Kanbana, wzbogacone o narzędzie lepsze niż Trello. Moim ulubionym jest Clubhouse. Trendem i sposobem myślenia, który powinien był się przyjąć (ale jeszcze się nie przyjął), jest też http://asyncmanifesto.org/ . Zasadniczo jest to konieczność, jeśli jakikolwiek procent twojego zespołu programistów pracuje zdalnie.

* W przypadku klienta korporacyjnego, takiego jak bank, lub środowiska mieszanego sprzętowo-programowego możesz zobaczyć Kanban/Agile w małych podzespołach, ale właściwy projekt będzie prowadzony według Prince2. Prince2 jest dość elastyczny, jeśli chodzi o prowadzenie poszczególnych zadań po swojemu, tylko nie oczekuj, że będziesz mógł zmieniać wymagania w locie bez uzasadniania, jak to wpływa na "uzasadnienie biznesowe".

* Zacząłem praktykować Getting Things Done (GTD) i jak dotąd uważam, że jest świetne. Polecam sięgnąć po dwie książki Davida Allena. Przerobienie ich porządnie zajmuje weekend, a zmiana podejścia kolejne kilka dni.

* Kanban. Stosowany poprawnie pozwala właścicielowi produktu lub menedżerowi dynamicznie zmieniać priorytety, dopóki zadania nie są w toku, uwidacznia, gdzie problemy z zasobami lub procesem powodują wąskie gardło, i nie ma w nim tylu ceremonii. ... Kanban jest zdecydowanie lepszy niż Scrum. ... Jednym z kroków procesu Kanban, zanim oprogramowanie trafi na produkcję, są UAT (testy akceptacyjne użytkownika). Jeśli limit WIP dla UAT przekroczy zdefiniowany próg, czas na demo i na przypomnienie się osobom, które muszą wydać ostateczną akceptację.

* Agile i Scrum (duże A/S) zblakły do agile i scrum (małe a/s). "Jedyny Prawdziwy i Święty Proces" przekształcił się w zestaw procesów, które organizacja iteracyjnie rozwija. Proces powinien być dopasowany do zespołu/organizacji. Zespół/organizacja nie powinny być dopasowywane do procesu. Osobiście dobrze sprawdziło mi się połączenie kanbana z wieloczęściowym szacowaniem i symulacjami Monte Carlo do prognozowania dat ukończenia. Jak dotąd działa to dobrze i pozwala zarządzać zmianami, a jednocześnie przewidywać czas ukończenia.

*  Zajrzyj do OKR, aby powiązać dłuższoterminowe planowanie z krótkoterminowymi rezultatami: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Przy dużych przedsięwzięciach zawsze stosowałem zasadę "zdefiniuj waterfall, buduj agile". Jeśli nie przyłożysz się z góry do wszystkich możliwych kierunków, które interesariusze chcą zbadać w produkcie końcowym, i nie wypiszesz ich oraz nie zweryfikujesz, zanim powstanie choćby pierwsza linia kodu, to część "agile" powinna polegać po prostu na zmianie kierunku w tym, które z tych rzeczy uznaje się za najważniejsze dla dostarczenia minimalnego produktu zdatnego do wdrożenia, w zależności od tego, w którym miejscu całego przedsięwzięcia aktualnie jesteś.

* W projektach realizowanych jako usługa (np. doradztwo) używaj kanbana, ale włącz epiki i sprinty, gdzie epiki są komunikowane klientowi po prostu jako "fazy", a sprinty są wewnętrzną sprawą zespołu programistów. Twój kierownik projektu (PM) powinien też potrafić przynajmniej częściowo projektować rozwiązania. Najlepsze projekty, przy jakich pracowałem, to te, w których PM był również architektem rozwiązania (SA). Każdy projekt dostaje lidera technicznego (TL). Jest to prawa ręka PM/SA, osoba, do której się zwraca. TL zajmuje się projektem i wdrożeniem wizji SA. Zarządza też przydzielaniem zadań zespołowi programistów i jest dla niego punktem eskalacji. TL musi umieć stanąć przed klientem i wyjaśnić żargon techniczny tak, aby klient go zrozumiał. Widziałem, że powyższe sprawdza się bardzo dobrze w doradztwie przy projektach o budżecie rzędu 2-3 mln dolarów.

* Ważne pytania brzmią: czy masz zespoły rozproszone, czy zlokalizowane w jednym miejscu? Jaka jest dojrzałość członków zespołu, ich staż w IT, doświadczenie we wspólnej pracy? Jakie są obecne wyzwania we współpracy i komunikacji między członkami zespołu, wewnątrz zespołów oraz między zespołami a kierownictwem? Jeśli poświęcisz czas na analizę tych pytań, masz dużą szansę na sukces.
