# Kirjoittamattomat lait Stedin kehitystyössä

Tämä dokumentti kokoaa yhteen Stedin insinöörikulttuurin kulmakivet. Kehyksen noudattamisen seurauksena tuotekehitys voi toisinaan pysähtyä kirskuen. Itse työ voi olla työlästä ja turhauttavaa. Eteneminen voi viedä moninkertaisesti enemmän aikaa kuin muilla menetelmillä.

Tämä vaikutus on lyhytaikainen, mitätön ja lopulta merkityksetön. Kehys on linjassa pitkän aikavälin tavoitteidemme kanssa; mikään ei ole tärkeämpää kuin korkean tason ylläpitäminen näillä osa-alueilla.

Se on periaatteiden ja mieltymysten ero: periaatteet ovat sitä, mitä teet kustannuksista riippumatta - kaikki muu on vain mieltymys.

### Keskeiset periaatteet

* Minimoi pitkän aikavälin operatiivinen rutiinityö.

* Poista hukka.

### Käytännöt

Seuraavat käytännöt ovat kaikkien tiimien vähimmäisodotus:

* Tietoturva on työ nolla.

  * Mikään ei ole tärkeämpää kuin järjestelmiemme suojaaminen.

* Priorisoi päivystys.

  * Toteuta perusteelliset, käytännönläheiset hälytykset ja alarmit.

  * Hälytysten ja alarmien perustason odotetaan olevan nolla.

  * Priorisoi töitä, jotka poistavat hälytysten syitä, kaiken muun paitsi tietoturvan edelle.

* Määrittele kaikki infrastruktuuri koodina.

  * Määrittele kaikki tuotantoinfrastruktuuri koodina, rakennus- ja käyttöönottoputkista operatiivisiin kojelautoihin.

  * Automatisoi riippuvuuksien päivitykset ja tuotantoon viennit.

  * Pidä kaikki riippuvuudet ajan tasalla kaikissa arkistoimattomissa repositorioissa.

  * Riippuvuudet voidaan päivittää yksitellen tai erissä, reaaliajassa tai viiveellä (tietoturvan tai mukavuuden vuoksi), mutta prosessin täytyy olla automatisoitu.

* Tutki palvelumittareita, rakennusaikoja ja infrastruktuurikustannuksia.

  * Tarkastele palvelumittareita, rakennusaikoja ja infrastruktuurikustannuksia (sekä pyyntökohtaisesti että kokonaiskulutuksena).

  * Tavoitteena ei ole minimoida näitä mittareita ehdottomasti rajattomalla panostuksella, jonka tuotto pienenee, vaan tuoda esiin konfiguraation tai toteutuksen virheet, jotka aiheuttavat turhaa hukkaa.

* Vedä kipu etuajassa.

  * Kun palvelun tulevaisuus on varma (eli kun se saavuttaa tai pian saavuttaa yleisen saatavuuden, GA), vedä etuajassa esiin tekniset ongelmat, jotka vaikeutuvat ajan myötä (esim. taaksepäin yhteensopimattomat muutokset; merkittävät arkkitehtuuripuutteet).

### Käytännöt käytännöille

"Parhaan kykymme mukaan" ei toimi - jos se riittäisi, kaikki olisi jo kunnossa!

Sen sijaan toteuta mekanismeja jatkuvaan parantamiseen - yleisesti: ehkäiseviä ja/tai havaitsevia kontrolleja aina kun mahdollista, ja poikkeuksille juurisyyanalyysiprosessi.

## Komponenttien valinta

Taistelussa entropiaa vastaan käytämme komponenttityypeille seuraavaa priorisointikehystä:

* Hallitut, "serverless"-perusosat.

  * Käytä hallittuja, serverless-perusosia (määritelty: "käyttöön perustuva hinnoittelu, jossa kapasiteettisuunnittelua tarvitaan vähän tai ei lainkaan") aina kun mahdollista, vaikka toiminnallisuuden kustannuksella.

  * Näiden hallittujen palveluvaihtoehtojen sisällä käytä korkeimman tason perusosaa, joka sopii kyseiseen käyttötapaukseen.

* Avoimen lähdekoodin kirjastot ja avoimet standardit.

  * Jos sopivaa hallittua palvelua ei löydy, käytä avoimen lähdekoodin kirjastoja ja ota käyttöön avoimia standardeja aina kun mahdollista.

* Oma koodimme ja omat formaattimme.

  * Kun kaikki muut vaihtoehdot on käytetty loppuun, rakennamme sen itse.

### Valintakehys komponenttien lähteille

* Optimoi yhtenäistä komponenttijoukkoa sen sijaan, että valitset kunkin alan parhaat vaihtoehdot, vaikka houkuttelevampia tai suositumpia vaihtoehtoja olisi olemassa.

* Kun valitset komponenttijoukkoa, panosta jatkuvasti kumuloituviin ekosysteemeihin, joita rakentavat nopeasti etenevät organisaatiot, jotka ovat filosofisesti linjassa Stedin kanssa. Nykyisiä ekosysteemejä ovat AWS (infrastruktuuri) ja GitHub (lähdekoodin hallinta, rakennus ja käyttöönotto).

* Ota uudet ekosysteemit käyttöön selvällä rajapinnalla (esim. GitHub koodin lähdekoodin hallintaan, rakennukseen ja käyttöönottoon; AWS koodin ajamiseen) sen sijaan, että ne otettaisiin käyttöön keskellä järjestelmää. Emme esimerkiksi käyttäisi PlanetScalessa isännöityä tietokantaa muuten täysin AWS-pohjaisessa taustajärjestelmässä.

## Refaktoroinnit

Löydämme usein sopivampia tapoja rakentaa jotakin (eli sopivampia yllä lueteltujen kehysten mukaan) kun olemme jo aloittaneet tai valmistuneet. Voimme esimerkiksi aloittaa kirjoittamalla oman koodin ja huomata myöhemmin, että kirjoittamamme muistuttaa jotakin avoimen lähdekoodin kirjastoa.

Kun refaktorointi:

* helpottuu ajan myötä, odotamme, kunnes se helpottuu.

* vaikeutuu ajan myötä, teemme sen viipymättä.

Yleisesti ottaen refaktorointia harkittaessa kehys on kysyä: jos aloittaisimme alusta tänään tietäen kaiken, minkä nyt tiedämme, rakentaisimmeko sen tällä uudella tavalla, jota harkitsemme? Jos kyllä, helpottuuko vai vaikeutuuko se ajan myötä? Jos rakentaisit sen uudella tavalla ja se vaikeutuu ajan myötä, tee se nyt.

Siitä huolimatta laajamittaiset sivuttaissiirtymät (nosta-ja-siirrä-toimenpiteet, joiden tuloksena on toiminnallisesti vastaava asiakaskokemus) ovat erittäin kalliita. Pyrimme välttämään niitä mahdollisuuksien mukaan.


## Viestintä


### Kompromissien käsittely

Kuten kaikki ohjelmistonkehityksen lähestymistavat, Stedin tapa sisältää monia kompromisseja - mukaan lukien, mutta ei suinkaan vain:

* Hallituilla palveluilla, avoimen lähdekoodin kirjastoilla ja avoimilla standardeilla on usein jyrkkä oppimiskäyrä ja heikko dokumentaatio; ne ovat usein jäykkiä ja niistä puuttuu toiminnallisuutta.

* Hallittuja palveluita on vaikeampi testata, niitä vasten iterointi on hitaampaa ja niiden vianmääritys on vaikeampaa; ne ovat kalliita ja niiden tiekartat ovat ennalta arvaamattomia.

* Infrastruktuurin ylläpito koodina on työlästä ja tuskallista.

* Automatisoidut riippuvuuspäivitykset häiritsevät ja ovat virhealttiita.

Nämä samat kompromissit tulevat esiin yhä uudelleen; niiden luetteleminen jokaisessa risteyskohdassa on häiritsevää ja lannistavaa. Keskity sen sijaan keskusteluissa lieventämiseen. Esimerkiksi:

* "Koska tätä hallittua palvelua on vaikea yksikkötestata, laaditaan suunnitelma siitä, miten voimme toimittaa luottavaisin mielin."

* "Koska pilvikäyttöönoton palautesilmukka on hitaampi kuin paikallinen kehitys, meidän pitäisi panostaa työkaluihin sen nopeuttamiseksi."

* "Tämän AWS-kirjaston dokumentaatio on niukkaa ja vanhentunutta, joten varmistetaan, että osallistumme siihen varhain ja usein ennen kuin konteksti katoaa."

* "Tämä AWS-palvelu ei tue ominaisuutta, jota tulemme tarvitsemaan myöhemmin, joten sovitaan tapaaminen AWS:n tuotepäällikön kanssa selvittääksemme, onko se heidän tiekartallaan, ennen kuin rakennamme sen itse."

### Esteistä keskusteleminen

Teknologia kehittyy nopeasti. Kaikki ominaisuudet ja toiminnallisuudet, joita käytämme tänään, eivät olleet olemassa jossain vaiheessa; ominaisuudet ja toiminnallisuudet, joita ei ole tänään, saattavat olla olemassa huomenna. Tärkeintä on, että ominaisuudet ja toiminnallisuudet, joiden luulet olevan olematta olemassa tänään, saattavat jo olla olemassa.

Kun kohtaat esteen tai näennäisen umpikujan - esimerkiksi kun vaikuttaa siltä, ettei tietty hallittu palvelu tai kirjasto pysty johonkin - tee ero sen välillä, onko vakuuttavasti todettu, ettei jotain tueta, vai oletko vain käyttänyt loppuun ideat, joita olet keksinyt, mutta et ole varmasti osoittanut, ettei se ole mahdollista.

Toisin sanoen: "todisteiden puuttuminen" ei ole "todiste puuttumisesta". Virheelliset päätelmät mahdottomuuksista ovat meille erittäin kalliita, erityisesti koska virheellinen päätelmä yhdessä Stedin kolkassa leviää koko Stediin.

Jokin on varmasti todettu, kun voit antaa linkin lähdedokumentaatioon, joka vahvistaa, ettei se ole mahdollista.

* Hyväksyttävä: "Lambda ei voi ajaa yli 15 minuuttia - katso dokumentaatio: Function timeout - 900 seconds (15 minutes)."

* Ei hyväksyttävä: "X-ray ei tue tilien välisiä jälkiä [ei lähdeviitettä]."

Kun olet kokeillut useita asioita, mutta et ole saanut sitä toimimaan, se ei ole varmaa todentamista.

* Hyväksyttävä: "En ole onnistunut rajaamaan tämän AWS-resurssin käyttöä vuokralaiskohtaisella roolilla. Tässä on, mitä olen kokeillut..."

* Ei hyväksyttävä: "Vuokralaiskohtainen IAM-käyttöoikeus ei toimi tähän."

Jos olet kokeillut useita asioita etkä ole saanut jotakin toimimaan, kirjoita jonnekin: "En ole saanut tätä toimimaan, ja ideat/aika alkavat loppua. Tässä on, mitä olen kokeillut..." Nopein tapa menettää uskottavuus on julistaa virheellisesti ja auktoriteetilla, ettei jokin ole mahdollista, tekemättä työtä sen tueksi.

Toisaalta, jos näet jonkin julistettavan mahdottomaksi ilman tukevaa dokumentaatiota, pyydä dokumentaatiota. Jos näet tämän tapahtuvan etkä pyydä työtä sen tueksi, olet laskenut teknisen tarkkuutemme tasoa.

### Kirjallinen viestintä

Standardimme "Kirjoita tärkeät asiat muistiin" ei tarkoita "kirjaa jo tehdyt toimet".

Kirjoittamisen tärkein tehtävä on ajattelun työkalu. Tästä seuraa, että kirjoittamisen pitäisi lähes aina edeltää toimintaa, erityisesti ohjelmistokehityksessä.

Paul Graham selitti tämän hyvin esseessä, josta olen poiminut alla olevat kohdat:

"Jostakin kirjoittaminen, jopa jostakin, minkä tuntee hyvin, osoittaa yleensä, ettei tuntenut sitä niin hyvin kuin luuli. Ajatusten pukeminen sanoiksi on ankara koe.

Kun julkaiset jotakin, käytäntö on, että se, mitä kirjoitit, oli sitä, mitä ajattelit ennen kirjoittamista. Nämä olivat ajatuksiasi, ja nyt olet ilmaissut ne. Mutta tiedät, ettei se pidä paikkaansa.

Kirjoittamisesta tekee niin vaativaa muutakin kuin se, että ajatukset täytyy sitoa tiettyihin sanoihin. Todellinen koe on lukea se, mitä on kirjoittanut. Sinun täytyy teeskennellä olevasi neutraali lukija, joka ei tiedä mitään siitä, mitä päässäsi on, vain sen, mitä kirjoitit.

Saattaa olla ihmisiä, joiden ajatukset ovat niin täydellisesti muotoutuneita, että ne virtaavat suoraan sanoiksi. Mutta en ole koskaan tuntenut ketään, joka pystyisi siihen, ja jos tapaisin jonkun, joka sanoisi pystyvänsä, se vaikuttaisi todisteelta hänen rajoituksistaan eikä kyvystään. Se on itse asiassa elokuvien kliseetä: kaveri, joka väittää, että hänellä on suunnitelma jonkin vaikean asian tekemiseksi, ja joka tarkemmin kysyttäessä naputtaa päätään ja sanoo "Se on kaikki täällä." Jokainen elokuvaa katsova tietää, mitä se tarkoittaa. Parhaimmillaankin suunnitelma on epämääräinen ja puutteellinen. Hyvin todennäköisesti siinä on jokin löytämätön virhe, joka mitätöi sen kokonaan.

Tarkasti määritellyillä aloilla on mahdollista muodostaa täydellisiä ideoita päässään. Ihmiset voivat esimerkiksi pelata shakkia päässään. Ja matemaatikot voivat tehdä jonkin verran matematiikkaa päässään, vaikka he eivät näytä tuntevan olevansa varmoja todistuksesta tietyn pituuden jälkeen ennen kuin kirjoittavat sen ylös. Mutta tämä näyttää olevan mahdollista vain ideoilla, jotka voi ilmaista formaalilla kielellä.

Syy siihen, miksi olen käyttänyt niin kauan tämän melko ilmeisen asian osoittamiseen, on, että se johtaa toiseen asiaan, jonka monet kokevat järkyttävänä. Jos ajatusten kirjoittaminen ylös tekee niistä aina tarkempia ja täydellisempiä, niin kenelläkään, joka ei ole kirjoittanut aiheesta, ei ole täysin muotoutuneita ajatuksia siitä. Ja jollakulla, joka ei koskaan kirjoita, ei ole täysin muotoutuneita ajatuksia mistään vähänkään vaativasta.

Heistä tuntuu, että niin on, varsinkin jos he eivät ole tottuneet arvioimaan omaa ajatteluaan kriittisesti. Ideat voivat tuntua täydellisiltä. Vasta kun yrität pukea ne sanoiksi, huomaat, etteivät ne ole. Jos et siis koskaan altista ideoitasi tuolle kokeelle, sinulla ei ole koskaan täysin muotoutuneita ideoita, etkä myöskään koskaan huomaa sitä.

Ajatusten pukeminen sanoiksi ei todellakaan takaa, että ne ovat oikeita. Kaukana siitä. Mutta vaikka se ei ole riittävä ehto, se on välttämätön."

Dokumentin kirjoittaminen ei ole muodollinen ele, eikä dokumentin pyytäminen joltakulta jostakin aiheesta ole rangaistus tai kontrollin väline. Dokumentin kirjoittaminen on tapa:

* tuoda esiin vaatimuksia ja oletuksia, ja

* edistää näistä vaatimuksista ja oletuksista johtuvan päättelyn selkeyttä.

Ilman tätä vaihetta ohjelmistollamme on vähän toivoa tuottaa haluamiamme tuloksia pitkällä aikavälillä.

Huomaa, että dokumentin ei välttämättä tarvitse olla proosaa - joissakin tapauksissa oikea dokumenttimuoto voi olla ehdotettu API-määrittely, jossa on luettelomerkein rajoitteita, periaatteita tai vaatimuksia. Dokumentin tavoite on konkretisoida ajattelusi ja jakaa se muiden kanssa.

Lopuksi: kaikkien ei tarvitse kirjoittaa dokumentteja täällä. Jotkut haluavat vain toteuttaa, ja siihenkin on paljon tilaa - mutta jos haluat vain toteuttaa, toteutat jonkun toisen dokumentissa kuvattua suunnitelmaa, arkkitehtuuria tai toteutusta. Alamme on liian monimutkainen ja kunnianhimomme liian suuret, jotta rakentaisimme ohjelmistoa miten sattuu.
