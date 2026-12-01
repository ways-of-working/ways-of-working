# Arbetssätt för datum- och tidsformat

Vi arbetar ofta med team runt om i världen, och vi arbetar ofta med datum och tider. När vi ägnar oss åt teknisk kommunikation föredrar vi arbetssätt som fungerar effektivt över hela världen och som också fungerar effektivt för datoranvändare.

För datumformat, föredra sorterbara format enligt ISO-standard framför icke-standardiserade, osorterbara format. Exempel: föredra datumformatet "ÅÅÅÅ-MM-DD" framför den amerikanska konventionen "M/D 'ÅÅ".

För tidsformat, föredra 24-timmarsformat enligt ISO-standard framför icke-standardiserade 12-timmarsformat. Exempel: föredra "14:00" framför "2:00 p.m." eller "2pm" eller "klockan två".

För tidszonsformat, föredra förkortningar framför att utelämna dem. Exempel: föredra "10:00 ET" (som betyder östra tidszonen i USA) framför "10:00" (utan tidszon).

För tidszoner som ibland använder sommartid, föredra den sammanfattande zonen framför sommartidszonen eller normaltidszonen. Exempel: föredra "ET" (som betyder Eastern Time) framför "EDT" (Eastern Daylight Time) eller "EST" (Eastern Standard Time).

För datum- och tidsformat i loggar, föredra Zulu-tid framför lokal tid; föredra till exempel "10:00:00Z" framför "10:00:00 ET". Det finns några undantag från detta, där det är viktigt att använda loggformat i lokal tid.
