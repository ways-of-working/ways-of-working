# Software engineering bij Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

We brengen de belangrijkste software-engineeringpraktijken van Google in kaart en beschrijven ze.

De broncoderepository:

* Het grootste deel van de code van Google staat in één gezamenlijke broncoderepository die voor alle engineers toegankelijk is.

* Vrijwel alle ontwikkeling gebeurt op de "head" van de repository, niet op branches.

* Geautomatiseerde systemen voeren regelmatig tests uit.

* Codebomen hebben eigenaren, en elke wijziging in de boom moet door een eigenaar worden goedgekeurd.

Het buildsysteem:

* Afzonderlijke buildstappen moeten "hermetisch" zijn: ze hangen alleen af van hun gedeclareerde invoer.

* Afzonderlijke buildstappen zijn deterministisch, waardoor resultaten "in de cloud" gecachet kunnen worden en rebuilds snel zijn.

* Elke deelboom kan presubmit-controles hebben.

Codereview:

* Google heeft uitstekende webgebaseerde codereviewtools gebouwd.

* Alle wijzigingen in de hoofdrepository MOETEN door minstens één andere engineer worden gereviewd.

* Codereviewdiscussies voor elk project worden automatisch gekopieerd naar een mailinglijst van het project.

* Er is een "experimenteel" deel van de repository waar de gebruikelijke eisen voor codereview niet worden afgedwongen.

* Engineers worden aangemoedigd om elke wijziging klein te houden.

* Grotere uitdagingen worden bij voorkeur opgeknipt in kleinere wijzigingen die in één keer eenvoudig te reviewen zijn.

Testen:

* Unittests worden sterk aangemoedigd en veel toegepast.

* Integratietests en regressietests worden ook veel toegepast.

* Presubmit-controles kunnen automatisch worden afgedwongen als onderdeel van het review- en commitproces.

* Belastingtests vóór de uitrol zijn bij Google eveneens de norm.

* Google heeft geautomatiseerde tools om testdekking te meten.

Bugtracking:

* We volgen bugs, functieverzoeken, klantproblemen en processen (zoals releases of opruimacties).
