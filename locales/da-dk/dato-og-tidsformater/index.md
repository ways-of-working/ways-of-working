# Arbejdsmåder for dato- og tidsformater

Vi arbejder ofte med teams over hele verden, og vi arbejder ofte med datoer og klokkeslæt. Når vi kommunikerer teknisk, foretrækker vi arbejdsmåder, der er effektive over hele verden og også er effektive for computerbrugere.

For datoformater foretrækker vi sorterbare ISO-standardformater frem for ikke-standardiserede, usorterbare formater. Eksempel: foretræk datoformatet "ÅÅÅÅ-MM-DD" frem for den amerikanske konvention "M/D 'ÅÅ".

For tidsformater foretrækker vi ISO-standardens 24-timersformater frem for ikke-standardiserede 12-timersformater. Eksempel: foretræk "14:00" frem for "2:00 p.m." eller "2pm" eller "klokken to".

For tidszoneformater foretrækker vi forkortelser frem for at udelade dem. Eksempel: foretræk "10:00 ET" (som betyder Eastern Time Zone) frem for "10:00" (uden en tidszone).

For tidszoner, der nogle gange bruger sommertid, foretrækker vi at bruge den samlede zone frem for sommertidszonen eller normaltidszonen. Eksempel: foretræk "ET" (som betyder Eastern Time) frem for "EDT" (som betyder Eastern Daylight Time) eller "EST" (som betyder Eastern Standard Time).

For dato-tidsformater i logs foretrækker vi Zulu-tid frem for lokal tid; foretræk for eksempel "10:00:00Z" frem for "10:00:00 ET". Der er nogle undtagelser, hvor det er vigtigt at bruge logformater i lokal tid.

