# Il-Kontributur Pragmatiku tal-Open Source

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Estratt u editjat biex jiffoka.

Werrej:

* Pass 0: Kellem lill-leġal
* Pass 1: Ikseb idea ċara tas-sitwazzjoni
* Pass 2: Ikseb l-appoġġ tal-maintainers
* Pass 3: Agħmel ix-xogħol
* Pass 4: Agħmel l-għaxar xogħol l-ieħor
* Pass 5: Il-linja tat-tmiem
* Pass 6: Għalaq il-ħabel

Kultant ikolli s-sentiment li l-programmaturi bi ħlas jibqgħu lura milli jirranġaw jew jestendu l-kodiċi open source minħabba taħlita ta' dawn li ġejjin:

* Ma jaħsbux li huwa parti mix-xogħol tagħhom.

* Min iħaddimhom ma jaħsibx li huwa parti mix-xogħol tagħhom, u/jew ma għandux l-infrastruttura legali meħtieġa u l-ħila li jagħmel dan.

* Fil-passat ħassewhom frustrati b'talbiet għal patch li ġew miċħuda jew injorati.

* Huma inkwetati dwar l-ammont ta' ħin li jeħtieġ il-proċess kollu.

Dawn huma ostakli li wieħed jifhem, u nixtieq li nneħħihom. B'mod usa', għandi żewġ għanijiet b'din il-gwida.

L-ewwel, nittama li nħeġġeġ it-trawwim tal-għarfien maqsum li jirrappreżenta s-software open source. Speċjalment jekk taħdem f'ambjenti fuq skala kbira jew int adottant bikri ta' teknoloġiji ġodda promettenti, għandek opportunità kbira li tindividwa problemi u oqsma ta' titjib li jistgħu jkunu ta' benefiċċju għal kulħadd.

It-tieni, il-għan tiegħi huwa li nipprovdi playbook dwar kif tagħmel dan it-tip ta' xogħol b'suċċess u li nistabbilixxi x'tistenna u x'inhu mistenni minnek. Jien ikkontribwejt għal ħafna proġetti matul is-snin, ġeneralment billi nsegwi mudell fejn nidentifika kodiċi li jsolvi 95% tal-problema tiegħi u nikkontribwixxi lura d-delta ta' 5%. Ħadt ukoll xogħol aktar estensiv f'komunità open source waħda, OpenStack, fejn il-kontribuzzjonijiet pubbliċi u l-koordinazzjoni distribwita huma n-norma.


## Pass 0: Kellem lill-leġal

**Qabel ma tagħmel xi ħaġa oħra, ikseb l-approvazzjoni tad-dipartiment leġali tiegħek.** Anke jekk qed tikkontribwixxi għal proġett li m'għandux Ftehim ta' Liċenzja tal-Kontributur (CLA), għandek dmir li tiżgura li ma żżidx riskju għall-kumpanija tiegħek jew għalik innifsek. Idealment, din il-konversazzjoni twassal għal approvazzjoni biex tiffirma kwalunkwe CLA riveduta; CLA tal-Kumpanija (CCLA), jekk jiġi appoġġjat mill-proġett, jista' jippermetti li membri ġodda tat-tim tiegħek jissodisfaw il-liċenzji huma stess, u huwa ħafna aktar reżistenti għall-futur minn CLA individwali marbuta ma' impjegat wieħed.

Dan jista' jkun ftit taħbit kontra l-irjieħ, iżda fl-esperjenza tiegħi huwa l-aktar kwistjoni ta' ħin. Jista' jkollok bżonn ftit paċenzja biex timxi lill-partijiet interessati kollha mill-każ kummerċjali għall-kontribuzzjoni lura għall-open source, u mir-riskji possibbli kollha. Normalment nistrieħ fuq l-argument li ġej:

* Bħalissa nużaw is-sistema open source X, u tipprovdi valur kummerċjali permezz tal-kapaċitajiet u l-effiċjenza fl-ispejjeż, jiġifieri, normalment hija b'xejn—"as in beer."

* Madankollu, ma tistax tlaħħaq ma xi każ ta' użu kummerċjali ġdid mingħajr modifika.

* L-isforz tal-modifika huwa żgħir meta mqabbel mal-ħidma madwar il-limitazzjoni.

* Ma għandniex bżonn u ma niżvelawx kodiċi proprjetarju.

* L-adattament privat tal-kodiċi (forking) jintroduċi piż ta' manutenzjoni fit-tul u jżid ir-riskju. X'aktarx X se jinbidel fil-futur b'mod li jeħtieġ tibdil sinifikanti fl-adattamenti tagħna u b'hekk iżommna milli nagħmlu aġġornamenti tas-sigurtà.

* L-adattament pubbliku tal-kodiċi inaqqas dan ir-riskju u (speċjalment jekk X huwa magħruf sew fl-industrija) jista' anke jgħin biex jattira talent ġdid billi jżid il-viżibilità tal-kumpanija.

* Għalhekk il-kontribuzzjoni għal X hija fl-aħjar interess tan-negozju.

**Qatt ma rajt dan l-argument jonqos meta hemm biżżejjed motivazzjoni.** Imma jien ċert li hemm eċċezzjonijiet. Ħaġa li għandek tiftakar hija li m'intix qed targumenta biex tagħmel ix-xogħol fil-fatt jew biex tistma l-impenn ta' ħin jew ir-ritorn fuq l-investiment; qed tagħmel każ għall-għażla. Madankollu għandek tkun lest/a li tagħti eżempji konkreti tat-tip ta' kontribuzzjonijiet li tista' tagħmel.

## Pass 1: Ikseb idea ċara tas-sitwazzjoni

**Spiss nara żviluppaturi li jaqbżu dan il-pass u jmorru direttament għas-sottomissjoni ta' patch.** Dan jista' jwassal għal frustrazzjoni kemm għalik kif ukoll għall-maintainers. Li tagħmel verifika rapida ta' kwalunkwe proċess ta' kontribuzzjoni definit u li tpoġġi lilek innifsek fil-qagħda tal-maintainers ta' spiss jipprevjeni dawn il-problemi.

**X'inhu l-proċess ta' kontribuzzjoni?** Jeħtieġ tiffirma CLA qabel? It-talbiet pull huma milqugħa fir-repo? Tistax issib eżempji ta' kontribuzzjonijiet minn barra? Kif irrispondew il-maintainers għat-talba għall-kontribuzzjoni? Hemm xi ħaġa x'titgħallem minn dan?

**Kemm huma attivi l-maintainers?** Qed jirrevedu l-patches kuljum, jew jidher aktar sporadiku? Tinnota xi mudelli fil-mod u fil-ħin li fih jirrispondu għall-mistoqsijiet? Hemm mudell ta' maintainers maqsum jew hemm sid wieħed? Jekk maqsum, min jidher li kien l-aktar attiv dan l-aħħar?

**Kemm se jieħu ħin realistikament?** X'inhi l-latenza bejn il-ħin li jinfetaħ pull request u l-ħin li jiġi merġjat? Kemm minn dan huwa stennija għall-awtur tal-patch kontra feedback mill-maintainers? Kemm patches taħseb li se jkollok bżonn tagħmel, u jridu jsiru wieħed wara l-ieħor? Minn dan normalment tista' tikseb stima approssimattiva, iżda għandi wkoll ħeuristika: stenna ġimagħtejn sa xahar biex bugfix jiġi aċċettat, u tliet xhur sa sena għal xogħol ta' karatteristika kbira. Ħafna minn dan jiddependi minn kemm tagħti attenzjoni lill-proċess.

## Pass 2: Ikseb l-appoġġ tal-maintainers

**Għal bidliet żgħar, normalment tista' taqbeż dan il-pass.** Imma jekk qed taħseb li tagħmel xi bidliet sinifikanti fil-kodiċi, l-investiment ta' ħin hawnhekk jagħmel il-proċess kollu ħafna aktar bla xkiel. L-għan tiegħek huwa li tidentifika mill-inqas maintainer wieħed li jgħin jiddefendi l-bidla tiegħek.

**Sib lill-maintainers fejn qegħdin.** Għandhom kanal tas-Slack li jużaw biex jikkoordinaw il-bidliet u jaqsmu informazzjoni? Laqgħa kull ġimagħtejn ta' grupp ta' interess speċjali (SIG)? Lista tal-posta? Sib x'inhu l-metodu ta' komunikazzjoni preferut tagħhom u mbagħad introduċi lilek innifsek. Agħti ftit sfond dwar min int u għaliex int interessat/a tikkontribwixxi għall-proġett, u liema problema qed tipprova tissolva.

**Segwi l-proċess formali ta' proposta.** Jekk il-proġett juża sistema ta' proposti (eż., il-Kubernetes Enhancement Proposal [KEP]), tgħallem kif tissottometti proposta. Tista' tkellem lill-maintainers qabel ma tagħmel proposta, jew tavżahom wara li tkun issottomettejt il-proposta. Xorta naħseb li "warm handoff" huwa importanti hawnhekk, jiġifieri li fil-fatt tikkuntattja lill-maintainers personalment biex tgħarrafhom li int miftuħ/a għad-diskussjoni u serju/a dwar li tibda l-proċess ta' kontribuzzjoni sinifikanti.

**Qis fuq l-ambitu u żomm traċċa bil-miktub.** Jekk fil-konversazzjonijiet tiegħek mal-maintainers tasal għal qbil dwar x'se jkun l-ambitu tal-kontribuzzjoni tiegħek, u, b'mod importanti, x'jista' jitqies barra mill-ambitu, ara li tiktbu xi mkien pubbliku. Dan jista' jkun ta' għajnuna biex jingħata kuntest lil maintainers oħra li jistgħu jirrevedu x-xogħol aktar tard. Ġeneralment, din l-informazzjoni għandha tkun ukoll f'dokument tal-proposta, jekk dak il-proċess jeżisti, imma xorta huwa utli li jkun hemm rekords oħra.

## Pass 3: Agħmel ix-xogħol

**Tibżax tagħmel fork.** Xi nies jirtiraw mill-kelma "fork." Personalment, meta nkun qed naħdem fuq kontribuzzjonijiet open source, dejjem nagħmel fork tal-proġett, nagħmel il-patches hemmhekk, u nuża l-fork internament għal xi żmien. Qed tagħmel kompromess bejn il-veloċità tal-konsenja (li tisfrutta l-patch tiegħek minnufih) u l-piż tal-manutenzjoni (li ġġorr il-fork tiegħek matul l-aġġornamenti); fil-postijiet tax-xogħol tiegħi l-ewwel normalment jegħleb it-tieni, skont kemm tistenna li ttella' bidliet upstream. Il-forking internament jippermettilek ukoll li tittestja l-bidliet tiegħek f'ambjent reali qabel ma tissottometti l-patches upstream. Spiss insib bugs b'dan il-mod, jew nista' nikkoreġi suppożizzjonijiet żbaljati dwar kif xi ħaġa taħdem fil-prattika.

**Aħdem lura mir-riżultat speċifiku li tixtieq.** Aħdem biex issib mekkaniżmu ġeneriku li jgħin biex jinkiseb dak ir-riżultat (u forsi oħrajn.) Pereżempju, f'din il-patch antika ta' webpack, dak li ridt kien mod biex npoġġi SHA ta' Git commit fl-isem tal-fajls mibnija minn webpack. Minflok ma ikkodifikajt dan il-każ b'mod espliċitu, ipproponejt mod biex il-plugins ikunu jistgħu jipprovdu appoġġ għal placeholders ġodda tal-mudell tal-isem tal-fajl. Dan ippermettieli nindirizza l-ħtiġijiet tiegħi f'plugin separat, u jidher li kien utli għal oħrajn matul is-snin.

**Żid testijiet.** Jekk sibt bug f'xi kodiċi, probabbilment ifisser li ma kienx hemm test tajjeb biżżejjed għal dik l-imġiba. Żid test li jfalli mingħajr il-patch tiegħek u jirnexxi mal-patch tiegħek. Jekk qed iżżid funzjonalità ġdida, ara li jkollok kopertura tajba. Il-maintainers fl-aħħar mill-aħħar ikunu responsabbli għal bugs fil-kodiċi tiegħek, u x-xogħol tiegħek huwa li tnaqqas dak il-piż kemm jista' jkun. Kultant jiġri li ma jkunx hemm infrastruttura tat-testijiet xierqa biex jiġu espressi t-testijiet li għandek bżonn. F'dak il-każ, ikkuntattja lill-maintainers biex tistaqsi l-opinjoni tagħhom dwar kif tipproċedi; spiss ikunu aċċettaw kopertura inqas tat-testijiet peress li jkunu qed jaħdmu biex isibu soluzzjoni ġenerika għat-testjar ta' dak l-aspett tal-kodiċi.

**Żomm kull patch limitata għal bidla atomika waħda.** Id-definizzjoni ta' "bidla" hawnhekk hija miftuħa għal interpretazzjoni. Jekk qed taħdem estensivament fi proġett open source u għandek karatteristika kbira li timplimenta li tolqot ħafna oqsma tal-kodiċi, probabbilment għandek taqsam kull biċċa tal-implimentazzjoni f'patch waħda li timmira sottogrupp tal-kodiċi. Dan jaħdem l-aħjar jekk il-kuntest usa' tax-xogħol tiegħek huwa magħruf u mmonitorjat formalment; mhux il-proġetti kollha għandhom din l-infrastruttura. Jien inħobb inżomm il-patches tiegħi limitati biex inaqqas il-piż tal-kuntest għar-reviżur. Pereżempju, meta kont naħdem fuq karatteristika akbar, l-ewwel identifikajt refactor (pjuttost kbir) li stajt nagħmel li kien jagħmel l-implimentazzjoni tal-karatteristika aktar faċli. Issottomettejt patch waħda għal dik il-bidla, u mbagħad patch waħda għall-implimentazzjoni minima tal-karatteristika.

**Jekk il-bidla atomika tiegħek għadha kbira, aqsamha f'commits iterattivi.** Fil-patch tal-eżempju tal-aħħar, qsamtha f'diversi commits biex ikun aktar faċli li tiġi rivedut u jidher il-proċess tal-ħsieb. Nista' kont qsamt dawk il-commits f'pull requests separati, imma deher li jnaqqas il-piż konjittiv (għar-reviżuri) meta kollox ikun f'pull request wieħed li wieħed jista' jirreferi għalih u jtejjbu. Dejjem tista' taqsamha f'talbiet separati aktar tard jekk il-commits ikunu strutturati b'dan il-mod.

**Żomm ir-refactoring għall-minimu.** Tista' tkun tentat/a "tnaddaf" oqsma oħra tal-kodiċi li m'għandhom x'jaqsmu speċifikament mal-kodiċi tiegħek. Jista' jkun diffiċli, imma għandek tipprova ma tċedix għal dawn l-impulsi. Kwalunkwe refactoring bla bżonn, speċjalment meta jikkonċerna l-leġġibilità jew l-istil tal-kodiċi, iżid max-xogħol li jrid jagħmel ir-reviżur u jfixkel il-messaġġ ta' dak li verament qed tipprova tikseb bil-patch tiegħek. Naqqas ir-refactoring għal dak biss li huwa meħtieġ biex il-bidla tiegħek issir possibbli. Aktar tard tista' terġa' lura u tagħmel ir-refactor jekk trid. It-talbiet għal patch huma wkoll opportunità tajba biex tistaqsi lill-maintainers x'jaħsbu dwar refactor bħal dan fil-futur, u b'hekk tikseb xi appoġġ bikri.

**Ippreserva l-kompatibbiltà lura.** Il-proġetti open source jintużaw b'mod wiesa' u ma tistax tkun taf il-modi kollha li bihom qed jintużaw illum. Probabbilment f'xi punt inħaraqt minn librerija li biddlet l-imġiba default jew is-superfiċje tal-API tagħha mingħajr żieda ta' verżjoni maġġuri. Il-verżjonijiet maġġuri huma passi kbar għal kodiċi open source u jekk qed torbot il-bidla tiegħek ma' rilaxx b'bidla li tkisser il-kompatibbiltà, il-latenza biex il-bidla tiegħek issir disponibbli togħla drastikament. Għalhekk, ħidem biex tiżgura li kull ma tagħmel ma jkissirx l-imġiba eżistenti.

## Pass 4: Agħmel l-għaxar xogħol l-ieħor

**Ikteb dokumentazzjoni tajba.** Għandek tikteb dokumenti għal kwalunkwe kapaċità ġdida li qed iżżid mal-proġett. Kultant jeħtieġ iżżid sezzjoni kompletament ġdida tad-dokumentazzjoni! Ma naħsibx li jeħtieġ nargumenta l-benefiċċji tad-dokumentazzjoni, u kemm tista' tkun frustranti meta d-dokumentazzjoni tkun nieqsa ħafna. Jekk din hija kompitu partikolarment diffiċli għalik, naħseb li l-LLMs probabbilment huma pjuttost tajbin biex jiktbu dokumenti dawn il-jiem, u jistgħu jkunu għodda tajba biex jiġbru fil-qosor kif taħdem karatteristika f'format aktar faċli biex jiġi kkunsmat. Jien għadni ma pruvajtx dan u għadni nikteb id-dokumentazzjoni kollha bl-idejn.

**L-eżempji huma wkoll dokumentazzjoni.** Normalment, id-dokumentazzjoni teknika għal kodiċi open source hija tat-tip "referenza teknika." Madankollu, dan huwa tip wieħed biss ta' dokumentazzjoni. L-eżempji jżidu togħma aktar ta' "kif" u kultant li turi tassew huwa aħjar milli tgħid. Jekk qed iżżid karatteristika oħra mal-kodiċi, għandek tipprovdi xi eżempji ta' kif tużaha.

## Pass 5: Il-linja tat-tmiem

**Ikkuntattja lill-maintainers b'mod proattiv.** Uża dawk il-kanali u konnessjonijiet li stabbilixxejt fil-Pass 2 jekk hija bidla akbar. Il-maintainers jistgħu jixtiequ jiddiskutu l-bidla tiegħek formalment bħala parti mill-proċessi tagħhom stess, u li tagħtihom twissija li l-patch tiegħek lesta għar-reviżjoni jista' jgħinhom jiddeċiedu kif jagħtuha prijorità. Għal bidliet iżgħar, normalment ma nagħmilx dan, għax naħseb li huwa ftit tedjanti li tgħaqqad lill-maintainers għal xi ħaġa li essenzjalment diġà ġew innotifikati dwarha permezz tat-talba għall-patch innifsha.

**Iċċekkja b'edukazzjoni perjodikament biex iżżid il-viżibilità.** Jekk qed insib diffikultà biex inġib xi għajnejn fuq talba għal patch, normalment nistenna ġimgħa jew tnejn u mbagħad bil-ġentilezza nibgħat messaġġ lil xi maintainers u nitlobhom jekk jogħġobhom iħarsu lejn il-patch, jew jekk hemm xi ħaġa oħra li għandi nagħmel. Jekk dan ma jaħdimx l-ewwel darba, nerġa' nagħmlu f'ġimgħa oħra jew hekk. Jekk jgħaddi xahar jew hekk, nibda nkun aktar kreattiv u nara nistax nilħaqhom fuq kanal soċjali pubbliku ieħor xieraq. Kun dejjem edukat/a, u żgur qatt ma tkun ta' pressjoni; avolja taħseb li qed tgħin lill-proġett, qed tieħu wkoll il-ħin u l-attenzjoni tal-maintainers.

**Hekk kif tikseb l-attenzjoni tal-maintainers, aġixxi minnufih.** Speċjalment għal talbiet akbar, jekk tikseb reviżjoni tal-ewwel passaġġ tal-kodiċi tiegħek, ipprova wieġeb għall-feedback fi żmien jum jew hekk. Dan iżomm il-konversazzjoni dwar il-patch pjuttost frisk għal kulħadd. Il-maintainer għadu kif qatta' ħin jibni kuntest dwar ix-xogħol tiegħek billi rrevda l-kodiċi tiegħek u fl-esperjenza tiegħi huma japprezzaw segwitu mgħaġġel tal-kummenti. Dan jista' jkun diffiċli biex jiġi bbilanċjat skont l-impenji tax-xogħol tiegħek stess. Nipprova nistabbilixxi l-aspettattivi li meta patch tkun fl-aħħar stadji, għandi jkolli ftit ħin tax-xogħol riżervat bħala buffer.

## Pass 6: Għalaq il-ħabel

**Jekk wasalt s'hawn, il-patch tiegħek ġiet aċċettata!** Dejjem hemm sens kbir (ta' serħan?) meta tara li l-merge jlesti b'suċċess. Dan mhux dejjem jiġri—għandi xi pull requests li ilhom snin jiġbru ftit kummenti trista ta' "+1." Bħala kontributur pragmatiku, dan mhuwiex daqstant każ kbir, għax normalment jindika li l-kodiċi għandu rata baxxa ta' evoluzzjoni u għalhekk mhuwiex wisq xogħol li żżomm il-fork tiegħek stess.

**Irringrazzja lill-maintainers li rrevedew il-kodiċi tiegħek.** Li tkun maintainer ħafna drabi huwa kompitu mingħajr ħajr, għalhekk insib li radd il-ħajr sinċier jagħmel differenza kbira. Spiss nitgħallem ħafna mir-reviżjonijiet tal-kodiċi ma' maintainers open source, u narah bħala rigal. Tista' sempliċement tħalli radd il-ħajr fil-konversazzjoni tal-patch tiegħek, jew tikkuntattjahom direttament, skont liema jidher aktar xieraq minħabba l-komunikazzjoni preċedenti tiegħek magħhom.

**Naqqas il-bus factor tiegħek.** Bdejt tagħmel xogħol fuq sett itwal ta' karatteristiċi relatati? Jekk iva, ara li tiddokumenta b'mod ċar x'inhuma l-passi li jmiss għax-xogħol xi mkien. Jistgħu jiġru ħafna affarijiet. Tista' tinvolvi ruħek f'impenji oħra tax-xogħol li jieħdu l-attenzjoni kollha tiegħek, tista' titkeċċa mix-xogħol, il-kumpanija tiegħek tista' tieqaf tuża s-software li tapplikajt patch fuqu għal kollox. Madankollu, xi ħadd jista' jkun irid jiġi aktar tard biex jispiċċa dak li bdejt. Għandu jkun possibbli li jagħmel dan mingħajr l-involviment tiegħek.

**Ġib il-patches tiegħek lura internament.** Jekk kont qed taħdem fuq fork privat tal-kodiċi, ħidem biex iġġib il-bidliet tiegħek lura fil-fork tiegħek. Forsi saħansitra rnexxielek tieqaf tuża l-fork tiegħek għal kollox!
