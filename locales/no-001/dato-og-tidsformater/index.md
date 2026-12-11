# Arbeidsmåter for dato- og tidsformater

Vi jobber ofte med team over hele verden, og vi jobber ofte med datoer og klokkeslett. Når vi driver teknisk kommunikasjon, liker vi arbeidsmåter som fungerer over hele verden og også fungerer for databrukere.

For datoformater, foretrekk sorterbare ISO-standardformater fremfor usorterbare formater utenfor standarden. Eksempel: foretrekk datoformatet «YYYY-MM-DD» fremfor den amerikanske konvensjonen «M/D 'YY».

For klokkeslett, foretrekk ISO-standardens 24-timersformat fremfor 12-timersformater utenfor standarden. Eksempel: foretrekk «14:00» fremfor «2:00 p.m.», «2pm» eller «two o'clock».

For tidssoner, foretrekk å oppgi forkortelsen fremfor å utelate den. Eksempel: foretrekk «10:00 ET» (østamerikansk tid) fremfor «10:00» (uten tidssone).

For tidssoner som noen ganger bruker sommertid, foretrekk den samlende sonebetegnelsen fremfor betegnelsen for sommertid eller normaltid. Eksempel: foretrekk «ET» (østamerikansk tid) fremfor «EDT» (østamerikansk sommertid) eller «EST» (østamerikansk normaltid).

For dato- og tidsformater i logger, foretrekk Zulu-tid fremfor lokal tid; foretrekk for eksempel «10:00:00Z» fremfor «10:00:00 ET». Det finnes noen unntak, der det er viktig å bruke loggformater i lokal tid.
