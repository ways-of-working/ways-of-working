# Hinn raunsæi þátttakandi í opnum hugbúnaði

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Útdráttur, ritstýrður til að skerpa fókus.

Efnisyfirlit:

* Skref 0: Talaðu við lögfræðinga
* Skref 1: Kannaðu aðstæður
* Skref 2: Fáðu stuðning umsjónarmanns
* Skref 3: Vinndu verkið
* Skref 4: Vinndu hitt verkið
* Skref 5: Endaspretturinn
* Skref 6: Gakktu frá lausum endum

Stundum hef ég á tilfinningunni að launaðir forritarar veigri sér við að laga eða útvíkka opinn hugbúnað vegna einhverrar blöndu af eftirfarandi:

* Þeir telja það ekki vera hluta af starfi sínu.

* Vinnuveitandi þeirra telur það ekki vera hluta af starfi þeirra og/eða hefur ekki nauðsynlega lögfræðilega innviði og vilja.

* Þeir hafa áður orðið fyrir vonbrigðum með höfnuðum eða hunsuðum breytingabeiðnum.

* Þeir hafa áhyggjur af tímanum sem allt ferlið krefst.

Þetta eru skiljanlegar hindranir sem mig langar að brjóta niður. Almennt séð hef ég tvö markmið með þessari handbók.

Í fyrsta lagi vonast ég til að hvetja til þess að hlúð sé að sameiginlegri þekkingu sem opinn hugbúnaður felur í sér. Sérstaklega ef þú vinnur í stærri umhverfum eða ert snemma að tileinka þér efnilega nýja tækni, hefur þú frábært tækifæri til að koma auga á vandamál og umbótasvið sem gagnast öllum.

Í öðru lagi vil ég bjóða upp á leikjaáætlun um hvernig vinna megi slíka vinnu með góðum árangri og setja væntingar um það sem þú getur búist við og það sem búist verður við af þér. Ég hef lagt til margra verkefna í gegnum árin, yfirleitt þannig að ég finn kóða sem leysir 95% af vandamáli mínu og legg þau 5% sem upp á vantar aftur til verkefnisins. Ég hef einnig unnið ítarlegar í einu samfélagi opins hugbúnaðar, OpenStack, þar sem opinber framlög og dreifð samræming eru venjan.


## Skref 0: Talaðu við lögfræðinga

**Áður en þú gerir nokkuð annað skaltu fá samþykki lögfræðideildar þinnar.** Jafnvel þótt þú leggir til verkefnis sem er ekki með framlagssamning (Contributor License Agreement, CLA) berð þú skyldu til að tryggja að þú bætir ekki áhættu á fyrirtækið þitt eða sjálfan þig. Í besta falli leiðir þetta samtal til samþykkis fyrir því að undirrita yfirfarna framlagssamninga; fyrirtækjasamningar (CCLA), ef verkefnið styður þá, geta gert nýjum liðsmönnum teymis þíns kleift að afgreiða leyfin sjálfir og eru mun framtíðarheldari en einstaklingssamningar bundnir við einn starfsmann.

Þetta getur verið nokkur barátta upp í mót, en að minni reynslu er hún aðallega barátta við tímann. Þú gætir þurft þolinmæði til að leiða alla hagsmunaaðila í gegnum viðskiptarökin fyrir því að leggja til opins hugbúnaðar og hugsanlega áhættu. Ég styðst yfirleitt við eftirfarandi röksemdafærslu:

* Við notum nú opna kerfið X og það skilar viðskiptalegu virði með getu og hagkvæmni, þ.e. það er yfirleitt ókeypis—„eins og í bjór“.

* Samt ræður það ekki við ákveðið nýtt viðskiptatilvik án breytinga.

* Breytingavinnan er lítil í samanburði við að vinna í kringum takmörkunina.

* Við þurfum ekki að afhjúpa séreignarkóða og munum ekki gera það.

* Að aðlaga kóðann í einkaeigu (gaffla hann) skapar langtíma viðhaldsbyrði og eykur áhættu. Líklegt er að X breytist í framtíðinni þannig að það krefjist mikillar endurvinnslu á aðlögunum okkar og komi þannig í veg fyrir að við getum framkvæmt öryggisuppfærslur.

* Að aðlaga kóðann opinberlega dregur úr þessari áhættu og getur (sérstaklega ef X er vel þekkt í greininni) jafnvel laðað að nýtt hæfileikafólk með því að auka sýnileika fyrirtækisins.

* Að leggja til X er því í þágu fyrirtækisins.

**Ég hef aldrei séð þessa röksemd bregðast ef næg hvatning er til staðar.** En ég er viss um að undantekningar séu til. Eitt til að muna er að þú ert ekki að færa rök fyrir því að vinna verkið í raun, eða áætla tímann eða arðsemina; þú ert að færa rök fyrir valkostinum. Þú ættir þó að vera undirbúinn að gefa áþreifanleg dæmi um þá tegund framlaga sem þú gætir lagt til.

## Skref 1: Kannaðu aðstæður

**Ég sé forritara oft sleppa þessu skrefi og fara beint í að senda inn breytingu.** Það getur leitt til gremju bæði hjá þér og umsjónarmönnunum. Að athuga fljótt hvort skilgreint framlagsferli sé til og setja sig í spor umsjónarmanna kemur oft í veg fyrir þessi vandamál.

**Hvert er framlagsferlið?** Þarftu fyrst að undirrita CLA? Eru pull request-beiðnir velkomnar í hugbúnaðarsafnið? Finnur þú dæmi um framlög utanaðkomandi aðila? Hvernig brugðust umsjónarmennirnir við framlagsbeiðninni? Er eitthvað sem þú getur lært af því?

**Hversu virkir eru umsjónarmennirnir?** Fara þeir yfir breytingar daglega eða virðist það vera óreglulegra? Sérðu einhver mynstur í því hvernig og hvenær þeir svara fyrirspurnum? Er sameiginlegt umsjónarlíkan eða einn eigandi? Ef það er sameiginlegt, hver virðist vera virkastur upp á síðkastið?

**Hversu langan tíma tekur þetta raunhæft?** Hver er biðin frá því að pull request er opnuð þar til hún er sameinuð? Hversu mikið af þeim tíma fer í bið eftir höfundi breytingarinnar og hversu mikið í endurgjöf frá umsjónarmönnum? Hversu margar breytingar heldur þú að þú þurfir að gera og þarf að gera þær í röð? Út frá þessu færðu yfirleitt grófa tímaáætlun, en ég hef líka þumalputtareglu: búast má við tveimur vikum til einum mánuði þar til villuleiðrétting kemst í gegn og þremur mánuðum til ári fyrir stærri eiginleikavinnu. Mikið af því fer eftir því hversu mikla athygli þú gefur því að hlúa að ferlinu.

## Skref 2: Fáðu stuðning umsjónarmanns

**Fyrir litlar breytingar geturðu yfirleitt sleppt þessu skrefi.** En ef þú ert að íhuga einhverjar umtalsverðar breytingar á kóðagrunninum mun tíminn sem þú fjárfestir hér gera allt ferlið mun þægilegra. Markmið þitt er að finna að minnsta kosti einn umsjónarmann sem vill vera málsvari breytingar þinnar.

**Hittu umsjónarmennina þar sem þeir eru.** Eru þeir með Slack-rás sem þeir nota til að samræma breytingar og deila upplýsingum? Tveggja vikna fund sérhagsmunahóps (SIG)? Póstlista? Finndu út hvaða samskiptaleið þeir kjósa og kynntu þig svo. Segðu stuttlega frá því hver þú ert, hvers vegna þú hefur áhuga á að leggja til verkefnisins og hvaða vanda þú ert að reyna að leysa.

**Fylgdu formlega tillöguferlinu.** Ef verkefnið notar tillögukerfi (t.d. Kubernetes Enhancement Proposal [KEP]) skaltu kynna þér hvernig á að senda inn tillögu. Þú getur annaðhvort rætt við umsjónarmenn áður en þú gerir tillögu eða látið þá vita eftir að þú hefur sent hana inn. Ég tel samt að „hlý yfirfærsla“ sé mikilvæg hér, að hafa raunverulega samband í eigin persónu við umsjónarmennina til að láta þá vita að þú sért opinn fyrir umræðu og að þér sé alvara með að hefja ferlið við að leggja til umtalsvert framlag.

**Komdu þér saman um umfang og haltu skrá yfir samskiptin.** Ef þú nærð í samtölum þínum við umsjónarmennina samkomulagi um umfang framlags þíns og, sem er mikilvægt, hvað telst utan umfangs, skaltu gæta þess að skrá það einhvers staðar opinberlega. Það getur hjálpað til við að gefa öðrum umsjónarmönnum samhengi sem gætu rýnt vinnuna síðar. Almennt ætti þessi vitneskja einnig að vera í tillöguskjali, ef slíkt ferli er til, en samt er gagnlegt að hafa aðrar skrár.

## Skref 3: Vinndu verkið

**Vertu óhræddur við að gaffla.** Sumum bregður við orðið „gaffall“ (fork). Persónulega gaffla ég alltaf verkefnið þegar ég vinn að framlögum til opins hugbúnaðar, geri breytingarnar þar og nota gafflið innanhúss um tíma. Þú ert að vega og meta hraða afhendingar (að nýta breytinguna strax) á móti viðhaldsbyrði (að bera gafflið þitt í gegnum uppfærslur); á mínum vinnustöðum vegur hið fyrrnefnda yfirleitt þyngra, eftir því hversu oft þú býst við að sækja breytingar frá upprunaverkefninu. Að gaffla innanhúss gerir þér einnig kleift að prófa breytingar þínar í raunverulegu umhverfi áður en þú sendir þær til upprunaverkefnisins. Ég finn oft villur þannig eða get leiðrétt rangar forsendur um hvernig eitthvað virkar í reynd.

**Vinndu aftur á bak út frá því niðurstöðu sem þú vilt ná.** Reyndu að finna almennt kerfi sem hjálpar til við að ná þeirri niðurstöðu (og kannski öðrum). Til dæmis, í þessari gömlu webpack-breytingu vildi ég geta sett Git commit SHA í nöfn skráa sem webpack smíðar. Frekar en að kóða þetta tilvik beint lagði ég til leið sem gerir viðbótum kleift að styðja ný staðgengilsorð í skráarnafnamynstrum. Þetta gerði mér kleift að sinna þörfum mínum í sérstakri viðbót og virðist hafa nýst öðrum í gegnum árin.

**Bættu við prófum.** Ef þú hefur fundið villu í kóða þýðir það líklega að ekki var til nógu gott próf fyrir þá hegðun. Bættu við prófi sem misheppnast án breytingar þinnar og heppnast með henni. Ef þú bætir við nýrri virkni skaltu tryggja góða prófunarþekju. Umsjónarmennirnir bera að lokum ábyrgð á villum í kóðanum þínum og þitt hlutverk er að létta þá byrði eins mikið og þú getur. Stundum vantar viðeigandi prófunarinnviði til að tjá þau próf sem þú þarft. Hafðu þá samband við umsjónarmennina og spyrðu hvernig þeir vilja halda áfram; oft sætta þeir sig við minni prófunarþekju því þeir eru að vinna í almennri lausn til að prófa þann hluta kóðans.

**Hafðu hverja breytingu eina óskipta einingu.** Skilgreiningin á „breytingu“ er hér opin til túlkunar. Ef þú vinnur umfangsmikið í opnu hugbúnaðarverkefni og ert að útfæra stóran eiginleika sem snertir mörg svið kóðans ættir þú líklega að skipta hverjum hluta útfærslunnar í staka breytingu sem beinist að undirmengi kóðagrunnsins. Þetta virkar best ef víðara samhengi vinnu þinnar er þekkt og formlega haldið utan um það; ekki öll verkefni hafa slíka innviði. Mér finnst gott að halda breytingum mínum afmörkuðum til að lágmarka samhengisbyrði rýnandans. Til dæmis, þegar ég vann að stærri eiginleika, fann ég fyrst eina (frekar stóra) endurskipulagningu sem gerði útfærslu eiginleikans auðveldari. Ég sendi eina breytingu fyrir hana og svo eina breytingu fyrir lágmarksútfærslu eiginleikans.

**Ef óskipta breytingin er enn stór skaltu skipta henni í stigvaxandi commit.** Í síðara dæminu skipti ég breytingunni í nokkur commit til að auðvelda rýni og sýna hugsunarferlið. Ég hefði getað skipt þeim í aðskildar pull request-beiðnir, en mér fannst það draga úr vitrænni byrði (rýnenda) að hafa allt í einni pull request sem hægt var að vísa í og þróa áfram. Þú getur alltaf skipt henni upp í aðskildar beiðnir síðar ef commitin eru byggð upp á þennan hátt.

**Haltu endurskipulagningu í lágmarki.** Þú gætir freistast til að „taka til“ í öðrum hlutum kóðans sem tengjast ekki beint þínum kóða. Það getur verið erfitt, en þú ættir að reyna að láta ekki undan þessum hvötum. Öll óþörf endurskipulagning, sérstaklega þegar hún snýr að læsileika eða útliti kóða, bætir við vinnu rýnandans og truflar boðskapinn um það sem þú ert í raun að reyna að ná fram með breytingunni. Takmarkaðu endurskipulagningu við það sem er nauðsynlegt til að breytingin þín sé möguleg. Síðar geturðu komið aftur og gert endurskipulagninguna ef þú vilt. Breytingabeiðnir eru líka gott tækifæri til að spyrja umsjónarmennina hvernig þeim litist á slíka endurskipulagningu í framtíðinni, svo þú fáir snemma stuðning.

**Varðveittu afturábak samhæfni.** Opin verkefni eru notuð víða og þú getur ekki vitað á hvaða vegu þau eru notuð í dag. Þú hefur líklega einhvern tíma brennt þig á því að bókasafn breytti sjálfgefinni hegðun eða API-yfirborði án þess að hækka aðalútgáfunúmer. Aðalútgáfur eru stór skref fyrir opinn kóðagrunn og ef þú bindur breytingu þína við útgáfu með brotum á samhæfni eykur það biðina eftir að breytingin verði aðgengileg til muna. Því skaltu tryggja að það sem þú gerir brjóti ekki núverandi hegðun.

## Skref 4: Vinndu hitt verkið

**Skrifaðu góð skjöl.** Þú ættir að skrifa skjöl fyrir alla nýja getu sem þú bætir við verkefnið. Stundum þarf að bæta við alveg nýjum hluta skjala! Ég held að ég þurfi ekki að færa rök fyrir ávinningi skjalagerðar og hversu pirrandi það er þegar skjölum er verulega ábótavant. Ef þetta verk er þér sérstaklega erfitt giska ég á að stór mállíkön (LLM) séu orðin nokkuð góð í að skrifa skjöl og gætu verið gott verkfæri til að draga saman hvernig eiginleiki virkar á aðgengilegra formi. Ég hef ekki prófað þetta sjálfur enn og skrifa öll skjöl í höndunum.

**Dæmi eru líka skjöl.** Yfirleitt eru tæknileg skjöl fyrir opinn kóða af gerðinni „tæknileg handbók“. Það er þó aðeins ein tegund skjala. Dæmi gefa meira af „hvernig á að“ blæ og stundum er í raun betra að sýna en að segja. Ef þú bætir við nýjum eiginleika ættir þú að gefa nokkur dæmi um hvernig á að nota hann.

## Skref 5: Endaspretturinn

**Hafðu frumkvæði að því að hafa samband við umsjónarmennina.** Notaðu þær rásir og tengsl sem þú myndaðir í skrefi 2 ef um stærri breytingu er að ræða. Umsjónarmenn gætu viljað ræða breytinguna formlega sem hluta af eigin ferlum og að láta þá vita að breytingin sé tilbúin til rýni getur hjálpað þeim að forgangsraða henni. Fyrir smærri breytingar geri ég þetta yfirleitt ekki, því mér finnst það dálítið pirrandi að pinga umsjónarmenn vegna einhvers sem þeir fengu í raun þegar tilkynningu um í gegnum breytingabeiðnina sjálfa.

**Athugaðu kurteislega með reglulegu millibili til að auka sýnileika.** Ef ég á erfitt með að fá nokkur augu á breytingabeiðni bíð ég yfirleitt í viku eða tvær og pinga svo nokkra umsjónarmenn vingjarnlega og bið þá að líta á breytinguna, eða spyr hvort ég þurfi að gera eitthvað meira. Ef það virkar ekki í fyrsta sinn geri ég það aftur eftir um viku. Ef um mánuður líður fer ég að verða hugmyndaríkari og athuga hvort ég nái til þeirra á annarri viðeigandi opinberri samfélagsrás. Vertu alltaf kurteis og aldrei ýtinn; þótt þú teljir þig vera að hjálpa verkefninu ertu líka að taka tíma og athygli umsjónarmanna.

**Um leið og umsjónarmenn gefa þér athygli skaltu taka til hendinni.** Sérstaklega fyrir stærri beiðnir, ef þú færð fyrstu rýni á kóðann þinn, reyndu þá að svara endurgjöf innan sólarhrings eða svo. Það heldur samtalinu um breytinguna ferskum í minni allra. Umsjónarmaðurinn eyddi nýlega tíma í að byggja upp samhengi um vinnu þína með því að rýna kóðann og að minni reynslu kunna þeir að meta skjót viðbrögð við athugasemdum. Þetta getur verið erfitt að samræma eftir eigin starfsskyldum. Ég reyni að setja þær væntingar að þegar breyting er á lokastigi ætti ég að hafa eitthvað af vinnutíma mínum til hliðar sem biðminni.

## Skref 6: Gakktu frá lausum endum

**Ef þú komst hingað var breytingin þín samþykkt!** Það er alltaf frábær tilfinning (léttir?) að sjá sameininguna ganga vel í gegn. Þetta gerist ekki alltaf—ég á nokkrar pull request-beiðnir sem hafa legið árum saman og safnað dreifðum dapurlegum „+1“ athugasemdum. Fyrir raunsæjan þátttakanda er þetta ekki stórmál, því það bendir yfirleitt til þess að kóðinn þróist hægt og því sé ekki mikil vinna að viðhalda eigin gafli.

**Þakkaðu umsjónarmönnunum sem rýndu kóðann þinn.** Að vera umsjónarmaður er oft vanþakklátt starf, svo mér finnst einlægt þakklæti fara langt. Ég læri oft mikið af kóðarýni með umsjónarmönnum opins hugbúnaðar og lít á það sem gjöf. Þú getur einfaldlega skilið eftir þakkir í samtalinu um breytinguna, eða haft samband beint, eftir því hvort hentar betur miðað við fyrri samskipti ykkar.

**Minnkaðu rútufaktorinn þinn (bus factor).** Byrjaðir þú á lengra safni tengdra eiginleika? Ef svo er skaltu tryggja að næstu skref vinnunnar séu skýrt skjalfest einhvers staðar. Margt getur gerst. Þú gætir tekið að þér önnur verkefni sem taka alla athygli þína, þér gæti verið sagt upp, fyrirtækið þitt gæti hætt alfarið að nota hugbúnaðinn sem þú breyttir. Samt gæti einhver viljað koma síðar og ljúka því sem þú byrjaðir á. Það ætti að vera hægt án aðkomu þinnar.

**Færðu breytingarnar þínar aftur inn innanhúss.** Ef þú hefur verið að vinna í einkagafli af kóðanum skaltu vinna að því að færa breytingar þínar aftur inn í gafflið þitt. Kannski hefur þér meira að segja tekist að hætta alveg að nota gafflið!
