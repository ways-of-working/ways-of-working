# Ohjelmistotuotanto Googlessa

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Luettelemme ja kuvaamme Googlen keskeiset ohjelmistotuotannon käytännöt.

Lähdekoodivarasto:

* Suurin osa Googlen koodista on yhdessä yhtenäisessä lähdekoodivarastossa, joka on kaikkien insinöörien käytettävissä.

* Lähes kaikki kehitys tapahtuu varaston "päässä" (head), ei haaroissa.

* Automaattiset järjestelmät ajavat testejä usein.

* Koodipuilla on omistajat, ja kaikki puun koodiin tehtävät muutokset on hyväksytettävä omistajalla.

Koontijärjestelmä:

* Yksittäisten koontivaiheiden on oltava "hermeettisiä": ne riippuvat vain ilmoitetuista syötteistään.

* Yksittäiset koontivaiheet ovat deterministisiä, joten tulokset voidaan tallentaa välimuistiin "pilvessä" ja uudelleenkoonnit ovat nopeita.

* Jokaiselle alipuulle voi määrittää ennen lähetystä ajettavia tarkistuksia.

Koodikatselmointi:

* Google on rakentanut erinomaiset verkkopohjaiset koodikatselmointityökalut.

* Kaikki pääasiallisen lähdekoodivaraston muutokset TÄYTYY katselmoida vähintään yhdellä toisella insinöörillä.

* Kunkin projektin koodikatselmointikeskustelut kopioituvat automaattisesti projektin postituslistalle.

* Varastossa on "kokeellinen" osio, jossa tavallisia koodikatselmoinnin vaatimuksia ei valvota.

* Insinöörejä kannustetaan pitämään jokainen yksittäinen muutos pienenä.

* Suuremmat haasteet jaetaan mieluiten pienempiin muutoksiin, jotka voi helposti katselmoida yhdellä kertaa.

Testaus:

* Yksikkötestausta suositellaan voimakkaasti ja sitä harjoitetaan laajasti.

* Integraatiotestausta ja regressiotestausta harjoitetaan myös laajasti.

* Ennen lähetystä ajettavat tarkistukset voidaan pakottaa automaattisesti osaksi koodikatselmointi- ja tallennusprosessia.

* Kuormitustestaus ennen käyttöönottoa on Googlessa myös vakiokäytäntö.

* Googlella on automaattiset työkalut testikattavuuden mittaamiseen.

Virheiden seuranta:

* Seuraamme virheitä, ominaisuuspyyntöjä, asiakasongelmia ja prosesseja (kuten julkaisuja tai siivoustöitä).
