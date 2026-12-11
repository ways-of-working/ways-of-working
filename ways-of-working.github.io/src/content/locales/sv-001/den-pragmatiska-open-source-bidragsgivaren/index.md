# Den pragmatiska open source-bidragsgivaren

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Utdrag, redigerat för fokus.

Innehåll:

* Steg 0: Prata med juristerna
* Steg 1: Skaffa dig en överblick
* Steg 2: Få maintainers med på tåget
* Steg 3: Gör jobbet
* Steg 4: Gör det andra jobbet
* Steg 5: Mållinjen
* Steg 6: Knyt ihop säcken

Jag får ibland känslan av att anställda programmerare drar sig för att åtgärda eller utöka open source-kod på grund av någon kombination av följande:

* De tycker inte att det är en del av deras jobb.

* Deras arbetsgivare tycker inte att det är en del av deras jobb, och/eller saknar den juridiska infrastruktur och vilja som krävs.

* De har tidigare blivit frustrerade över patchar som avvisats eller ignorerats.

* De oroar sig för tidsåtgången i hela processen.

Det är begripliga hinder som jag vill hjälpa till att riva. Mer allmänt har jag två syften med den här guiden.

För det första hoppas jag kunna uppmuntra till att vårda den gemensamma kunskap som open source-programvara utgör. Särskilt om du arbetar i större miljöer eller är tidig användare av lovande ny teknik har du en stor möjlighet att upptäcka problem och förbättringsområden som kan gynna alla.

För det andra vill jag ge en handbok för hur man genomför det här arbetet framgångsrikt, och sätta förväntningar på vad du kan vänta dig och vad som förväntas av dig. Jag har bidragit till många projekt under årens lopp, oftast enligt ett mönster där jag hittar kod som löser 95 % av mitt problem och bidrar med de återstående 5 % tillbaka. Jag har också arbetat mer omfattande i en enda open source-gemenskap, OpenStack, där offentliga bidrag och distribuerad samordning är det normala.


## Steg 0: Prata med juristerna

**Innan du gör något annat, skaffa godkännande från din juridiska avdelning.** Även om du bidrar till ett projekt som saknar Contributor License Agreement (CLA) har du en skyldighet att se till att du inte ökar risken för ditt företag eller dig själv. Helst leder samtalet till ett godkännande att underteckna granskade CLA:er; företags-CLA:er (CCLA), om projektet stöder dem, kan göra det möjligt att självbetjäna licenser för nya medlemmar i ditt team, och är mycket mer framtidssäkra än individuella CLA:er knutna till en enda anställd.

Det kan vara lite av en uppförsbacke, men enligt min erfarenhet är det mest en kamp mot tiden. Du kan behöva ha tålamod för att leda alla intressenter genom affärsargumenten för att bidra tillbaka till open source, och eventuella risker. Jag brukar luta mig mot följande argument:

* Vi använder i dag open source-systemet X, och det ger affärsvärde genom funktioner och kostnadseffektivitet, det vill säga det är oftast gratis—“som i gratis öl.”

* Men det klarar inte något nytt affärsfall utan modifiering.

* Modifieringsarbetet är litet jämfört med att kringgå begränsningen.

* Vi behöver inte och kommer inte att avslöja proprietär kod.

* Att anpassa koden privat (forka) medför en långsiktig underhållsbörda och ökar risken. Det är troligt att X i framtiden ändras på ett sätt som kräver omfattande omarbetning av våra anpassningar och därmed hindrar oss från att genomföra säkerhetsuppgraderingar.

* Att anpassa koden offentligt minskar den risken och kan (särskilt om X är välkänt i branschen) till och med bidra till att attrahera nya talanger genom att öka företagets synlighet.

* Att bidra till X ligger alltså i verksamhetens bästa intresse.

**Jag har aldrig sett det här argumentet misslyckas med tillräcklig motivation.** Men jag är säker på att det finns undantag. Något att komma ihåg är att du inte argumenterar för att faktiskt utföra arbetet eller uppskatta tidsåtgång eller avkastning på investeringen; du driver ett argument för möjligheten. Du bör däremot vara beredd att ge konkreta exempel på vilken typ av bidrag du kan komma att göra.

## Steg 1: Skaffa dig en överblick

**Jag ser ofta utvecklare hoppa över det här steget och gå direkt till att skicka in en patch.** Det kan leda till frustration både för dig och för maintainers. Att snabbt kontrollera en eventuell definierad bidragsprocess och sätta sig in i maintainers situation förebygger ofta dessa problem.

**Hur ser bidragsprocessen ut?** Måste du underteckna en CLA först? Är pull requests välkomna i repot? Hittar du exempel på bidrag utifrån? Hur svarade maintainers på bidragsförfrågan? Finns det något du kan lära dig av det?

**Hur aktiva är maintainers?** Granskar de patchar dagligen, eller verkar det mer sporadiskt? Kan du se några mönster i hur och när de svarar på frågor? Finns det en delad maintainer-modell eller en enda ägare? Om den är delad, vem verkar vara mest aktiv på sistone?

**Hur lång tid tar det realistiskt?** Hur lång tid går det mellan att en pull request öppnas och att den slås ihop? Hur mycket av den tiden är väntan på patchens författare jämfört med återkoppling från maintainers? Hur många patchar tror du att du behöver göra, och måste de göras i följd? Av detta kan du oftast få en grov uppskattning, men jag har också en tumregel: räkna med två veckor till en månad för att en buggfix ska landa, och tre månader till ett år för större funktionsarbete. Mycket av det beror på hur mycket av din uppmärksamhet du ger processen.

## Steg 2: Få maintainers med på tåget

**För små ändringar kan du oftast hoppa över det här steget.** Men om du överväger att göra några betydande ändringar i kodbasen gör tid investerad här hela processen mycket smidigare. Ditt mål är att hitta minst en maintainer som hjälper till att driva din ändring.

**Möt maintainers där de är.** Har de en Slack-kanal som de använder för att samordna ändringar och dela information? Ett särskilt intressegruppsmöte (SIG) varannan vecka? En e-postlista? Ta reda på vilken kommunikationsväg de föredrar och presentera dig sedan. Berätta lite om vem du är, varför du är intresserad av att bidra till projektet och vilket problem du försöker lösa.

**Följ den formella förslagsprocessen.** Om projektet använder ett förslagssystem (till exempel Kubernetes Enhancement Proposal [KEP]), lär dig hur man skickar in ett förslag. Du kan antingen tala med maintainers innan du gör ett förslag, eller meddela dem efter att du har skickat in förslaget. Jag tycker ändå att en “varm överlämning” är viktig här, att faktiskt ta personlig kontakt med maintainers för att låta dem veta att du är öppen för diskussion och menar allvar med att ge dig in i processen att göra ett betydande bidrag.

**Kom överens om omfattning och för anteckningar.** Om du i samtalen med maintainers når enighet om vad ditt bidrag ska omfatta, och, viktigt, vad som kan anses ligga utanför, se till att skriva ned det någonstans offentligt. Det kan hjälpa till att ge sammanhang åt andra maintainers som kan granska arbetet längre fram. Generellt bör informationen också finnas i ett förslagsdokument, om en sådan process finns, men det är ändå användbart att ha andra underlag.

## Steg 3: Gör jobbet

**Var inte rädd för att forka.** Vissa ryggar tillbaka för ordet “fork”. Personligen forkar jag alltid projektet när jag arbetar med open source-bidrag, gör patcharna där och använder forken internt en tid. Du gör en avvägning mellan leveranshastighet (att kunna använda din patch direkt) och underhållsbörda (att bära din fork genom uppgraderingar); på mina arbetsplatser väger det förra oftast tyngre än det senare, beroende på hur ofta du förväntar dig att hämta in ändringar från upstream. Att forka internt låter dig också testa dina ändringar i en verklig miljö innan du skickar patcharna uppströms. Jag hittar ofta buggar på det sättet, eller kan rätta felaktiga antaganden om hur något fungerar i praktiken.

**Arbeta baklänges från ditt specifika önskade resultat.** Sträva efter att hitta en generell mekanism som hjälper till att uppnå det resultatet (och kanske andra.) Till exempel, i den här gamla webpack-patchen ville jag ha ett sätt att lägga in en Git-commit-SHA i namnet på filer som byggs av webpack. I stället för att koda just det fallet explicit föreslog jag ett sätt för plugins att ge stöd för nya platshållare i filnamnsmönster. Det gjorde att jag kunde hantera mitt behov i ett separat plugin, och det verkar ha varit användbart för andra under åren.

**Lägg till tester.** Om du har hittat en bugg i någon kod betyder det sannolikt att det inte fanns ett tillräckligt bra test för det beteendet. Lägg till ett test som misslyckas utan din patch och lyckas med din patch. Om du lägger till ny funktionalitet, se till att du har god täckning. Maintainers är i slutänden de som ansvarar för buggar i din kod, och ditt jobb är att minska den bördan så mycket du kan. Ibland saknas lämplig testinfrastruktur för att uttrycka de tester du behöver. Kontakta i så fall maintainers och fråga deras åsikt om hur ni ska gå vidare; ofta har de inget emot lägre testtäckning eftersom de arbetar på att ta fram en generell lösning för att testa just den delen av koden.

**Håll varje patch till en atomär ändring.** Definitionen av “ändring” här är öppen för tolkning. Om du arbetar mycket i ett open source-projekt och implementerar en stor funktion som berör många delar av koden bör du förmodligen dela upp varje del av implementationen i en egen patch som riktar sig mot en delmängd av kodbasen. Det fungerar bäst om det bredare sammanhanget för ditt arbete är känt och formellt spårat; alla projekt har inte den infrastrukturen. Jag gillar att hålla mina patchar avgränsade för att minimera kontextbördan för granskaren. När jag till exempel arbetade med en större funktion identifierade jag först en (ganska stor) refaktorering som skulle göra funktionen enklare att implementera. Jag skickade in en patch för den ändringen, och därefter en patch för den minimala funktionsimplementationen.

**Om din atomära ändring ändå är stor, dela upp den i iterativa commits.** I det senare exemplet delade jag upp den i flera commits för att göra den lättare att granska och för att visa tankegången. Jag hade kunnat dela upp commitsen i separata pull requests, men det föreföll mig minska den kognitiva bördan (för granskarna) när allt fanns i en enda pull request som kunde refereras till och itereras på. Du kan alltid dela upp den i separata förfrågningar senare om du har strukturerat commitsen på det sättet.

**Håll refaktoreringen till ett minimum.** Du kan frestas att “städa upp” andra delar av koden som inte har med din kod att göra. Det kan vara svårt, men du bör försöka att inte ge efter för de impulserna. All onödig refaktorering, särskilt när den gäller kodens läsbarhet eller stil, ökar granskarens arbete och stör budskapet i vad du egentligen försöker åstadkomma med din patch. Begränsa refaktoreringen till det som är nödvändigt för att göra din ändring möjlig. Senare kan du komma tillbaka och göra refaktoreringen om du vill. Patch-förfrågningar är också ett bra tillfälle att fråga maintainers hur de skulle se på en sådan refaktorering i framtiden, så att du kan få ett tidigt stöd.

**Bevara bakåtkompatibiliteten.** Open source-projekt används brett och du kan inte känna till alla sätt det används på i dag. Du har förmodligen någon gång blivit bränd av att ett bibliotek ändrat standardbeteende eller sitt API utan en ny huvudversion. Huvudversioner är stora steg för en open source-kodbas, och om du knyter din ändring till en release med brytande ändringar ökar det väntetiden innan din ändring finns tillgänglig drastiskt. Arbeta därför för att se till att det du gör inte bryter befintligt beteende.

## Steg 4: Gör det andra jobbet

**Skriv bra dokumentation.** Du bör skriva dokumentation för alla nya funktioner du lägger till i projektet. Ibland behöver du lägga till ett helt nytt avsnitt i dokumentationen! Jag tror inte att jag behöver argumentera för dokumentationens fördelar, eller för hur frustrerande det kan vara när dokumentationen är bristfällig. Om detta är en uppgift som är särskilt svår för dig gissar jag att LLM:er numera är ganska bra på att skriva dokumentation och kan vara ett bra verktyg för att sammanfatta hur en funktion fungerar i ett mer lättillgängligt format. Jag har inte prövat det själv ännu och skriver fortfarande all dokumentation för hand.

**Exempel är också dokumentation.** Vanligtvis är teknisk dokumentation för open source-kod av typen “teknisk referens”. Det är dock bara en sorts dokumentation. Exempel ger mer av en “hur man gör”-karaktär, och ibland är det verkligen bättre att visa än att berätta. Om du lägger till ytterligare en funktion i koden bör du ge några exempel på hur den används.

## Steg 5: Mållinjen

**Ta proaktivt kontakt med maintainers.** Använd de kanaler och kontakter du etablerade i steg 2 om det är en större ändring. Maintainers kanske vill diskutera din ändring formellt som en del av sina egna processer, och en förvarning om att din patch är redo för granskning kan hjälpa dem att avgöra hur de ska prioritera den. För mindre ändringar brukar jag inte göra det, eftersom jag tycker att det är lite irriterande att bara pinga maintainers om något de i praktiken redan fått besked om via själva patch-förfrågan.

**Hör artigt av dig med jämna mellanrum för att öka synligheten.** Om jag har svårt att få någon att titta på en patch-förfrågan brukar jag vänta en eller två veckor och sedan vänligt pinga några maintainers och be dem ta en titt på patchen, eller säga om det är något mer jag bör göra. Om det inte fungerar första gången gör jag det igen efter ungefär en vecka. Om det går en månad eller så börjar jag bli mer kreativ och se om jag kan nå dem via en annan lämplig offentlig social kanal. Var alltid artig, och aldrig påstridig; även om du tror att du hjälper projektet tar du också maintainers tid och uppmärksamhet i anspråk.

**Så fort du får maintainers uppmärksamhet, sätt igång.** Särskilt för större förfrågningar: om du får en första genomgång av din kod, försök svara på återkopplingen inom ungefär ett dygn. Det håller patch-samtalet ganska färskt för alla. Maintainern har just lagt tid på att bygga upp en förståelse för ditt arbete genom att granska din kod, och enligt min erfarenhet uppskattar de snabb uppföljning av kommentarer. Det kan vara svårt att balansera beroende på dina egna arbetsåtaganden. Jag försöker sätta förväntningen att när en patch är i slutskedet bör jag ha lite arbetstid avsatt som buffert.

## Steg 6: Knyt ihop säcken

**Om du har kommit hit blev din patch accepterad!** Det är alltid en härlig känsla (av lättnad?) när du ser sammanslagningen gå igenom. Det händer inte alltid—jag har några pull requests som legat i åratal och samlat på sig ett sorgset trillande av “+1”-kommentarer. Som pragmatisk bidragsgivare är det inte så farligt, eftersom det oftast tyder på att koden utvecklas långsamt och det därför inte är så mycket arbete att underhålla sin egen fork.

**Tacka de maintainers som granskade din kod.** Att vara maintainer är ofta ett otacksamt arbete, så jag tycker att ett uppriktigt tack betyder mycket. Jag lär mig ofta mycket av kodgranskningar med open source-maintainers och ser det som en gåva. Du kan helt enkelt lämna ett tack i patch-samtalet, eller kontakta dem direkt, beroende på vad som verkar lämpligast med hänsyn till er tidigare kommunikation.

**Minska din bussfaktor.** Har du påbörjat arbete med en längre serie relaterade funktioner? Se i så fall till att tydligt dokumentera vilka nästa steg är för arbetet någonstans. Mycket kan hända. Du kan engageras i andra arbetsåtaganden som tar all din uppmärksamhet, du kan bli uppsagd, ditt företag kan sluta använda programvaran du patchade helt. Ändå kan någon vilja komma senare och slutföra det du påbörjat. Det bör vara möjligt utan din medverkan.

**Ta hem dina patchar internt.** Om du har arbetat med en privat fork av koden, arbeta för att få in dina ändringar i din fork igen. Kanske har du till och med gjort det möjligt att sluta använda din fork helt!
