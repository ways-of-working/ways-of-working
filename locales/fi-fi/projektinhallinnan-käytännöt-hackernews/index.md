# Projektinhallinnan käytännöt - Hacker Newsin osallistujilta

https://news.ycombinator.com/item?id=16377523

Kommenttien tiivistelmät:

* Olen käynyt läpi vesiputouksen, ketteryyden, scrumin, "ketteryyden", "scrumin", kanbanin ja tehtävälistat. Silti en voi osoittaa yhtä projektinhallinnan tapaa, joka olisi ihmelääke. Olen kuitenkin oivaltanut, että seuraavat olosuhteet parantavat onnistumisen todennäköisyyttä: pienet tiimit, jotka koostuvat pelottavan fiksuista, vastuuntuntoisista ihmisistä, joille annetaan hyvin muotoiltu tavoite (ei ratkaisu) ja jotka jätetään rauhaan ilman häiriöitä. Jos tähän ei päästä, lähes aina joutuu mikromanagetoinnin ansaan.

* Ketteryys on edelleen oikea tie, ja vaikka monet organisaatiot ovat alkaneet ketteröityä, ne ovat edelleen kaukana ketteryydestä. Mielestäni Scrum on osa ongelmaa ja huonoin kaikista ketteristä menetelmistä. Sen vahvuus on varmasti se, että on hyvin tarkkaan määritelty, mitä pitää toteuttaa "tehdäkseen" Scrumia, mutta kuten ketterä manifesti toteaa, ketteryys tarkoittaa, että arvostetaan "yksilöitä ja vuorovaikutusta enemmän kuin prosesseja ja työkaluja".

* Älä tee "projekteja" lainkaan. Sen sijaan kaikki on joko "parannus" tai "virhe", pilkottuna pienimpään käyttöönotettavaan osaan. Näillä voi olla teemoja (epicit), tunnisteita ja riippuvuuksia. Priorisoi yhdessä liiketoiminnan kanssa, mutta älä suunnittele kuin muutaman kuukauden eteenpäin.

* SAFe sisällyttää suoraan prosessin arvioinnin ja parantamisen *ja* tunnustaa, että eri organisaatioille ja eri tehtäviin sopiva prosessin lähtökohta on erilainen, eikä se edes kehyksessään sanele tiimin alemman tason prosessia, vaikka kuvaakin, mitkä prosessiyhdistelmät ovat yleisiä. Siksi se vaikuttaa olevan, niin pitkälle kuin valmis lähtökohtaprosessi voi olla, melko vankka konkreettinen toteutus ketterän manifestin arvoista.

* Pidän WhatsAppin lähestymistavasta. Palkkaa fiksuja ihmisiä. Jos virhe löytyy, tutki ja korjaa se heti. Pidä virhejono nollassa. Minimaalinen ohjelmistojalanjälki: älä laita pinoosi ohjelmistoja, joita et tarvitse. Ei QA-tiimiä, ei vesiputousta, ei kanbaneita, ei scrumeja. Paljon pieniä, yksinkertaisia käyttöönottoja.

* Käytän Kanbanin kaltaista lähestymistapaa, jota täydentää Trelloa monipuolisempi työkalu. Clubhouse on henkilökohtainen suosikkini. Lisäksi suuntaus ja ajattelutapa, jonka olisi pitänyt jo yleistyä (mutta ei ole), on http://asyncmanifesto.org/ . Se on yleensä välttämätön, jos mikä tahansa osuus kehitystiimistäsi työskentelee etänä.

* Suuryritysasiakkaalle, kuten pankille, tai laitteiston ja ohjelmiston sekaympäristöön saatat nähdä Kanbania/ketteryyttä pienissä alatiimeissä, mutta varsinainen projekti ajetaan Prince2:lla. Prince2 on melko joustava siinä, että yksittäiset tehtävät voi ajaa haluamallaan tavalla, mutta älä odota pystyväsi muokkaamaan vaatimuksia lennossa ilman, että perustelet, miten se vaikuttaa "liiketoimintatapaukseen".

* Olen alkanut harjoittaa Getting Things Done (GTD) -menetelmää ja se on toiminut tähän asti loistavasti. Suosittelen hankkimaan David Allenin kaksi kirjaa. Niiden kunnolliseen läpikäyntiin menee viikonloppu ja toimintatavan muuttamiseen vielä muutama päivä.

* Kanban. Oikein tehtynä se sallii tuotteen omistajan tai johtajan järjestellä prioriteetteja dynaamisesti, kunhan ne eivät ole työn alla, se tuo esiin, missä resurssi- tai prosessiongelmat aiheuttavat pullonkaulan, eikä siinä ole yhtä paljon seremonioita. ... Kanban on ehdottomasti paljon parempi kuin Scrum. ... Yksi Kanban-prosessin vaiheista ennen kuin ohjelmisto menee tuotantoon on UAT. Jos UAT:n keskeneräisen työn rajoitus ylittää määritellyn kynnyksen, on aika pitää demo ja hoputtaa ihmisiä, joiden pitää antaa lopullinen hyväksyntä.

* Agile ja Scrum (isolla A/S) ovat haalistuneet ketteryydeksi ja scrumiksi (pienellä a/s). "Yksi oikea ja pyhä prosessi" on muuttunut joukoksi prosesseja, joita organisaatio kehittää iteroiden. Prosessin pitäisi sopia tiimiin/organisaatioon. Tiimin/organisaation ei pitäisi sopia prosessiin. Itselläni on ollut hyvä kokemus kanbanin ja moniosaisen arvioinnin yhdistelmästä sekä Monte Carlo -simulaatioista valmistumispäivien ennustamiseen. Tähän mennessä se on toiminut hyvin, ja muutoksia pystyy hallitsemaan samalla kun valmistumisajat ovat ennustettavissa.

*  Tutustu OKR-menetelmään, jolla pidemmän aikavälin suunnittelu sidotaan lyhyemmän aikavälin tuotoksiin: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Suurissa hankkeissa olen aina kannattanut ajatusta "määrittele vesiputouksella, rakenna ketterästi". Jos et todella paiskaa töitä etukäteen kaikkien niiden vaihtoehtojen parissa, joita sidosryhmät haluavat tutkia lopputuotteessa, ja saa niitä täysin listattua ja arvioitua ennen kuin ensimmäistäkään koodiriviä on kirjoitettu, niin "ketterän" osuuden pitäisi olla yksinkertaisesti suunnan muuttamista siinä, mitkä asiat katsotaan kriittisimmiksi minimikelpoisen tuotteen toimittamiselle sen mukaan, missä kohdassa kokonaishanketta ollaan.

* Palveluna toteutettavissa projekteissa (kuten konsultoinnissa) käytä kanbania, mutta ota mukaan epicit ja sprintit niin, että epicit viestitään asiakkaalle pelkkinä "vaiheina" ja sprintit ovat kehittäjätiimin sisäisiä. Projektipäällikön (PM) pitäisi pystyä myös ainakin jonkin verran ratkaisusuunnitteluun. Parhaat projektit, joissa olen ollut mukana, ovat olleet sellaisia, joissa PM oli myös ratkaisuarkkitehti (SA). Jokaiselle projektille nimetään tekninen vetäjä (TL). Hän on PM/SA:n oikea käsi ja ensisijainen yhteyshenkilö. TL hoitaa SA:n vision suunnittelun ja toteutuksen. Hän myös hallinnoi tehtävien jakamista kehitystiimille ja toimii heidän eskalointipisteenään. TL:n täytyy pystyä astumaan asiakkaan eteen ja selittämään tekninen jargon tavalla, jonka asiakas ymmärtää. Olen nähnyt edellä kuvatun toimivan erittäin hyvin konsultoinnissa projekteissa, joiden budjetti on 2-3 miljoonan dollarin luokkaa.

* Tärkeitä kysymyksiä ovat: onko teillä hajautetut vai samassa paikassa työskentelevät tiimit? Tiimin jäsenten kypsyys, vuodet IT-alalla, yhdessä työskentely? Tiimin jäsenten välillä, tiimien sisällä sekä tiimien ja johdon välillä tällä hetkellä olevat yhteistyö- ja viestintähaasteet? Jos käytät aikaa näiden kysymysten analysointiin, sinulla on hyvät mahdollisuudet onnistua.
