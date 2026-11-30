# Esimerkki tiimin työskentelysopimuksista - giffconstable

[Getting Tactical: Product Team Working Agreements](https://giffconstable.com/2016/03/getting-tactical-product-team-working-agreements/)

"Puhumme paljon siitä, miten liiketoiminnan oletukset voivat tuhota sinut. Mutta tiimin oletukset voivat tehdä saman. Yksi parhaista tavoista säilyttää läpinäkyvä, vähän politikointia sisältävä kulttuuri on pitää kaikki mahdollisimman näkyvänä ja selkeänä. Tämä koskee strategiaa, visiota ja arvoja, mutta myös työmenetelmiä."

[Esimerkki tiimin työskentelysopimuksesta](https://docs.google.com/spreadsheets/d/1EYkSwnKVh_Y9207c_2FYSILXA6U-vUVq73hHmIe-yT0/edit?usp=sharing)

Prosessin yleiskuva:

* Ketterän prosessin tyyli: Scrum/XP
* Iteraation pituus: 1 viikko
* 20 % aika: Kyllä

Seremoniat:

* Aamupalaveri: päivittäin klo 10 ET videoyhteydellä
* Pre-IPM-kokous: maanantaisin klo 10 ET tuotepäällikön, kehityksen ja suunnittelun vetäjien kanssa
* Iteraation suunnittelukokous: maanantaisin klo 10 ET videoyhteydellä
* Demo ja OKR-katsaus: perjantaisin klo 16 ET videoyhteydellä
* Retrospektiivit: joka toinen torstai klo 16 ET, 60 minuuttia, muistiinpanot tallennetaan Google Driveen
* Tiekartan suunnittelu: kerran kuussa

Viestintä ja työkalut

* Projektikeskustelu: Slack
* Dokumenttien jako / artefaktien tallennus: Google Drive
* Tarinoiden hallinta: Pivotal Tracker
* Suunnittelututkimus: Trello
* Tiekartan suunnittelu: Fyysinen taulu korteilla (valokuvaa ja lähetä sähköpostilla / tallenna Driveen)

Tyypilliset työajat:

* Tiimin päällekkäinen aika: klo 11-17 Itä-Yhdysvaltojen aikaa
* Tiimin työpäivä: klo 9-18 paikallista aikaa

Käyttäjätutkimus:

* Asiakashaastattelut: vähintään 2 henkilöä, kahden viikon välein; enemmän suuremmissa hankkeissa
* Käytettävyystestaus: ennen jokaista suurta muutosta
* Ennen rakentamista tehtävät kokeilut: kaikille suurille uusille ominaisuuskokonaisuuksille

Käyttäjätarinat:

* Valmis arvioitavaksi, kun käyttäjätarinassa on määritelty:
  * Haluttu liiketoimintatulos
  * Hyväksymiskriteerit
  * Tarvittaessa rajauksen ulkopuolelle jäävät osat sekaannuksen välttämiseksi
  * Jos olennaista: käyttöliittymäaineistot valmiina
* Pääasiallinen käyttäjätarinoiden kirjoittaja: tuotepäällikkö
* Pääasiallinen rutiinitehtävien kirjoittaja: kuka tahansa tiimin jäsen
* Pääasiallinen virheiden kirjoittaja: kuka tahansa tiimin jäsen
* Priorisoinnin tekee: tuotepäällikkö, avoin keskustelulle Pre-IPM:ssä ja IPM:ssä

Kehitys:

* Pariohjelmointi: Joustava
* Testausodotukset:
  * Testilähtöinen kehitys
  * Yksikkötestit
  * Integraatiotestit
  * Jatkuva integrointi
* Refaktorointi: Jatkuvaa (Red-Green-Refactor-malli)
* Git-haarautumismalli: Github flow
* Yhdistämiskäytäntö: Riippumaton katselmoija yhdistää pull requestin perusteella
* Valmis pull requestiin, kun hyväksymiskriteerit täyttyvät:
  * Testit kirjoitettu ja läpäisevät
  * Pääkehityshaara yhdistetty mukaan
  * Kaikki testit läpäisevät

Keskeneräisen työn rajat:

* Backlogin koko: nykyinen iteraatio ja seuraava iteraatio
* Icebox-listan koko: 20 tarinaa
* Kehityksessä: 1 tarina per pari
* Odottaa hyväksyntää: 4 tarinaa

Käyttöönotto:

* Julkaisutahti: Milloin tahansa, tuoteomistajan hyväksynnän jälkeen
* Hyväksyntä: Otettu käyttöön staging-ympäristössä, tuotepäällikkö on testannut ja hyväksynyt
* Käyttöönoton tekee: kehitystiimi tai tuotepäällikkö
* Tuotantotuki: ei ole

Lisäsopimukset:

* Oleta hyvät aikeet, mutta ole aina valppaana prosessin parantamismahdollisuuksille
* Ole läsnä toisillesi myös etätyössä
