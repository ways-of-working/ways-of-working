# Pragmaattinen avoimen lähdekoodin kontribuoija

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Otteita, muokattu keskittymisen vuoksi.

Sisältö:

* Vaihe 0: Puhu lakiosaston kanssa
* Vaihe 1: Hahmota tilanne
* Vaihe 2: Hanki ylläpitäjien tuki
* Vaihe 3: Tee työ
* Vaihe 4: Tee muu työ
* Vaihe 5: Maaliviiva
* Vaihe 6: Päätä asia

Minusta tuntuu toisinaan, että palkkatyössä olevat ohjelmoijat karttavat avoimen lähdekoodin korjaamista tai laajentamista jonkin seuraavien syiden yhdistelmän vuoksi:

* He eivät pidä sitä osana työtään.

* Heidän työnantajansa ei pidä sitä osana heidän työtään ja/tai työnantajalla ei ole tarvittavaa juridista infrastruktuuria ja tahtoa.

* He ovat turhautuneet aiemmin hylättyihin tai huomiotta jätettyihin muutospyyntöihin.

* He ovat huolissaan koko prosessin vaatimasta ajasta.

Nämä ovat ymmärrettäviä esteitä, jotka haluaisin purkaa. Laajemmin sanottuna tällä oppaalla on kaksi tavoitetta.

Ensiksi toivon kannustavani vaalimaan sitä jaettua tietoa, jota avoin lähdekoodi edustaa. Erityisesti jos työskentelet suuremman mittakaavan ympäristöissä tai olet lupaavien uusien teknologioiden varhainen käyttäjä, sinulla on erinomainen tilaisuus havaita ongelmia ja parannuskohteita, joista on hyötyä kaikille.

Toiseksi tarjoan pelikirjan siihen, miten tällaista työtä tehdään menestyksekkäästi, sekä asetan odotuksia siitä, mitä voit odottaa ja mitä sinulta odotetaan. Olen tehnyt kontribuutioita moniin projekteihin vuosien varrella yleensä seuraavalla kaavalla: löydän koodia, joka ratkaisee 95 % ongelmastani, ja annan jäljelle jäävän 5 %:n erotuksen takaisin yhteisölle. Olen myös työskennellyt laajemmin yhdessä avoimen lähdekoodin yhteisössä, OpenStackissa, jossa julkiset kontribuutiot ja hajautettu koordinointi ovat vakiintunut käytäntö.


## Vaihe 0: Puhu lakiosaston kanssa

**Ennen kuin teet mitään muuta, hanki lakiosastoltasi hyväksyntä.** Vaikka kontribuoisit projektiin, jolla ei ole kontribuuttorilisenssisopimusta (Contributor License Agreement, CLA), sinulla on velvollisuus varmistaa, ettet lisää riskiä yrityksellesi tai itsellesi. Ihanteellisesti keskustelun tuloksena saat hyväksynnän allekirjoittaa tarkastetut CLA-sopimukset; yrityksen CLA (CCLA), jos projekti tukee sellaista, mahdollistaa lisenssien itsepalvelun tiimisi uusille jäsenille ja on paljon tulevaisuudenkestävämpi kuin yksittäiseen työntekijään sidotut henkilökohtaiset CLA:t.

Tämä voi olla jonkinlaista ylämäkitaistelua, mutta kokemukseni mukaan se on enimmäkseen ajan kysymys. Saatat tarvita kärsivällisyyttä, kun käyt kaikki sidosryhmät läpi liiketoimintaperusteluissa takaisin avoimeen lähdekoodiin kontribuoimiselle ja mahdollisissa riskeissä. Nojaan yleensä seuraavaan argumenttiin:

* Käytämme tällä hetkellä avoimen lähdekoodin järjestelmää X, ja se tuottaa liiketoiminta-arvoa ominaisuuksillaan ja kustannustehokkuudellaan, eli se on yleensä ilmainen — "kuin olut".

* Silti se ei pysty käsittelemään tiettyä uutta liiketoimintatapausta ilman muutoksia.

* Muutostyö on pieni verrattuna rajoitteen kiertämiseen.

* Meidän ei tarvitse eikä tulla paljastamaan omaa koodiamme.

* Koodin yksityinen mukauttaminen (haarukointi eli forkkaus) aiheuttaa pitkäaikaisen ylläpitotaakan ja lisää riskiä. On todennäköistä, että X:ää muutetaan tulevaisuudessa tavalla, joka vaatii mukautustemme merkittävää uudelleentyöstöä ja estää siten tietoturvapäivitysten tekemisen.

* Koodin julkinen mukauttaminen vähentää tätä riskiä ja (erityisesti jos X on alalla tunnettu) voi jopa houkutella uusia osaajia lisäämällä yrityksen näkyvyyttä.

* X:ään kontribuoiminen on siten yrityksen edun mukaista.

**En ole koskaan nähnyt tämän argumentin epäonnistuvan, kun motivaatiota on riittävästi.** Mutta olen varma, että poikkeuksia on. Yksi muistettava asia on, että et perustele työn tekemistä itsessään etkä arvioi ajankäyttöä tai sijoitetun pääoman tuottoa; perustelet mahdollisuutta. Sinun pitäisi kuitenkin olla valmis antamaan konkreettisia esimerkkejä kontribuutioista, joita saatat tehdä.

## Vaihe 1: Hahmota tilanne

**Näen usein kehittäjien ohittavan tämän vaiheen ja siirtyvän suoraan korjauksen lähettämiseen.** Se voi johtaa turhautumiseen sekä sinulle että ylläpitäjille. Määritellyn kontribuutioprosessin nopea tarkistaminen ja asettuminen ylläpitäjien asemaan ehkäisee usein nämä ongelmat.

**Mikä on kontribuutioprosessi?** Pitääkö sinun allekirjoittaa ensin CLA? Ovatko pull requestit tervetulleita repositorioon? Löytyykö esimerkkejä ulkopuolisten kontribuutioista? Miten ylläpitäjät vastasivat kontribuutiopyyntöön? Voitko oppia tästä jotakin?

**Kuinka aktiivisia ylläpitäjät ovat?** Katselmoivatko he muutoksia päivittäin vai vaikuttaako se satunnaisemmalta? Huomaatko kuvioita siinä, miten ja milloin he vastaavat kyselyihin? Onko käytössä jaettu ylläpitomalli vai yksittäinen omistaja? Jos jaettu, kuka vaikuttaa aktiivisimmalta viime aikoina?

**Kuinka kauan tämä realistisesti kestää?** Kuinka pitkä on viive pull requestin avaamisesta sen yhdistämiseen? Kuinka suuri osa siitä on odottamista muutoksen tekijää ja kuinka suuri ylläpitäjien palautetta? Montako muutosta joudut mielestäsi tekemään, ja pitääkö ne tehdä peräkkäin? Näistä saa yleensä suuntaa antavan arvion, mutta minulla on myös nyrkkisääntö: odota kahdesta viikosta kuukauteen bugikorjauksen etenemiseen ja kolmesta kuukaudesta vuoteen suuren ominaisuuden kehitykseen. Suuri osa siitä riippuu siitä, kuinka paljon huomiotasi annat prosessin hoitamiseen.

## Vaihe 2: Hanki ylläpitäjien tuki

**Pienissä muutoksissa tämän vaiheen voi yleensä ohittaa.** Mutta jos harkitset merkittäviä muutoksia koodikantaan, tähän käytetty aika tekee koko prosessista paljon sujuvamman. Tavoitteesi on löytää vähintään yksi ylläpitäjä, joka auttaa viemään muutostasi eteenpäin.

**Tapaa ylläpitäjät siellä, missä he ovat.** Onko heillä Slack-kanava, jota he käyttävät muutosten koordinointiin ja tiedon jakamiseen? Kahden viikon välein kokoontuva erityisintressiryhmä (SIG)? Postituslista? Selvitä, mikä on heidän ensisijainen viestintätapansa, ja esittele sitten itsesi. Kerro hieman taustastasi, miksi olet kiinnostunut kontribuoimaan projektiin ja mitä ongelmaa yrität ratkaista.

**Noudata muodollista ehdotusprosessia.** Jos projektissa on käytössä ehdotusjärjestelmä (esim. Kubernetes Enhancement Proposal [KEP]), opettele, miten ehdotus jätetään. Voit joko puhua ylläpitäjien kanssa ennen ehdotuksen tekemistä tai ilmoittaa heille sen jälkeen, kun olet jättänyt ehdotuksen. Pidän silti "lämmintä luovutusta" tärkeänä: ota oikeasti henkilökohtaisesti yhteyttä ylläpitäjiin ja kerro, että olet avoin keskustelulle ja otat vakavasti merkittävän kontribuution tekemisen.

**Sovi laajuudesta ja pidä kirjaa.** Jos keskusteluissasi ylläpitäjien kanssa päädytte yhteisymmärrykseen siitä, mikä kontribuutiosi laajuus on ja, tärkeää, mitä voidaan pitää laajuuden ulkopuolisena, varmista, että kirjaat sen ylös jonnekin julkisesti. Se voi auttaa antamaan kontekstia muille ylläpitäjille, jotka saattavat katselmoida työtä myöhemmin. Yleensä tämän tiedon pitäisi olla myös ehdotusdokumentissa, jos sellainen prosessi on olemassa, mutta muut tallenteet ovat silti hyödyllisiä.

## Vaihe 3: Tee työ

**Älä pelkää forkata.** Jotkut säpsähtävät sanaa "fork". Itse teen avoimen lähdekoodin kontribuutioita aina forkkaamalla projektin, tekemällä muutokset siellä ja käyttämällä forkkia sisäisesti jonkin aikaa. Teet kompromissin toimitusnopeuden (muutoksesi hyödyntäminen heti) ja ylläpitotaakan (forkin kuljettaminen päivitysten läpi) välillä; työpaikoillani edellinen painaa yleensä enemmän kuin jälkimmäinen, riippuen siitä, kuinka usein odotat tuovasi mukaan upstream-muutoksia. Sisäinen forkkaaminen antaa myös mahdollisuuden testata muutoksesi todellisessa ympäristössä ennen kuin lähetät ne upstreamiin. Löydän usein bugeja tällä tavalla tai voin korjata virheellisiä oletuksia siitä, miten jokin toimii käytännössä.

**Työskentele taaksepäin haluamastasi konkreettisesta lopputuloksesta.** Pyri löytämään yleinen mekanismi, joka auttaa saavuttamaan tuon lopputuloksen (ja ehkä muitakin). Esimerkiksi tässä vanhassa webpack-muutoksessa halusin tavan lisätä Git-commitin SHA-tunnisteen webpackin rakentamien tiedostojen nimiin. Sen sijaan että olisin koodannut tämän tapauksen suoraan, ehdotin tapaa, jolla lisäosat voivat tarjota tuen uusille tiedostonimimallien paikkamerkeille. Tämä mahdollisti tarpeideni hoitamisen erillisessä lisäosassa, ja se näyttää olleen hyödyksi muille vuosien varrella.

**Lisää testit.** Jos olet löytänyt bugin koodista, se tarkoittaa todennäköisesti, ettei kyseiselle toiminnalle ollut riittävän hyvää testiä. Lisää testi, joka epäonnistuu ilman muutostasi ja onnistuu muutoksesi kanssa. Jos lisäät uutta toiminnallisuutta, varmista hyvä kattavuus. Ylläpitäjät ovat viime kädessä vastuussa koodisi bugeista, ja tehtäväsi on vähentää tuota taakkaa niin paljon kuin mahdollista. Joskus tarvitsemiesi testien ilmaisemiseen ei ole sopivaa testi-infrastruktuuria. Tällöin kysy ylläpitäjiltä mielipidettä siitä, miten edetä; usein he hyväksyvät pienemmän testikattavuuden, koska he työstävät yleistä ratkaisua kyseisen koodin osan testaamiseen.

**Pidä jokainen muutos yhtenä atomisena muutoksena.** "Muutoksen" määritelmä on tässä tulkinnanvarainen. Jos työskentelet laajasti avoimen lähdekoodin projektissa ja toteutat suurta ominaisuutta, joka koskettaa monia koodin osia, sinun kannattaa todennäköisesti jakaa toteutuksen jokainen osa omaksi muutokseksi, joka kohdistuu koodikannan osajoukkoon. Tämä toimii parhaiten, jos työsi laajempi konteksti on tiedossa ja virallisesti seurattu; kaikissa projekteissa ei ole tällaista infrastruktuuria. Pidän muutokseni rajattuina vähentääkseni katselmoijan kontekstikuormaa. Esimerkiksi suuremman ominaisuuden parissa työskennellessäni tunnistin ensin yhden (melko suuren) refaktoroinnin, joka helpottaisi ominaisuuden toteutusta. Lähetin yhden muutoksen tuosta refaktoroinnista ja sitten yhden muutoksen minimaalisesta ominaisuuden toteutuksesta.

**Jos atominen muutoksesi on silti suuri, jaa se iteratiivisiin committeihin.** Jälkimmäisessä esimerkkimuutoksessa jaoin sen useisiin committeihin, jotta sitä olisi helpompi katselmoida ja ajatusprosessi näkyisi. Olisin voinut jakaa nuo commitit erillisiin pull requesteihin, mutta minusta tuntui vähentävän (katselmoijien) kognitiivista kuormaa, kun kaikki oli yhdessä pull requestissa, johon voi viitata ja jota voi iteroida. Voit aina jakaa sen myöhemmin erillisiksi pyynnöiksi, jos commitit on jäsennelty tällä tavalla.

**Pidä refaktorointi minimissä.** Saatat kiusaantua "siivoamaan" koodin muita osia, jotka eivät liity suoraan omaan koodiisi. Se voi olla vaikeaa, mutta yritä olla antamatta periksi näille impulsseille. Kaikki tarpeeton refaktorointi, erityisesti koodin luettavuuteen tai tyyliin liittyvä, lisää katselmoijan tekemää työtä ja häiritsee viestiä siitä, mitä muutoksellasi oikeasti yrität saavuttaa. Rajoita refaktorointi vain siihen, mikä on välttämätöntä muutoksesi mahdollistamiseksi. Myöhemmin voit palata ja tehdä refaktoroinnin, jos haluat. Muutospyynnöt ovat myös hyvä tilaisuus kysyä ylläpitäjiltä, miten he suhtautuisivat tällaiseen refaktorointiin tulevaisuudessa, jolloin saat varhaista tukea.

**Säilytä taaksepäin yhteensopivuus.** Avoimen lähdekoodin projekteja käytetään laajasti, etkä voi tietää kaikkia tapoja, joilla sitä tänään käytetään. Olet todennäköisesti jossain vaiheessa palanut siihen, että kirjasto on muuttanut oletuskäyttäytymistä tai API-pintaansa ilman pääversionumeron korotusta. Pääversiot ovat avoimen lähdekoodin koodikannalle suuria askelia, ja jos sidot muutoksesi yhteensopimattomia muutoksia sisältävään julkaisuun, muutoksesi saatavuuden viive kasvaa huomattavasti. Siksi pyri varmistamaan, ettei mikään tekemäsi riko olemassa olevaa toimintaa.

## Vaihe 4: Tee muu työ

**Kirjoita hyvä dokumentaatio.** Sinun pitäisi kirjoittaa dokumentaatio kaikille projektiin lisäämillesi uusille ominaisuuksille. Joskus täytyy lisätä kokonaan uusi dokumentaation osio! En usko, että minun tarvitsee perustella dokumentaation hyötyjä tai sitä, kuinka turhauttavaa on, kun dokumentaatio puuttuu pahasti. Jos tämä tehtävä on sinulle erityisen vaikea, arvelen, että LLM:t ovat nykyään melko hyviä dokumentaation kirjoittamisessa ja voivat olla hyvä työkalu ominaisuuden toiminnan tiivistämiseen helpommin omaksuttavaan muotoon. En ole itse vielä kokeillut tätä ja kirjoitan edelleen kaiken dokumentaation käsin.

**Esimerkit ovat myös dokumentaatiota.** Avoimen lähdekoodin tekninen dokumentaatio on yleensä "tekninen viite" -tyyppistä. Se on kuitenkin vain yksi dokumentaation laji. Esimerkit tuovat lisää "miten tehdään" -makua, ja joskus näyttäminen on todella parempi kuin kertominen. Jos lisäät koodiin uuden ominaisuuden, sinun pitäisi tarjota esimerkkejä sen käytöstä.

## Vaihe 5: Maaliviiva

**Ota ennakoivasti yhteyttä ylläpitäjiin.** Käytä vaiheessa 2 luomiasi kanavia ja yhteyksiä, jos kyseessä on suurempi muutos. Ylläpitäjät saattavat haluta käsitellä muutostasi muodollisesti osana omia prosessejaan, ja ennakkoilmoitus siitä, että muutoksesi on valmis katselmoitavaksi, voi auttaa heitä päättämään sen priorisoinnista. Pienemmissä muutoksissa en yleensä tee tätä, koska mielestäni on hieman ärsyttävää pingata ylläpitäjiä asiasta, josta heille on jo käytännössä ilmoitettu itse muutospyynnön kautta.

**Tarkista kohteliaasti säännöllisesti nostaaksesi näkyvyyttä.** Jos en saa muutospyyntööni katseita, odotan yleensä viikon tai kaksi ja pingaan sitten ystävällisesti joitakin ylläpitäjiä ja pyydän heitä vilkaisemaan muutosta tai kertomaan, pitäisikö minun tehdä jotakin muuta. Jos se ei toimi ensimmäisellä kerralla, teen sen uudelleen noin viikon kuluttua. Jos kuukausi tai sen verran kuluu, alan olla luovempi ja katson, voinko tavoittaa heidät jossakin muussa sopivassa julkisessa sosiaalisessa kanavassa. Ole aina kohtelias äläkä missään nimessä painosta; vaikka luulet auttavasi projektia, vaadit myös ylläpitäjien aikaa ja huomiota.

**Heti kun saat ylläpitäjien huomion, ryhdy toimeen.** Erityisesti suuremmissa pyynnöissä, jos saat koodistasi ensimmäisen katselmoinnin, yritä vastata palautteeseen noin vuorokauden kuluessa. Tämä pitää muutoskeskustelun tuoreena kaikille. Ylläpitäjä on juuri käyttänyt aikaa rakentaakseen kontekstia työstäsi katselmoimalla koodiasi, ja kokemukseni mukaan he arvostavat nopeaa kommenttien huomioimista. Tätä voi olla vaikea tasapainottaa omien työsitoumusten kanssa. Pyrin asettamaan odotukset niin, että kun muutos on loppuvaiheessa, minulla pitäisi olla työaikaa varattuna puskuriksi.

## Vaihe 6: Päätä asia

**Jos pääsit tänne asti, muutoksesi hyväksyttiin!** On aina hieno tunne (helpotus?), kun näet yhdistämisen onnistuvan. Näin ei aina käy — minulla on joitakin pull requesteja, jotka ovat olleet jumissa vuosia ja keränneet vähitellen surullisia "+1"-kommentteja. Pragmaattiselle kontribuoijalle tämä ei ole kovin iso asia, koska se yleensä kertoo, että koodi kehittyy hitaasti, jolloin oman forkin ylläpitäminen ei vaadi paljon työtä.

**Kiitä ylläpitäjiä, jotka katselmoivat koodisi.** Ylläpitäjyys on usein kiittämätön tehtävä, joten vilpitön kiitos vie pitkälle. Opin usein paljon avoimen lähdekoodin ylläpitäjien koodikatselmoinneista ja pidän sitä lahjana. Voit jättää kiitoksen muutoskeskusteluun tai ottaa suoraan yhteyttä, kumpi tuntuu sopivammalta aiemman viestinnän perusteella.

**Pienennä bussikertoimesi.** Aloititko pidemmän sarjan toisiinsa liittyviä ominaisuuksia? Jos aloitit, varmista, että dokumentoit selkeästi jonnekin, mitkä ovat työn seuraavat vaiheet. Monenlaista voi tapahtua. Voit sitoutua muuhun työhön, joka vie kaiken huomiosi, sinut voidaan irtisanoa, tai yrityksesi voi lopettaa muokkaamasi ohjelmiston käytön kokonaan. Silti joku voi haluta myöhemmin viimeistellä aloittamasi. Sen pitäisi olla mahdollista ilman sinun osallistumistasi.

**Tuo muutoksesi takaisin sisäisesti.** Jos olet työskennellyt koodin yksityisellä forkilla, pyri tuomaan muutoksesi takaisin omaan forkkiisi. Ehkä olet jopa mahdollistanut forkin käytöstä luopumisen kokonaan!
