# Arbeitsweisen für Datums- und Zeitformate

Wir arbeiten oft mit Teams auf der ganzen Welt und oft mit Datums- und Zeitangaben. Für technische Kommunikation mögen wir Arbeitsweisen, die weltweit funktionieren und auch für Computernutzende gut funktionieren.

Bei Datumsformaten bevorzuge sortierbare ISO-Standardformate gegenüber nicht standardisierten, nicht sortierbaren Formaten. Beispiel: Bevorzuge das Datumsformat "JJJJ-MM-TT" gegenüber der US-Konvention "M/T 'JJ".

Bei Zeitformaten bevorzuge das 24-Stunden-Format nach ISO-Standard gegenüber nicht standardisierten 12-Stunden-Formaten. Beispiel: Bevorzuge "14:00" gegenüber "2:00 p.m.", "2pm" oder "zwei Uhr".

Bei Zeitzonen bevorzuge es, Abkürzungen anzugeben, statt sie wegzulassen. Beispiel: Bevorzuge "10:00 ET" (die östliche Zeitzone der USA) gegenüber "10:00" (ohne Zeitzone).

Bei Zeitzonen, die zeitweise Sommerzeit nutzen, bevorzuge die übergreifende Zone gegenüber der Sommer- oder Winterzeitzone. Beispiel: Bevorzuge "ET" (Eastern Time) gegenüber "EDT" (Eastern Daylight Time) oder "EST" (Eastern Standard Time).

Bei Datums- und Zeitformaten in Logs bevorzuge Zulu-Zeit (UTC) gegenüber Ortszeit; bevorzuge zum Beispiel "10:00:00Z" gegenüber "10:00:00 ET". Es gibt einige Ausnahmen, bei denen es wichtig ist, Logformate in Ortszeit zu verwenden.
