# Óskrifuð lög verkfræðinnar hjá Stedi

Þetta skjal tekur saman hornsteina verkfræðimenningar Stedi. Vegna þess að við
fylgjum þessum ramma getur vöruþróun stundum stöðvast með látum. Vinnan sjálf
getur verið leiðinleg og pirrandi. Framfarir geta tekið margfalt lengri tíma en
með öðrum aðferðum.

Þessi áhrif eru skammvinn, léttvæg og að lokum óskipt máli. Rammin samræmist
langtímametnaði okkar; ekkert er mikilvægara en að halda háum gæðakröfum á
þessum sviðum.

Þetta er munurinn á grundvallarreglum og óskum: grundvallarreglur eru það sem þú
gerir óháð kostnaði – allt annað eru bara óskir.

### Lykilforsendur

* Lágmarkaðu langtíma rekstrarbasl.

* Útrýmdu sóun.

### Vinnubrögð

Eftirfarandi vinnubrögð eru lágmarkskrafa til allra teyma:

* Öryggi er verk númer núll.

  * Ekkert er mikilvægara en að tryggja öryggi kerfa okkar.

* Settu bakvaktir í forgang.

  * Komdu upp ítarlegum og raunhæfum viðvörunum og vöktun.

  * Gert er ráð fyrir að grunnlína viðvarana og vekjara sé núll.

  * Forgangsraðaðu vinnu við að draga úr orsökum útkalla ofar öllu öðru nema
    öryggi.

* Skilgreindu alla innviði sem kóða.

  * Skilgreindu alla framleiðsluinnviði sem kóða, allt frá smíðar- og
    útgáfuferlum til rekstrarmælaborða.

  * Sjálfvirknivæddu uppfærslur á ytri hlutum (dependencies) og útgáfur í
    framleiðslu.

  * Haltu öllum ytri hlutum uppfærðum í öllum geymslum sem ekki eru í safni.

  * Uppfæra má ytri hluti hvern fyrir sig eða í lotum, í rauntíma eða með
    einhverri töf (vegna öryggis eða þæginda), en ferlið verður að vera
    sjálfvirkt.

* Rannsakaðu mælikvarða þjónustu, smíðatíma og innviðakostnað.

  * Farðu yfir mælikvarða þjónustu, smíðatíma og innviðakostnað (bæði á hverja
    beiðni og heildarútgjöld).

  * Markmiðið er ekki að lágmarka þessa mælikvarða með ótakmarkaðri fjárfestingu
    sem skilar sífellt minni ávinningi, heldur að draga fram galla í stillingum
    eða útfærslu sem valda óþarfa sóun.

* Dragðu sársaukann fram í tímann.

  * Þegar framtíð þjónustu er tryggð (það er, þegar hún nær eða mun brátt ná
    GA), dragðu þá fram tæknileg vandamál sem verða erfiðari með tímanum (t.d.
    breytingar sem eru ekki afturábak samhæfðar; stórir vankantar í
    högun).

### Vinnubrögð um vinnubrögð

„Besta viðleitni“ dugar ekki – ef „besta viðleitni“ væri nóg, væri allt þegar
komið á sinn stað!

Komdu í staðinn upp kerfum fyrir stöðugar umbætur – almennt: fyrirbyggjandi
varnir og/eða greinandi varnir hvar sem hægt er, ásamt rótargreiningarferli
fyrir allar undantekningar.

## Val á íhlutum

Í baráttunni við óreiðu notum við eftirfarandi forgangsröðunarramma fyrir gerðir
íhluta:

* Stýrðar, „þjónustulausar“ (serverless) grunneiningar.

  * Notaðu stýrðar, þjónustulausar (skilgreint sem „verðlagning eftir notkun
    með litlum sem engum þörfum fyrir afkastagetuáætlanir“) grunneiningar hvar
    sem mögulegt er, jafnvel á kostnað virkni.

  * Innan þessara stýrðu þjónustuvalkosta skaltu nota grunneininguna á hæsta
    stigi sem hentar viðkomandi notkunartilviki.

* Opin hugbúnaðarsöfn og opnir staðlar.

  * Þar sem ekki finnst hentug stýrð þjónusta skaltu nota opin hugbúnaðarsöfn og
    taka upp opna staðla hvar sem mögulegt er.

* Okkar eigin kóði og snið.

  * Þegar allir aðrir kostir eru tæmdir smíðum við það sjálf.

### Valrammi fyrir uppruna íhluta

* Fínstilltu fyrir samstæða heild íhluta frekar en að velja það besta í hverjum
  flokki, jafnvel þegar meira aðlaðandi eða vinsælli valkostir eru fyrir hendi.

* Þegar þú velur safn íhluta skaltu fjárfesta í vistkerfum sem vaxa stöðugt og
  eru byggð af hraðvirkum fyrirtækjum sem eru heimspekilega samstíga Stedi.
  Núverandi vistkerfi eru AWS (innviðir) og GitHub (frumkóðastýring, smíði og
  útgáfur).

* Kynntu ný vistkerfi á skýrum mörkum (t.d. GitHub fyrir frumkóðastýringu,
  smíði og útgáfu kóða; AWS fyrir keyrslu kóðans), frekar en í miðju kerfi. Við
  myndum til dæmis ekki nota gagnagrunn hýstan hjá PlanetScale í bakenda sem
  er annars alfarið á AWS.

## Endurskipulagning

Við finnum oft hentugri leiðir til að smíða eitthvað (það er, hentugri samkvæmt
rammanum hér að ofan) eftir að við erum byrjuð eða eftir að við erum búin. Við
gætum til dæmis byrjað á að skrifa okkar eigin kóða en áttað okkur síðar á að
það sem við skrifuðum líkist opnu hugbúnaðarsafni.

Þegar endurskipulagningin:

* verður auðveldari með tímanum, bíðum við þar til hún verður auðveldari.

* verður erfiðari með tímanum, gerum við hana án tafar.

Almennt er viðmiðið við endurskipulagningu að spyrja: ef við værum að byrja upp
á nýtt í dag með alla þá þekkingu sem við höfum nú, myndum við smíða þetta á
þennan nýja hátt sem við erum að íhuga? Ef svo er, verður það auðveldara eða
erfiðara með tímanum? Ef þú myndir smíða þetta á nýja háttinn og það verður
erfiðara með tímanum, gerðu það núna.

Því er þó við að bæta að umfangsmiklir láréttir flutningar (að lyfta og færa
þannig að upplifun viðskiptavina sé virknilega sú sama) eru gríðarlega
kostnaðarsamir. Við reynum að forðast þá þegar hægt er.


## Samskipti


### Rætt um málamiðlanir

Eins og allar aðferðir við hugbúnaðargerð fylgja nálgun Stedi margar
málamiðlanir – þar á meðal, en alls ekki eingöngu:

* Stýrðar þjónustur, opin hugbúnaðarsöfn og opnir staðlar hafa oft bratta
  námsferla og lélega skjölun; þau eru oft ósveigjanleg og skortir virkni.

* Stýrðar þjónustur eru erfiðari í prófun, hægari í endurtekningum og erfiðari
  í greiningu; þær eru dýrar og hafa ófyrirsjáanlegar þróunaráætlanir.

* Að viðhalda innviðum sem kóða er leiðinlegt og sársaukafullt.

* Sjálfvirkar uppfærslur ytri hluta trufla og eru villuhættar.

Þessar sömu málamiðlanir koma upp aftur og aftur; að telja þær upp á hverjum
vegamótum er truflandi og letjandi. Einbeittu umræðunni þess í stað að
mótvægisaðgerðum. Til dæmis:

* „Þar sem erfitt verður að einingaprófa þessa stýrðu þjónustu skulum við gera
  áætlun um hvernig við getum sent frá okkur með öryggi.“

* „Þar sem endurgjafarlykkja skýjaútgáfu er hægari en staðbundin þróun ættum við
  að fjárfesta í verkfærum til að flýta henni.“

* „Skjölunin í þessu AWS-safni er fátækleg og úrelt, svo tryggjum að við leggjum
  fram umbætur snemma og oft áður en við glötum samhenginu.“

* „Þessi AWS-þjónusta styður ekki eiginleika sem við munum þurfa síðar, svo
  bókum fund með vörustjóra AWS til að sjá hvort hann sé á þróunaráætlun þeirra
  áður en við smíðum hann sjálf.“

### Rætt um hindranir

Tæknin þróast hratt. Allir eiginleikar og virkni sem við notum í dag voru ekki
til á einhverjum tímapunkti; eiginleikar og virkni sem eru ekki til í dag gætu
verið til á morgun. Mikilvægast er að eiginleikar og virkni sem þú heldur að séu
ekki til í dag gætu þegar verið til.

Þegar þú rekst á hindrun eða sýnilega blindgötu – til dæmis þegar virðist sem
tiltekin stýrð þjónusta eða safn geti ekki gert eitthvað – gerðu greinarmun á
því þegar þú hefur endanlega staðfest að eitthvað er ekki stutt, og því þegar
þú hefur tæmt hugmyndir þínar en ekki sannað endanlega að það sé ómögulegt.

Með öðrum orðum: „Skortur á sönnunargögnum“ er ekki „sönnun þess að það sé ekki
til“. Rangar niðurstöður um ómöguleika eru gríðarlega kostnaðarsamar fyrir okkur,
sérstaklega vegna þess að röng niðurstaða í einu horni Stedi dreifist um allt
Stedi.

Eitthvað er endanlegt þegar þú getur gefið tengil á heimildarskjölun sem
staðfestir að það sé ekki mögulegt.

* Ásættanlegt: „Lambda getur ekki keyrt lengur en í 15 mínútur – sjá skjölun:
  Function timeout – 900 seconds (15 minutes).“

* Óásættanlegt: „X-ray styður ekki rakningar milli reikninga [engin tilvitnun].“

Þegar þú hefur prófað ýmislegt en ekki tekist að fá það til að virka er það ekki
endanlegt.

* Ásættanlegt: „Mér hefur ekki tekist að læsa þessa AWS-auðlind með hlutverki
  sem takmarkast við leigjanda. Hér er það sem ég hef prófað…“

* Óásættanlegt: „Aðgangsstýring IAM bundin við leigjanda virkar ekki fyrir
  þetta.“

Ef þú hefur prófað ýmislegt og ekki tekist að fá eitthvað til að virka skaltu
birta einhvers staðar: „Mér hefur ekki tekist að fá þetta til að virka og ég er
að verða uppiskroppa með hugmyndir/tíma. Hér er það sem ég hef prófað…“ Fljótlegasta
leiðin til að glata trúverðugleika hér er að lýsa því ranglega og af
sannfæringu yfir að eitthvað sé ómögulegt án þess að hafa unnið vinnuna til að
styðja það.

Á hinn bóginn, ef þú sérð eitthvað lýst ómögulegt án stuðningsskjölunar skaltu
biðja um skjölunina. Ef þú sérð þetta gerast og biður ekki um vinnuna að baki
hefur þú lækkað kröfur okkar um tæknilega nákvæmni.

### Skrifleg samskipti

Viðmið okkar „Skrifaðu mikilvæga hluti niður“ þýðir ekki „skráðu aðgerðir sem
þegar hafa verið framkvæmdar“.

Mikilvægasta hlutverk ritunar er að vera verkfæri til að hugsa. Af því leiðir að
ritun ætti næstum alltaf að fara á undan aðgerðum, sérstaklega í
hugbúnaðargerð.

Paul Graham útskýrði þetta vel í ritgerð sem ég hef tekið kafla úr hér að
neðan:

„Að skrifa um eitthvað, jafnvel eitthvað sem þú þekkir vel, sýnir þér yfirleitt
að þú þekktir það ekki eins vel og þú hélst. Að koma hugmyndum í orð er strangt
próf.

Þegar þú birtir eitthvað er hefðin sú að það sem þú skrifaðir hafi verið það
sem þú hugsaðir áður en þú skrifaðir það. Þetta voru þínar hugmyndir og nú
hefur þú sett þær fram. En þú veist að þetta er ekki satt.

Það er ekki bara að þurfa að binda hugmyndir sínar í tiltekin orð sem gerir
ritun svo kröfuharða. Raunverulega prófið er að lesa það sem þú hefur skrifað.
Þú verður að þykjast vera hlutlaus lesandi sem veit ekkert um það sem er í
höfðinu á þér, aðeins það sem þú skrifaðir.

Kannski eru til menn sem hugsa svo fullmótað að hugsanirnar streyma beint í
orð. En ég hef aldrei þekkt neinn sem gat þetta, og ef ég hitti einhvern sem
segðist geta það myndi það virðast merki um takmarkanir hans fremur en getu.
Þetta er reyndar klisja í kvikmyndum: gaurinn sem segist hafa áætlun um að gera
eitthvað erfitt og þegar hann er spurður nánar bankar hann í höfuðið og segir
„Þetta er allt hérna uppi.“ Allir sem horfa á myndina vita hvað það þýðir. Í
besta falli er áætlunin óljós og ófullkomin. Mjög líklega er einhver
óuppgötvaður galli sem gerir hana alveg ógilda.

Á nákvæmlega skilgreindum sviðum er hægt að móta fullkomnar hugmyndir í
huganum. Fólk getur til dæmis teflt skák í huganum. Og stærðfræðingar geta
reiknað töluvert í huganum, þó þeir virðist ekki vera vissir um sönnun yfir
ákveðinni lengd fyrr en þeir skrifa hana niður. En þetta virðist aðeins mögulegt
með hugmyndir sem hægt er að tjá á formlegu máli.

Ástæðan fyrir því að ég hef eytt svo löngum tíma í að staðfesta þetta frekar
augljósa atriði er sú að það leiðir til annars sem mörgum mun þykja
sláandi. Ef það að skrifa hugmyndir sínar niður gerir þær alltaf nákvæmari og
fullkomnari, þá hefur enginn sem hefur ekki skrifað um efni fullmótaðar
hugmyndir um það. Og sá sem aldrei skrifar hefur engar fullmótaðar hugmyndir um
nokkuð sem máli skiptir.

Þeim finnst þeir hafa þær, sérstaklega ef þeir hafa ekki vanið sig á að skoða
eigin hugsun gagnrýnum augum. Hugmyndir geta fundist fullkomnar. Það er ekki
fyrr en þú reynir að koma þeim í orð sem þú uppgötvar að svo er ekki. Ef þú
leggur því aldrei hugmyndir þínar undir það próf, muntu ekki aðeins aldrei hafa
fullmótaðar hugmyndir, heldur heldur aldrei átta þig á því.

Að koma hugmyndum í orð er sannarlega engin trygging fyrir því að þær séu
réttar. Fjarri því. En þótt það sé ekki nægjanlegt skilyrði er það nauðsynlegt.“

Að skrifa skjal er ekki handahófskennd athöfn, og að biðja einhvern um skjal um
eitthvað er hvorki refsing né stjórntæki. Að skrifa skjal er leið til að:

* draga fram kröfur og forsendur, og

* knýja fram skýra röksemdafærslu sem sprettur af þessum kröfum og forsendum.

Án þessa skrefs eiga hugbúnaðarlausnir okkar litla von um að skila þeim árangri
sem við viljum til lengri tíma.

Athugaðu að skjal þarf ekki endilega að vera í formi prósa – í sumum tilvikum
gæti rétta sniðið verið fyrirhuguð API-lýsing með punktalistum yfir skorður,
grundvallarreglur eða kröfur. Markmið skjals er að festa hugsun þína í sessi og
deila henni með öðrum.

Að lokum: ekki þurfa allir að skrifa skjöl hér. Sumir vilja bara framkvæma og
það er nóg pláss fyrir það líka – en ef þú vilt bara framkvæma muntu framkvæma
áætlunina, högunina eða útfærsluna sem lýst er í skjali einhvers annars.
Svið okkar er of flókið og metnaður okkar of mikill til að smíða hugbúnað út í
bláinn.
