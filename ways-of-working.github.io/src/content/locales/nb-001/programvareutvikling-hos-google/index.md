# Programvareutvikling hos Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Vi katalogiserer og beskriver Googles viktigste praksiser for programvareutvikling.

Kildekodelageret:

* Det meste av Googles kode ligger i ett samlet kildekodelager og er tilgjengelig for alle utviklere.

* Nesten all utvikling skjer i «hodet» av lageret, ikke på grener.

* Automatiske systemer kjører tester ofte.

* Kodetrær har eiere, og alle endringer i koden i treet må godkjennes av en eier.

Byggesystemet:

* Enkelte byggesteg må være «hermetiske»: de avhenger bare av det de har oppgitt som inndata.

* Enkelte byggesteg er deterministiske, så resultatene kan mellomlagres «i skyen», og ombygging går raskt.

* Hvert deltre kan ha kontroller før innsending.

Kodegransking:

* Google har bygget utmerkede nettbaserte verktøy for kodegransking.

* Alle endringer i hovedlageret MÅ granskes av minst én annen utvikler.

* Granskingsdiskusjonene for hvert prosjekt kopieres automatisk til en e-postliste for prosjektet.

* Det finnes en «eksperimentell» del av lageret der de vanlige kravene til gransking ikke håndheves.

* Utviklerne oppfordres til å holde hver enkelt endring liten.

* Større utfordringer deles helst opp i mindre endringer som lett kan granskes i én omgang.

Testing:

* Enhetstesting oppmuntres sterkt og er utbredt.

* Integrasjonstesting og regresjonstesting er også utbredt.

* Kontroller før innsending kan håndheves automatisk som del av granskingen og innsjekkingen.

* Lasttesting før utrulling er også obligatorisk hos Google.

* Google har automatiske verktøy for å måle testdekning.

Feilsporing:

* Vi sporer feil, ønsker om funksjoner, kundesaker og prosesser (som utgivelser og oppryddinger).
