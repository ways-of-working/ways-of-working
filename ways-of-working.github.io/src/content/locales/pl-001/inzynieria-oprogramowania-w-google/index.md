# Inżynieria oprogramowania w Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Katalogujemy i opisujemy kluczowe praktyki inżynierii oprogramowania w Google.

Repozytorium źródłowe:

* Większość kodu Google jest przechowywana w jednym, zunifikowanym repozytorium kodu źródłowego, dostępnym dla wszystkich inżynierów.

* Prawie cały rozwój odbywa się na „głowie” repozytorium, a nie na gałęziach.

* Zautomatyzowane systemy często uruchamiają testy.

* Drzewa kodu mają właścicieli, a każda zmiana kodu w drzewie musi zostać zatwierdzona przez właściciela.

System budowania:

* Pojedyncze kroki budowania muszą być „hermetyczne”: zależą tylko od zadeklarowanych danych wejściowych.

* Pojedyncze kroki budowania są deterministyczne, dzięki czemu wyniki można buforować „w chmurze”, a ponowne budowanie jest szybkie.

* Każde poddrzewo może mieć kontrole przed zatwierdzeniem zmian (presubmit).

Przegląd kodu:

* Google zbudowało doskonałe internetowe narzędzia do przeglądu kodu.

* Wszystkie zmiany w głównym repozytorium kodu źródłowego MUSZĄ zostać przejrzane przez co najmniej jednego innego inżyniera.

* Dyskusje z przeglądu kodu dla każdego projektu są automatycznie kopiowane na listę mailingową projektu.

* W repozytorium istnieje sekcja „eksperymentalna”, w której zwykłe wymagania dotyczące przeglądu kodu nie są egzekwowane.

* Inżynierów zachęca się do tego, by każda pojedyncza zmiana była niewielka.

* Większe wyzwania najlepiej dzielić na mniejsze zmiany, które można łatwo przejrzeć za jednym razem.

Testowanie:

* Testy jednostkowe są zdecydowanie zalecane i powszechnie stosowane.

* Testy integracyjne i regresyjne również są powszechnie stosowane.

* Kontrole przed zatwierdzeniem zmian mogą być automatycznie egzekwowane w ramach przeglądu kodu i procesu zatwierdzania.

* Testy obciążeniowe przed wdrożeniem są w Google również obowiązkowym standardem.

* Google ma zautomatyzowane narzędzia do pomiaru pokrycia testami.

Śledzenie błędów:

* Śledzimy błędy, prośby o nowe funkcje, problemy klientów oraz procesy (takie jak wydania czy prace porządkowe).
