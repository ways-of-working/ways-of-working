# Niespisane prawa inżynierii w Stedi

Ten dokument przedstawia fundamenty kultury inżynierskiej w Stedi. W wyniku stosowania tych ram rozwój produktu może czasem zatrzymać się z piskiem opon. Sama praca może być żmudna i frustrująca. Postęp może trwać wielokrotnie dłużej, niż trwałby przy innych metodach.

Ten wpływ jest krótkoterminowy, nieistotny i ostatecznie bez znaczenia. Ramy te są zgodne z naszymi długoterminowymi ambicjami; nic nie jest ważniejsze niż utrzymywanie wysokiego poziomu w tych wymiarach.

Na tym polega różnica między zasadami a preferencjami: zasady to to, co robisz bez względu na koszt – wszystko inne to tylko preferencje.

### Kluczowe założenia

* Minimalizuj długoterminowy żmudny nakład pracy operacyjnej.

* Eliminuj marnotrawstwo.

### Praktyki

Poniższe praktyki stanowią absolutne minimum oczekiwań wobec wszystkich zespołów:

* Bezpieczeństwo to zadanie numer zero.

  * Nie ma nic ważniejszego niż zabezpieczenie naszych systemów.

* Nadaj priorytet dyżurom.

  * Wdrażaj dokładne, pragmatyczne alertowanie i alarmowanie.

  * Oczekuje się, że poziom bazowy alertów i alarmów wynosi zero.

  * Priorytetyzuj pracę nad usuwaniem przyczyn wywołań ponad wszystko inne, z wyjątkiem bezpieczeństwa.

* Definiuj całą infrastrukturę jako kod.

  * Definiuj całą infrastrukturę produkcyjną jako kod, od potoków budowania i wdrażania po pulpity operacyjne.

  * Automatyzuj aktualizacje zależności i wdrożenia na produkcję.

  * Utrzymuj aktualność wszystkich zależności we wszystkich niezarchiwizowanych repozytoriach.

  * Zależności można aktualizować pojedynczo lub partiami, w czasie rzeczywistym lub z pewnym opóźnieniem (ze względów bezpieczeństwa lub wygody), ale proces musi być zautomatyzowany.

* Badaj metryki usług, czasy budowania i koszty infrastruktury.

  * Przeglądaj metryki usług, czasy budowania i koszty infrastruktury (zarówno w przeliczeniu na żądanie, jak i łączne wydatki).

  * Celem nie jest ścisła minimalizacja tych metryk poprzez nieograniczone inwestycje o malejących zyskach, lecz wychwytywanie wad konfiguracji lub implementacji, które powodują niepotrzebne marnotrawstwo.

* Wyprzedzaj ból.

  * Gdy przyszłość usługi jest pewna (to znaczy, gdy osiąga lub wkrótce osiągnie GA), wyprzedzająco zajmij się problemami technicznymi, które z czasem stają się trudniejsze (np. zmiany niekompatybilne wstecz; poważne niedostatki architektury).

### Praktyki dotyczące praktyk

"Najlepsze starania" są nieskuteczne – gdyby wystarczyły "najlepsze starania", wszystko byłoby już na swoim miejscu!

Zamiast tego wdrażaj mechanizmy ciągłego doskonalenia – ogólnie: tam, gdzie to możliwe, kontrole zapobiegawcze i/lub wykrywające, wraz z procesem analizy przyczyn źródłowych dla wszelkich wyjątków.

## Wybór komponentów

W walce z entropią stosujemy następujące ramy priorytetyzacji typów komponentów:

* Zarządzane, "bezserwerowe" elementy składowe.

  * Używaj zarządzanych, bezserwerowych (definiowanych jako "wycena oparta na użyciu, przy niewielkim lub zerowym planowaniu zdolności przetwarzania") elementów składowych wszędzie, gdzie to możliwe, nawet kosztem funkcjonalności.

  * Spośród tych zarządzanych opcji usług używaj elementu składowego najwyższego rzędu, który pasuje do danego przypadku użycia.

* Biblioteki open source i otwarte standardy.

  * Tam, gdzie nie da się znaleźć odpowiedniej usługi zarządzanej, używaj bibliotek open source i przyjmuj otwarte standardy wszędzie, gdzie to możliwe.

* Nasz własny kod i formaty.

  * Gdy wyczerpano wszystkie inne opcje, zbuduj to sami.

### Ramy wyboru źródeł komponentów

* Optymalizuj pod kątem spójnego zestawu komponentów, a nie wybierania najlepszych w swojej klasie opcji, nawet gdy istnieją bardziej atrakcyjne lub popularne alternatywy.

* Wybierając zestaw komponentów, inwestuj w stale się wzmacniające ekosystemy budowane przez organizacje o wysokiej dynamice, które są filozoficznie zbieżne ze Stedi. Obecne ekosystemy to AWS (infrastruktura) i GitHub (kontrola wersji, budowanie i wdrażanie).

* Wprowadzaj nowe ekosystemy na wyraźnej granicy (np. GitHub do kontroli wersji, budowania i wdrażania kodu; AWS do uruchamiania kodu), a nie w środku systemu. Na przykład nie użylibyśmy bazy danych hostowanej w PlanetScale w skądinąd całkowicie opartym na AWS zapleczu.

## Refaktoryzacje

Często znajdujemy bardziej odpowiednie sposoby zbudowania czegoś (to znaczy bardziej odpowiednie według opisanych powyżej ram) po rozpoczęciu pracy lub po jej zakończeniu. Na przykład możemy zacząć od napisania własnego kodu, by później zdać sobie sprawę, że to, co napisaliśmy, przypomina jakąś bibliotekę open source.

Gdy refaktoryzacja:

* z czasem będzie łatwiejsza, poczekamy, aż stanie się łatwiejsza.

* z czasem będzie trudniejsza, zrobimy ją bez zwłoki.

Ogólnie, rozważając refaktoryzację, w ramach pytamy: gdybyśmy zaczynali dziś od nowa, wiedząc to wszystko, co wiemy teraz, czy zbudowalibyśmy to w nowy sposób, który rozważamy? Jeśli tak, czy z czasem będzie to łatwiejsze, czy trudniejsze? Jeśli zbudowałbyś to w nowy sposób i z czasem będzie to trudniejsze, zrób to teraz.

To powiedziawszy, wielkoskalowe migracje boczne (przenoszenie "lift-and-shift", które daje funkcjonalnie równoważne doświadczenie klienta) są niezwykle kosztowne. Staramy się ich unikać, gdy to możliwe.


## Komunikacja


### Omawianie kompromisów

Jak każde podejście do budowania oprogramowania, podejście Stedi wiąże się z wieloma kompromisami – w tym między innymi:

* Usługi zarządzane, biblioteki open source i otwarte standardy często mają stromą krzywą uczenia się i słabą dokumentację; często są mało elastyczne i brakuje im funkcjonalności.

* Usługi zarządzane trudniej testować, wolniej się na nich iteruje i trudniej je diagnozować; są drogie i mają nieprzewidywalne plany rozwoju.

* Utrzymywanie infrastruktury jako kodu jest żmudne i bolesne.

* Automatyczne aktualizacje zależności rozpraszają i są podatne na błędy.

Te same kompromisy będą powracać raz za razem; wyliczanie ich na każdym etapie rozprasza i demoralizuje. Zamiast tego skupiaj dyskusje na łagodzeniu skutków. Na przykład:

* "Skoro ta usługa zarządzana będzie trudna do testowania jednostkowego, opracujmy plan, jak możemy wdrażać z pewnością."

* "Ponieważ pętla informacji zwrotnej przy wdrożeniach w chmurze jest wolniejsza niż przy lokalnym programowaniu, powinniśmy zainwestować w narzędzia, które ją przyspieszą."

* "Dokumentacja tej biblioteki AWS jest skąpa i nieaktualna, więc zadbajmy o to, by wnosić do niej wkład wcześnie i często, zanim stracimy kontekst."

* "Ta usługa AWS nie obsługuje funkcji, której będziemy później potrzebować, więc umówmy spotkanie z PM-em z AWS, żeby sprawdzić, czy jest w ich planach, zanim zbudujemy ją sami."

### Omawianie przeszkód

Technologia szybko się rozwija. Wszystkie funkcje i funkcjonalności, z których dziś korzystamy, kiedyś nie istniały; funkcje i funkcjonalności, które dziś nie istnieją, mogą istnieć jutro. Co najważniejsze, funkcje i funkcjonalności, które według ciebie dziś nie istnieją, mogą już istnieć.

Gdy natrafiasz na przeszkodę lub pozorny ślepy zaułek – na przykład gdy wydaje się, że dana usługa zarządzana lub biblioteka nie potrafi czegoś zrobić – rozróżniaj sytuację, gdy ostatecznie ustaliłeś, że coś nie jest obsługiwane, od sytuacji, gdy wyczerpałeś pomysły, na które wpadłeś, ale nie udowodniłeś ostatecznie, że to niemożliwe.

Innymi słowy: "brak dowodu" to nie "dowód braku". Fałszywe stwierdzenia niemożliwości są dla nas niezwykle kosztowne, zwłaszcza dlatego, że fałszywe stwierdzenie w jednym zakątku Stedi rozchodzi się na całe Stedi.

Coś jest ostateczne, gdy możesz podać link do dokumentacji źródłowej potwierdzającej, że to niemożliwe.

* Dopuszczalne: "Lambda nie może działać dłużej niż 15 minut – zob. dokumentację: Function timeout – 900 seconds (15 minutes)."

* Niedopuszczalne: "X-ray nie obsługuje śladów między kontami [brak odniesienia]."

Gdy próbowałeś wielu rzeczy, ale nie udało ci się tego uruchomić, nie jest to ostateczne.

* Dopuszczalne: "Nie udało mi się zabezpieczyć tego zasobu AWS za pomocą roli ograniczonej do najemcy. Oto, co próbowałem..."

* Niedopuszczalne: "Dostęp IAM ograniczony do najemcy się do tego nie nadaje."

Jeśli próbowałeś wielu rzeczy i nie udało ci się czegoś uruchomić, napisz gdzieś: "Nie udało mi się tego uruchomić, a kończą mi się pomysły/czas. Oto, co próbowałem..." Najszybszym sposobem na utratę wiarygodności jest fałszywe i autorytatywne ogłaszanie, że coś jest niemożliwe, bez wykonania pracy, która by to poparła.

Z drugiej strony, jeśli widzisz, że coś ogłoszono niemożliwym bez dokumentacji na poparcie, poproś o dokumentację. Jeśli widzisz, że tak się dzieje, a nie prosisz o poparcie tego pracą, obniżasz naszą poprzeczkę rzetelności technicznej.

### Komunikacja pisemna

Nasz standard "Zapisuj ważne rzeczy" nie oznacza "rejestruj działania już podjęte".

Najważniejszą funkcją pisania jest bycie narzędziem do myślenia. Wynika z tego, że pisanie powinno niemal zawsze poprzedzać działanie, szczególnie w tworzeniu oprogramowania.

Paul Graham ujął to trafnie w eseju, z którego poniżej przytaczam fragmenty:

"Pisanie o czymś, nawet o czymś, co dobrze znasz, zwykle pokazuje, że nie znałeś tego tak dobrze, jak sądziłeś. Ubieranie pomysłów w słowa to ostry sprawdzian.

Gdy coś opublikujesz, przyjmuje się, że to, co napisałeś, było tym, co myślałeś, zanim to napisałeś. To były twoje pomysły, a teraz je wyraziłeś. Ale wiesz, że to nieprawda.

Nie chodzi tylko o to, że trzeba zamknąć pomysły w konkretnych słowach, co czyni pisanie tak wymagającym. Prawdziwym sprawdzianem jest czytanie tego, co napisałeś. Trzeba udawać neutralnego czytelnika, który nie wie nic o tym, co masz w głowie, a tylko to, co napisałeś.

Mogą istnieć ludzie, których myśli są tak doskonale ukształtowane, że po prostu płyną prosto w słowa. Ale nigdy nie znałem nikogo, kto by tak potrafił, a gdybym spotkał kogoś, kto mówi, że potrafi, wydawałoby się to dowodem jego ograniczeń, a nie umiejętności. Rzeczywiście, to motyw z filmów: facet, który twierdzi, że ma plan na zrobienie czegoś trudnego, a gdy dopytać, stuka się w głowę i mówi "Wszystko jest tutaj". Każdy, kto ogląda film, wie, co to znaczy. W najlepszym razie plan jest mglisty i niekompletny. Bardzo prawdopodobne, że jest jakaś nieodkryta wada, która całkowicie go unieważnia.

W precyzyjnie zdefiniowanych dziedzinach można tworzyć kompletne idee w głowie. Ludzie potrafią na przykład grać w szachy w myślach. A matematycy potrafią pewną ilość matematyki wykonać w głowie, choć nie wydają się pewni dowodu powyżej pewnej długości, dopóki go nie zapiszą. Ale wydaje się to możliwe tylko z ideami, które da się wyrazić w języku formalnym.

Powód, dla którego tak długo ustalam ten dość oczywisty fakt, jest taki, że prowadzi on do kolejnego, który wielu ludzi uzna za szokujący. Jeśli zapisanie pomysłów zawsze czyni je bardziej precyzyjnymi i kompletnymi, to nikt, kto nie pisał o danym temacie, nie ma w pełni ukształtowanych idei na jego temat. A ktoś, kto nigdy nie pisze, nie ma w pełni ukształtowanych idei na żaden nietrywialny temat.

Wydaje im się, że mają, zwłaszcza jeśli nie mają zwyczaju krytycznie badać własnego myślenia. Idee mogą sprawiać wrażenie kompletnych. Dopiero gdy próbujesz ubrać je w słowa, odkrywasz, że takie nie są. Jeśli więc nigdy nie poddajesz swoich idei temu sprawdzianowi, nie tylko nigdy nie będziesz miał w pełni ukształtowanych idei, ale też nigdy tego nie zauważysz.

Ubieranie pomysłów w słowa z pewnością nie gwarantuje, że będą słuszne. Dalece nie. Ale choć nie jest to warunek wystarczający, jest konieczny."

Napisanie dokumentu nie jest czczym gestem, a poproszenie kogoś o dokument na jakiś temat nie jest karą ani mechanizmem kontroli. Pisanie dokumentu to sposób na:

* ujawnienie wymagań i założeń oraz

* zadbanie o jasność rozumowania wynikającego z tych wymagań i założeń.

Bez tego kroku nasze oprogramowanie ma niewielkie szanse na dostarczenie w długim okresie wyników, jakich chcemy.

Zauważ, że dokument nie musi koniecznie mieć formy prozy – w niektórych przypadkach właściwym formatem dokumentu może być proponowana specyfikacja API z wypunktowanymi listami ograniczeń, zasad lub wymagań. Celem dokumentu jest urzeczywistnienie twojego myślenia i podzielenie się nim z innymi.

Na koniec: nie każdy tutaj musi pisać dokumenty. Niektórzy chcą po prostu wykonywać i jest na to mnóstwo miejsca – ale jeśli chcesz tylko wykonywać, będziesz realizować plan, architekturę lub implementację opisaną w cudzym dokumencie. Nasza dziedzina jest zbyt złożona, a nasze ambicje zbyt duże, aby budować oprogramowanie byle jak.
