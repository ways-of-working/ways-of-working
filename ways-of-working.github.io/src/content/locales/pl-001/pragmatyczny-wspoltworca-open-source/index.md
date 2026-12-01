# Pragmatyczny współtwórca open source

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Fragmenty wybrane i zredagowane pod kątem najważniejszych treści.

Spis treści:

* Krok 0: Porozmawiaj z działem prawnym
* Krok 1: Rozpoznaj teren
* Krok 2: Zdobądź poparcie opiekunów projektu
* Krok 3: Wykonaj pracę
* Krok 4: Wykonaj pozostałą pracę
* Krok 5: Linia mety
* Krok 6: Zamknij sprawę

Czasem odnoszę wrażenie, że programiści zatrudnieni na etacie unikają poprawiania lub rozwijania kodu open source z powodu jakiejś kombinacji następujących czynników:

* Nie uważają, że to część ich pracy.

* Ich pracodawca nie uważa, że to część ich pracy i (lub) nie ma niezbędnej infrastruktury prawnej ani woli.

* W przeszłości byli sfrustrowani odrzuconymi lub zignorowanymi propozycjami poprawek.

* Obawiają się czasu, jaki pochłonie cały proces.

Są to zrozumiałe bariery, które chciałbym pomóc zburzyć. Szerzej rzecz ujmując, mam dwa cele dla tego przewodnika.

Po pierwsze, mam nadzieję zachęcić do pielęgnowania wspólnej wiedzy, którą reprezentuje oprogramowanie open source. Zwłaszcza jeśli pracujesz w środowiskach na większą skalę lub jesteś jednym z pierwszych użytkowników obiecujących nowych technologii, masz doskonałą okazję, by dostrzec problemy i obszary do poprawy, z których skorzystają wszyscy.

Po drugie, chcę dostarczyć podręcznik skutecznego wykonywania takiej pracy oraz określić, czego możesz się spodziewać i czego będzie się oczekiwać od Ciebie. Wniosłem wkład w wiele projektów na przestrzeni lat, zwykle według schematu: znajduję kod, który rozwiązuje 95% mojego problemu, i oddaję społeczności pozostałe 5% różnicy. Pracowałem też obszerniej w jednej społeczności open source, OpenStack, w której publiczny wkład i rozproszona koordynacja są normą.


## Krok 0: Porozmawiaj z działem prawnym

**Zanim zrobisz cokolwiek innego, uzyskaj zgodę swojego działu prawnego.** Nawet jeśli wnosisz wkład do projektu, który nie ma umowy licencyjnej współtwórcy (CLA), masz obowiązek upewnić się, że nie narażasz na ryzyko swojej firmy ani siebie. Idealnie rozmowa kończy się zgodą na podpisywanie przejrzanych umów CLA; umowy firmowe (CCLA), jeśli projekt je obsługuje, pozwalają nowym członkom zespołu samodzielnie uzyskiwać licencje i są znacznie bardziej odporne na zmiany niż indywidualne umowy CLA powiązane z jednym pracownikiem.

Może to być trudna przeprawa, ale z mojego doświadczenia to głównie kwestia czasu. Możesz potrzebować cierpliwości, by przeprowadzić wszystkich interesariuszy przez uzasadnienie biznesowe wnoszenia wkładu do open source oraz przez możliwe ryzyka. Zwykle opieram się na następującym argumencie:

* Obecnie używamy systemu open source X, który zapewnia wartość biznesową dzięki możliwościom i efektywności kosztowej, czyli zwykle jest darmowy – „jak piwo”.

* Jednak bez modyfikacji nie radzi sobie z pewnym nowym przypadkiem użycia.

* Nakład pracy na modyfikację jest niewielki w porównaniu z obchodzeniem tego ograniczenia.

* Nie musimy i nie będziemy ujawniać zastrzeżonego kodu.

* Prywatne dostosowywanie kodu (tworzenie forka) wprowadza długoterminowe obciążenie utrzymaniowe i zwiększa ryzyko. Prawdopodobnie X zmieni się w przyszłości w sposób wymagający znacznej przeróbki naszych dostosowań, a tym samym zablokuje nam aktualizacje bezpieczeństwa.

* Publiczne dostosowywanie kodu zmniejsza to ryzyko i (zwłaszcza jeśli X jest dobrze znany w branży) może nawet pomóc w przyciąganiu nowych talentów dzięki zwiększeniu widoczności firmy.

* Wnoszenie wkładu do X leży więc w interesie firmy.

**Nigdy nie widziałem, żeby ten argument zawiódł, jeśli była wystarczająca motywacja.** Jestem jednak pewien, że zdarzają się wyjątki. Warto pamiętać, że nie przekonujesz do faktycznego wykonania pracy ani do oszacowania nakładu czasu czy zwrotu z inwestycji; budujesz argumentację za samą możliwością. Powinieneś jednak być gotów podać konkretne przykłady rodzajów wkładu, jaki możesz wnieść.

## Krok 1: Rozpoznaj teren

**Często widzę, że programiści pomijają ten krok i od razu przesyłają poprawkę.** Może to prowadzić do frustracji zarówno po Twojej stronie, jak i po stronie opiekunów projektu. Szybkie sprawdzenie zdefiniowanego procesu wnoszenia wkładu i spojrzenie na sprawę oczami opiekunów często zapobiega takim problemom.

**Jaki jest proces wnoszenia wkładu?** Czy trzeba najpierw podpisać CLA? Czy pull requesty są mile widziane w repozytorium? Czy możesz znaleźć przykłady wkładu z zewnątrz? Jak opiekunowie zareagowali na zgłoszenie? Czego możesz się z tego nauczyć?

**Jak aktywni są opiekunowie?** Czy przeglądają poprawki codziennie, czy raczej sporadycznie? Czy dostrzegasz jakieś wzorce w tym, jak i kiedy odpowiadają na zapytania? Czy obowiązuje model wspólnego opiekuństwa, czy jest jeden właściciel? Jeśli wspólny, kto wydaje się ostatnio najaktywniejszy?

**Ile to realnie zajmie?** Jak długo trwa od otwarcia pull requesta do jego scalenia? Jaka część tego czasu to oczekiwanie na autora poprawki, a jaka na informację zwrotną od opiekunów? Ile poprawek będziesz musiał przygotować i czy trzeba je wykonywać po kolei? Na tej podstawie zwykle można uzyskać przybliżone oszacowanie, ale mam też własną regułę: licz się z dwoma tygodniami do miesiąca na wprowadzenie poprawki błędu oraz z trzema miesiącami do roku na większą funkcjonalność. Wiele zależy od tego, ile uwagi poświęcisz pilnowaniu procesu.

## Krok 2: Zdobądź poparcie opiekunów projektu

**W przypadku małych zmian zwykle można pominąć ten krok.** Ale jeśli myślisz o wprowadzeniu istotnych zmian w kodzie, zainwestowanie czasu tutaj znacznie ułatwi cały proces. Twoim celem jest znalezienie przynajmniej jednego opiekuna, który będzie orędownikiem Twojej zmiany.

**Spotkaj się z opiekunami tam, gdzie są.** Czy mają kanał na Slacku do koordynowania zmian i dzielenia się informacjami? Dwutygodniowe spotkanie grupy tematycznej (SIG)? Listę mailingową? Ustal, jaka metoda komunikacji jest dla nich preferowana, a potem się przedstaw. Powiedz kilka słów o sobie, o tym, dlaczego chcesz wnieść wkład do projektu i jaki problem próbujesz rozwiązać.

**Skorzystaj z formalnego procesu propozycji.** Jeśli projekt stosuje system propozycji (np. Kubernetes Enhancement Proposal [KEP]), dowiedz się, jak złożyć propozycję. Możesz porozmawiać z opiekunami przed złożeniem propozycji albo powiadomić ich po jej złożeniu. Nadal uważam, że „ciepłe przekazanie” jest tu ważne: skontaktuj się z opiekunami osobiście, by dać im znać, że jesteś otwarty na rozmowę i poważnie myślisz o rozpoczęciu procesu wnoszenia istotnego wkładu.

**Uzgodnij zakres i zachowaj ślad dokumentacyjny.** Jeśli w rozmowach z opiekunami dojdziesz do porozumienia co do zakresu Twojego wkładu i, co ważne, co uznaje się za wykraczające poza zakres, zapisz to w publicznie dostępnym miejscu. Może to dać kontekst innym opiekunom, którzy będą przeglądać pracę w przyszłości. Zasadniczo informacja ta powinna znaleźć się także w dokumencie propozycji, jeśli taki proces istnieje, ale dodatkowe zapisy nadal są przydatne.

## Krok 3: Wykonaj pracę

**Nie bój się forkować.** Niektórzy wzdrygają się na słowo „fork”. Osobiście, gdy pracuję nad wkładem w open source, zawsze tworzę fork projektu, wprowadzam tam poprawki i przez jakiś czas używam forka wewnętrznie. Dokonujesz kompromisu między szybkością dostarczenia (natychmiastowe wykorzystanie poprawki) a obciążeniem utrzymaniowym (dźwiganie forka przez kolejne aktualizacje); w moich miejscach pracy to pierwsze zwykle przeważa nad drugim, zależnie od tego, jak często spodziewasz się pobierać zmiany z upstreamu. Wewnętrzny fork pozwala też sprawdzić zmiany w prawdziwym środowisku, zanim prześlesz poprawki do upstreamu. Często w ten sposób znajduję błędy albo korygują się moje błędne założenia o tym, jak coś działa w praktyce.

**Pracuj wstecz od konkretnego pożądanego rezultatu.** Szukaj ogólnego mechanizmu, który pomoże osiągnąć ten rezultat (a być może także inne). Na przykład w tej starej poprawce do webpacka chciałem mieć sposób na umieszczenie skrótu SHA commita Gita w nazwie plików budowanych przez webpack. Zamiast kodować ten przypadek wprost, zaproponowałem sposób, by wtyczki mogły dodawać obsługę nowych symboli zastępczych we wzorcach nazw plików. Pozwoliło mi to zaspokoić moją potrzebę w osobnej wtyczce i, jak się wydaje, przez lata okazało się przydatne dla innych.

**Dodawaj testy.** Jeśli znalazłeś błąd w jakimś kodzie, prawdopodobnie oznacza to, że nie było wystarczająco dobrego testu tego zachowania. Dodaj test, który kończy się niepowodzeniem bez Twojej poprawki i powodzeniem z nią. Jeśli dodajesz nową funkcjonalność, zadbaj o dobre pokrycie. Za błędy w Twoim kodzie ostatecznie będą odpowiadać opiekunowie, a Twoim zadaniem jest jak najbardziej zmniejszyć ich obciążenie. Czasem brakuje odpowiedniej infrastruktury testowej, by wyrazić potrzebne testy. W takim przypadku zapytaj opiekunów o opinię, jak postąpić; często zgodzą się na mniejsze pokrycie testami, ponieważ pracują nad ogólnym rozwiązaniem do testowania tego aspektu kodu.

**Każda poprawka powinna zawierać jedną atomową zmianę.** Definicja „zmiany” jest tu otwarta na interpretację. Jeśli intensywnie pracujesz w projekcie open source i wdrażasz dużą funkcjonalność dotykającą wielu obszarów kodu, prawdopodobnie powinieneś podzielić każdy element implementacji na osobną poprawkę obejmującą podzbiór bazy kodu. Najlepiej to działa, gdy szerszy kontekst Twojej pracy jest znany i formalnie śledzony; nie każdy projekt ma taką infrastrukturę. Lubię ograniczać zakres swoich poprawek, by zmniejszyć narzut kontekstu dla recenzenta. Na przykład pracując nad większą funkcjonalnością, najpierw zidentyfikowałem jedną (dość dużą) refaktoryzację, która ułatwiłaby jej wdrożenie. Przesłałem jedną poprawkę z tą zmianą, a potem jedną z minimalną implementacją funkcjonalności.

**Jeśli Twoja atomowa zmiana nadal jest duża, podziel ją na iteracyjne commity.** W drugim z przykładowych przypadków podzieliłem poprawkę na kilka commitów, by ułatwić recenzję i pokazać tok rozumowania. Mogłem podzielić te commity na osobne pull requesty, ale wydawało mi się, że zmniejsza to obciążenie poznawcze (recenzentów), gdy wszystko jest w jednym pull requeście, do którego można się odwoływać i który można iteracyjnie rozwijać. Zawsze możesz później podzielić go na osobne zgłoszenia, jeśli commity są tak ustrukturyzowane.

**Ogranicz refaktoryzację do minimum.** Możesz mieć pokusę, by „posprzątać” inne obszary kodu niezwiązane bezpośrednio z Twoim. Może to być trudne, ale staraj się nie ulegać tym impulsom. Każda zbędna refaktoryzacja, zwłaszcza dotycząca czytelności lub stylu kodu, zwiększa pracę recenzenta i zaburza przekaz tego, co faktycznie próbujesz osiągnąć poprawką. Ogranicz refaktoryzację do tego, co niezbędne, by Twoja zmiana była możliwa. Później możesz wrócić i wykonać refaktoryzację, jeśli chcesz. Zgłoszenie poprawki to także dobra okazja, by zapytać opiekunów, co sądziliby o takiej refaktoryzacji w przyszłości, i uzyskać wczesne poparcie.

**Zachowaj wsteczną zgodność.** Projekty open source są szeroko używane i nie możesz znać wszystkich sposobów, w jakie są dziś wykorzystywane. Prawdopodobnie raz sparzyłeś się na bibliotece, która zmieniła domyślne zachowanie lub powierzchnię API bez podniesienia wersji głównej. Wersje główne to dla bazy kodu open source duże kroki, a jeśli powiążesz swoją zmianę z wydaniem łamiącym zgodność, drastycznie wydłużysz czas, po którym zmiana będzie dostępna. Dlatego dbaj o to, by cokolwiek robisz, nie łamało istniejącego zachowania.

## Krok 4: Wykonaj pozostałą pracę

**Pisz dobrą dokumentację.** Powinieneś napisać dokumentację dla każdej nowej możliwości, którą dodajesz do projektu. Czasem trzeba dodać zupełnie nową sekcję dokumentacji! Nie sądzę, że muszę przekonywać do korzyści z dokumentacji ani do tego, jak frustrujący bywa jej brak. Jeśli to zadanie jest dla Ciebie szczególnie trudne, przypuszczam, że duże modele językowe są dziś całkiem dobre w pisaniu dokumentacji i mogą być dobrym narzędziem do streszczenia działania funkcjonalności w przystępniejszej formie. Sam jeszcze tego nie próbowałem i nadal piszę całą dokumentację ręcznie.

**Przykłady to także dokumentacja.** Zazwyczaj dokumentacja techniczna kodu open source jest typu „opis techniczny”. To jednak tylko jeden rodzaj dokumentacji. Przykłady dodają smak „jak to zrobić” i czasem pokazanie naprawdę jest lepsze niż opowiedzenie. Jeśli dodajesz kolejną funkcjonalność do kodu, powinieneś podać kilka przykładów jej użycia.

## Krok 5: Linia mety

**Proaktywnie skontaktuj się z opiekunami.** Jeśli to większa zmiana, wykorzystaj kanały i kontakty nawiązane w kroku 2. Opiekunowie mogą chcieć formalnie omówić Twoją zmianę w ramach własnych procesów, a uprzedzenie ich, że poprawka jest gotowa do recenzji, może pomóc im ustalić jej priorytet. W przypadku mniejszych zmian zwykle tego nie robię, bo uważam, że to nieco irytujące pingować opiekunów w sprawie czegoś, o czym już zostali zasadniczo powiadomieni przez samo zgłoszenie poprawki.

**Grzecznie przypominaj się co jakiś czas, by zwiększyć widoczność.** Jeśli mam trudności z zainteresowaniem kogokolwiek zgłoszeniem poprawki, zwykle czekam tydzień lub dwa, a potem uprzejmie pinguję kilku opiekunów z prośbą, by rzucili okiem na poprawkę lub dali znać, czy powinienem zrobić coś jeszcze. Jeśli za pierwszym razem to nie pomoże, powtarzam to po kolejnym tygodniu mniej więcej. Gdy mija miesiąc lub około, zaczynam być bardziej kreatywny i sprawdzam, czy mogę dotrzeć do nich innym odpowiednim publicznym kanałem społecznościowym. Zawsze bądź uprzejmy i zdecydowanie nigdy nie bądź natarczywy; nawet jeśli uważasz, że pomagasz projektowi, zabierasz też czas i uwagę opiekunów.

**Gdy tylko opiekunowie zwrócą uwagę na Twoją pracę, działaj natychmiast.** Zwłaszcza w przypadku większych zgłoszeń, jeśli otrzymasz pierwszą recenzję kodu, staraj się odpowiedzieć na informację zwrotną w ciągu mniej więcej doby. Dzięki temu rozmowa o poprawce pozostaje świeża dla wszystkich. Opiekun właśnie poświęcił czas na zbudowanie kontekstu Twojej pracy, przeglądając kod, i z mojego doświadczenia docenia szybką reakcję na komentarze. Może być trudno to wyważyć, zależnie od własnych obowiązków zawodowych. Staram się uprzedzać, że gdy poprawka jest w końcowej fazie, powinienem mieć zarezerwowany bufor czasu pracy.

## Krok 6: Zamknij sprawę

**Jeśli dotarłeś tutaj, Twoja poprawka została zaakceptowana!** Zawsze jest wspaniałe uczucie (ulgi?), gdy widzisz, że scalenie zakończyło się pomyślnie. Nie zawsze tak bywa – mam pull requesty, które od lat czekają, zbierając skromny strumień smutnych komentarzy „+1”. Dla pragmatycznego współtwórcy nie jest to wielki problem, bo zwykle oznacza, że kod rzadko się zmienia, więc utrzymanie własnego forka nie jest zbyt pracochłonne.

**Podziękuj opiekunom, którzy przejrzeli Twój kod.** Bycie opiekunem to często niewdzięczne zajęcie, więc uważam, że szczere podziękowanie znaczy wiele. Często uczę się dużo na recenzjach kodu z opiekunami open source i traktuję to jako dar. Możesz po prostu zostawić podziękowanie w rozmowie o poprawce albo skontaktować się bezpośrednio, zależnie od tego, co wydaje się właściwsze w świetle dotychczasowej komunikacji.

**Zmniejsz swój współczynnik autobusowy (bus factor).** Czy zacząłeś pracę nad dłuższym zestawem powiązanych funkcjonalności? Jeśli tak, upewnij się, że wyraźnie udokumentowałeś gdzieś kolejne kroki tej pracy. Wiele może się zdarzyć. Możesz zaangażować się w inne obowiązki, które pochłoną całą Twoją uwagę, możesz zostać zwolniony, Twoja firma może w ogóle przestać używać oprogramowania, które poprawiałeś. Mimo to ktoś może chcieć później dokończyć to, co zacząłeś. Powinno to być możliwe bez Twojego udziału.

**Sprowadź swoje poprawki z powrotem do środka firmy.** Jeśli pracowałeś na prywatnym forku kodu, postaraj się włączyć swoje zmiany z powrotem do swojego forka. Być może uda Ci się nawet całkowicie zrezygnować z forka!
