# Sposoby pracy dla formatów daty i czasu

Często pracujemy z zespołami na całym świecie i często mamy do czynienia z datami i godzinami. W komunikacji technicznej cenimy sposoby pracy, które są skuteczne na całym świecie, a także wygodne dla użytkowników komputerów.

W przypadku formatów dat preferuj standardowe formaty ISO, które da się sortować, zamiast niestandardowych formatów, których sortować się nie da. Przykład: preferuj format daty "RRRR-MM-DD" zamiast amerykańskiej konwencji "M/D 'RR".

W przypadku formatów czasu preferuj standardowe 24-godzinne formaty ISO zamiast niestandardowych formatów 12-godzinnych. Przykład: preferuj "14:00" zamiast "2:00 p.m.", "2pm" czy "druga po południu".

W przypadku stref czasowych preferuj podawanie skrótów zamiast ich pomijania. Przykład: preferuj "10:00 ET" (oznaczające strefę czasową wschodnią) zamiast "10:00" (bez strefy czasowej).

W przypadku stref czasowych, które czasem stosują czas letni, preferuj strefę zbiorczą zamiast strefy letniej lub strefy zimowej. Przykład: preferuj "ET" (czas wschodni) zamiast "EDT" (wschodni czas letni) lub "EST" (wschodni czas standardowy).

W przypadku formatów daty i czasu w dziennikach zdarzeń (logach) preferuj czas Zulu zamiast czasu lokalnego; na przykład preferuj "10:00:00Z" zamiast "10:00:00 ET". Są od tego wyjątki, gdy ważne jest, aby w logach używać czasu lokalnego.
