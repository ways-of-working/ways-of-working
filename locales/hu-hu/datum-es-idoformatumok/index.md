# Munkamódok a dátum- és időformátumokhoz

Gyakran dolgozunk világszerte működő csapatokkal, és gyakran kezelünk dátumokat és időpontokat. Műszaki kommunikáció során olyan munkamódokat kedvelünk, amelyek az egész világon hatékonyak, és a számítógépet használók számára is hatékonyak.

Dátumformátumként az ISO szabvány szerinti, rendezhető formátumokat részesítsük előnyben a nem szabványos, nem rendezhető formátumokkal szemben. Példa: az "ÉÉÉÉ-HH-NN" dátumformátumot válasszuk az amerikai "H/N 'ÉÉ" szokás helyett.

Időformátumként az ISO szabvány szerinti 24 órás formátumot részesítsük előnyben a nem szabványos 12 órás formátumokkal szemben. Példa: a "14:00" jobb, mint a "2:00 p.m.", a "2pm" vagy a "kettő óra".

Időzónák esetében a rövidítés megadását részesítsük előnyben az elhagyásukkal szemben. Példa: a "10:00 ET" (az Egyesült Államok keleti időzónáját jelölve) jobb, mint a "10:00" (időzóna nélkül).

Azoknál az időzónáknál, amelyek néha nyári időszámítást használnak, az összefoglaló zónát részesítsük előnyben a nyári vagy a nem nyári zónával szemben. Példa: az "ET" (keleti idő) jobb, mint az "EDT" (keleti nyári idő) vagy az "EST" (keleti téli idő).

Dátum-idő naplóformátumok esetén a zulu időt részesítsük előnyben a helyi idővel szemben; például a "10:00:00Z" jobb, mint a "10:00:00 ET". Ez alól vannak kivételek, ahol fontos, hogy a naplózási formátumok helyi időt használjanak.
