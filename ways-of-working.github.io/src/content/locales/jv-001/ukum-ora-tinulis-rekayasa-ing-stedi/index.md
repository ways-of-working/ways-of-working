# Ukum-ukum rekayasa sing ora tinulis ing Stedi

Dokumen iki nyathet watu-watu pojok budaya rekayasa Stedi. Minangka
asil saka nuruti kerangka iki, pangembangan produk kadhangkala bisa
mandheg dumadakan. Gawean dhewe bisa mbosenake lan nggawe frustrasi. Kemajuan bisa
butuh wektu kaping pirang-pirang tinimbang yen nggunakake cara liya.

Pengaruh iki jangka cendhak, ora wigati, lan pungkasane ora gegayutan. Kerangka iki
selaras karo ambisi jangka dawa kita; ora ana sing luwih wigati tinimbang njaga
standar dhuwur ing dimensi-dimensi iki.

Iku bedane prinsip lan pilihan: prinsip iku apa sing
panjenengan lakoni tanpa nggatekake regane – liyane iku mung pilihan.

### Pathokan utama

* Kurangana rekasa operasional jangka dawa.

* Busaken pemborosan.

### Praktik

Praktik-praktik ing ngisor iki makili pangarep-arep minimal kanggo kabeh tim:

* Keamanan iku gawean nomer nol.

  * Ora ana sing luwih wigati tinimbang ngamanake sistem-sistem kita.

* Prioritasna on-call.

  * Trapna peringatan lan alarm sing tliti lan pragmatis.

  * Garis dhasar kanggo peringatan lan alarm diarepake nol.

  * Prioritasna gawean kanggo nyuda panyebab page ngluwihi kabeh liyane kajaba
    keamanan.

* Temtokna kabeh infrastruktur minangka kode.

  * Temtokna kabeh infrastruktur produksi minangka kode, saka pipeline build lan deployment
    nganti dasbor operasional.

  * Otomatisna nganyari gumantungan lan deployment menyang produksi.

  * Jaganen kabeh gumantungan tetep anyar ing kabeh repositori sing ora diarsipake.

  * Gumantungan bisa dianyari siji-siji utawa sakumpulan, sanalika utawa
    kanthi tundhan (kanggo keamanan utawa kepenak), nanging prosese kudu
    otomatis.

* Selidikana metrik layanan, wektu build, lan biaya infrastruktur.

  * Reviewen metrik layanan, wektu build, lan biaya infrastruktur (saben
    panyuwunan lan total pengeluaran).

  * Tujuwane dudu nyuda metrik-metrik iki kanthi ketat liwat investasi tanpa wates
    sing asile saya suda, nanging luwih kanggo nemokake cacad ing konfigurasi
    utawa implementasi sing nyebabake pemborosan sing ora perlu.

* Tarik rasa lara menyang ngarep.

  * Yen tembe mburine layanan wis pasti (yaiku, yen wis tekan utawa ora suwe bakal
    tekan GA), tarik menyang ngarep masalah teknis sing saya angel saya suwe (contone,
    owah-owahan sing ora cocog karo versi lawas; kekurangan arsitektur utama).

### Praktik kanggo praktik

'Upaya paling apik' iku ora efektif – yen 'upaya paling apik' wae wis cukup, kabeh
mesthine wis ana ing papane!

Tinimbang mangkono, trapna mekanisme kanggo perbaikan terus-terusan – umume:
kontrol pancegahan lan/utawa kontrol deteksi ing ngendi wae sing mungkin, kanthi proses analisis
panyebab dhasar kanggo pengecualian apa wae.

## Pamilihan komponen

Ing perang nglawan entropi, kita nggunakake kerangka prioritas ing ngisor iki kanggo
jinis-jinis komponen:

* Primitif 'serverless' sing dikelola.

  * Gunakna primitif serverless sing dikelola (ditemtokake minangka 'rega adhedhasar panggunaan kanthi sethithik utawa ora ana
    perencanaan kapasitas sing dibutuhake') ing ngendi wae sing mungkin, sanajan kudu ngorbanake
    fungsionalitas.

  * Ing antarane pilihan layanan sing dikelola kasebut, gunakna primitif tingkat paling dhuwur sing
    cocog karo kasus panggunaan tartamtu.

* Pustaka open source lan standar mbukak.

  * Yen ora bisa ditemokake layanan dikelola sing cocog, gunakna pustaka open source
    lan nganggoa standar mbukak ing ngendi wae sing mungkin.

* Kode lan format kita dhewe.

  * Yen kabeh pilihan liyane wis entek, gawenen dhewe.

### Kerangka pamilihan kanggo sumber komponen

* Optimalna kanggo sakumpulan komponen sing manunggal tinimbang milih pilihan paling apik ing kelase
  dhewe-dhewe, sanajan ana alternatif sing luwih narik utawa luwih populer.

* Nalika milih sakumpulan komponen, investasia ing ekosistem sing terus mundhak
  sing dibangun dening organisasi kanthi kacepetan dhuwur sing sacara filosofis
  selaras karo Stedi. Ekosistem saiki kalebu AWS (infrastruktur) lan GitHub
  (kontrol sumber, build, lan deployment).

* Lebokna ekosistem anyar ing wates sing cetha (contone, GitHub kanggo kontrol sumber,
  build, lan deployment kode; AWS kanggo nglakokake kode), tinimbang ing
  tengah-tengah sistem. Contone, kita ora bakal nggunakake database sing di-host ing
  PlanetScale ing backend sing liyane kabeh AWS.

## Refactor

Kita asring nemokake cara sing luwih cocog kanggo mbangun samubarang (yaiku, luwih
cocog miturut kerangka ing dhuwur) sawise kita miwiti, utawa sawise
kita rampung. Contone, kita bisa miwiti kanthi nulis kode dhewe, banjur
mengko nyadhari yen apa sing kita tulis meh padha karo sawijining pustaka open source.

Yen refactor:

* bakal saya gampang saya suwe, kita bakal ngenteni nganti dadi luwih gampang.

* bakal saya angel saya suwe, kita bakal nindakake tanpa ditunda.

Umume, kerangka nalika nimbang refactor yaiku takon: yen kita
miwiti maneh dina iki kanthi ngerti kabeh sing kita ngerti saiki, apa kita bakal mbangun kanthi cara
anyar sing lagi kita timbang iki? Yen ya, apa bakal saya gampang utawa saya angel saya suwe? Yen
panjenengan bakal mbangun kanthi cara anyar lan bakal saya angel saya suwe, lakonana saiki.

Ewadene, migrasi lateral skala gedhe (ngangkat-lan-mindhah sing ngasilake
pengalaman pelanggan sing padha sacara fungsional) larang banget. Kita nyoba
ngadohi iki yen bisa.


## Komunikasi


### Ngrembug timbal-balik

Kaya kabeh pendekatan kanggo mbangun piranti lunak, pendekatan Stedi teka karo akeh
timbal-balik – kalebu, nanging mesthi ora winates ing:

* Layanan sing dikelola, pustaka open source, lan standar mbukak asring duwe kurva sinau
  sing curam lan dokumentasi sing ala; asring ora luwes lan kurang
  fungsionalitas.

* Layanan sing dikelola luwih angel dites, luwih alon diulang, lan luwih angel
  didiagnosis; larang lan roadmap-e ora bisa ditebak.

* Njaga infrastruktur minangka kode iku mbosenake lan nglarani.

* Nganyari gumantungan kanthi otomatis iku ngganggu lan gampang salah.

Timbal-balik sing padha iki bakal muncul maneh lan maneh; nyebutake siji-siji ing saben
persimpangan iku ngganggu lan ngedhunake semangat. Tinimbang mangkono, fokusna diskusi marang
mitigasi. Contone:

* "Amarga layanan dikelola iki bakal angel di-unit test. Ayo nggawe
  rencana carane kita bisa ngirim kanthi yakin."

* "Amarga puteran masukan deployment awan luwih alon tinimbang pangembangan lokal, kita
  kudu investasi ing piranti kanggo nyepetake iki."

* "Dokumentasi ing pustaka AWS iki sithik lan wis lawas, mula ayo
  mesthekake kita nyumbang bali wiwit awal lan kanthi kerep sadurunge kita kelangan konteks."

* "Layanan AWS iki ora ndhukung fitur sing bakal kita butuhake mengko, mula
  ayo jadwalna rapat karo PM AWS kanggo ndeleng apa iku ana ing roadmap-e
  sadurunge kita mbangun dhewe."

### Ngrembug alangan

Teknologi berkembang kanthi cepet. Kabeh fitur lan fungsionalitas sing kita gunakake saiki
biyen ora ana; fitur lan fungsionalitas sing saiki ora ana bisa wae
ana sesuk. Sing paling wigati, fitur lan fungsionalitas sing panjenengan kira saiki ora
ana bisa uga wis ana.

Nalika nabrak alangan utawa dalan buntu sing katon – contone, nalika katon
yen sawijining layanan dikelola utawa pustaka ora bisa nindakake samubarang – bedakna
antarane nalika panjenengan wis mesthekake kanthi pasti yen samubarang ora
didhukung, lan nalika panjenengan wis kehabisan gagasan sing panjenengan pikirake nanging durung
mbuktekake kanthi pasti yen iku ora mungkin.

Kanthi tembung liya: 'Ora ana bukti' dudu 'bukti ora ana.' Penentuan
mokal sing salah larang banget kanggo kita, mligine
amarga penentuan sing salah ing siji pojok Stedi nyebar menyang kabeh Stedi.

Samubarang iku pasti yen panjenengan bisa menehi pranala menyang dokumentasi sumber
sing mesthekake yen iku ora mungkin.

* Ditampa: "Lambda ora bisa mlaku luwih saka 15 menit – delengen dokumentasi:
  Function timeout – 900 detik (15 menit)."

* Ora ditampa: "X-ray ora ndhukung trace lintas akun [tanpa kutipan]."

Yen panjenengan wis nyoba sawetara perkara nanging durung bisa nggawe mlaku,
iku durung pasti.

* Ditampa: "Aku durung bisa ngunci sumber daya AWS iki liwat
  peran kanthi cakupan tenant. Iki sing wis tak coba…"

* Ora ditampa: "Akses IAM kanthi cakupan tenant ora bakal mempan kanggo iki."

Yen panjenengan wis nyoba sawetara perkara lan durung bisa nggawe samubarang
mlaku, kirimna ing sawijining papan: "Aku durung bisa nggawe iki mlaku, lan aku wis meh
kehabisan gagasan/wektu. Iki sing wis tak coba…" Cara paling cepet kelangan kredibilitas
ing kene yaiku ngumumake kanthi salah lan kanthi yakin yen samubarang ora mungkin
tanpa nindakake gawean kanggo ndhukung.

Kosok baline, yen panjenengan weruh samubarang diumumake mokal tanpa
dokumentasi panyengkuyung, njaluka dokumentasine. Yen panjenengan weruh iki kedadeyan
lan ora njaluk gawean kanggo ndhukung, panjenengan wis ngedhunake standar kita kanggo
ketelitian teknis.

### Komunikasi tinulis

Standar kita "Tulisen perkara-perkara wigati" ora ateges "nyathet tumindak
sing wis dilakoni."

Fungsi paling wigati saka nulis yaiku minangka piranti kanggo mikir. Saka kono
nulis kudune meh tansah ndhisiki tumindak, mligine ing pangembangan piranti
lunak.

Paul Graham nerangake iki kanthi apik ing esai sing cuplikane tak jupuk ing
ngisor iki:

"Nulis babagan samubarang, sanajan samubarang sing panjenengan ngerti kanthi apik, biasane nuduhake marang panjenengan
yen panjenengan ora ngerti sepira apik sing panjenengan kira. Nglebokake gagasan menyang tembung iku
ujian sing abot.

Yen panjenengan wis nerbitake samubarang, konvensine yaiku apa wae sing panjenengan tulis iku apa sing
panjenengan pikirake sadurunge nulis. Iki gagasan-gagasan panjenengan, lan saiki panjenengan wis ngucapake.
Nanging panjenengan ngerti iki ora bener.

Ora mung kudu nemtokake gagasan panjenengan ing tembung tartamtu sing nggawe nulis
dadi njlimet banget. Ujian sing sejati yaiku maca apa sing wis panjenengan tulis. Panjenengan kudu ethok-ethok
dadi pamaos netral sing ora ngerti apa-apa babagan isi sirah panjenengan, mung apa sing panjenengan
tulis.

Bisa uga ana wong sing pikirane kawangun kanthi sampurna nganti langsung
mili dadi tembung. Nanging aku ora tau kenal wong sing bisa nindakake iki, lan yen
aku ketemu wong sing ngaku bisa, iku bakal katon minangka bukti watesane
tinimbang kemampuane. Pancen, iki klise ing film: wong sing ngaku
duwe rencana kanggo nindakake samubarang sing angel, lan nalika ditakoni luwih adoh,
nuthuk-nuthuk sirahe lan ngomong "Kabeh ana ing kene." Kabeh wong sing nonton film ngerti
tegese. Paling apik rencanane samar lan ora lengkap. Kemungkinan gedhe ana
cacad sing durung ditemokake sing mbatalake babar pisan.

Ing domain sing ditemtokake kanthi persis, bisa wae mbentuk gagasan lengkap ing sirah.
Wong bisa main catur ing sirahe, contone. Lan para matematikawan bisa nindakake
sawetara matematika ing sirahe, sanajan dheweke katone ora rumangsa yakin marang
bukti sing dawane ngluwihi ukuran tartamtu nganti ditulis. Nanging iki katone mung
mungkin karo gagasan sing bisa panjenengan ucapake ing basa formal.

Sebabe aku nggunakake wektu suwe kanggo negesake bab sing cukup cetha iki yaiku
iki nuntun menyang bab liya sing bakal nggumunake akeh wong. Yen nulis gagasan
tansah nggawe luwih persis lan luwih lengkap, mula ora ana wong sing durung nulis
babagan sawijining topik nduweni gagasan sing kawangun kanthi wutuh babagan iku. Lan wong sing ora tau nulis
ora duwe gagasan sing kawangun kanthi wutuh babagan apa wae sing ora sepele.

Kanggo dheweke krasa kaya-kaya duwe, mligine yen dheweke ora biasa
nliti pamikirane dhewe kanthi kritis. Gagasan bisa krasa lengkap. Mung nalika
panjenengan nyoba nglebokake menyang tembung panjenengan nemokake yen ora lengkap. Mula yen panjenengan ora tau
nguji gagasan panjenengan nganggo ujian kasebut, panjenengan ora mung ora bakal duwe gagasan sing kawangun kanthi wutuh,
nanging uga ora bakal nyadhari.

Nglebokake gagasan menyang tembung mesthi ora njamin yen gagasan kasebut bener. Adoh
saka iku. Nanging sanajan iku dudu syarat sing cukup, iku syarat sing perlu."

Nulis dokumen dudu tumindak formalitas, lan njaluk wong nulis dokumen babagan
samubarang dudu paukuman utawa mekanisme kanggo ngendhaleni. Nulis dokumen iku cara
kanggo:

* nemokake syarat lan anggepan, lan

* nyetir kecethan nalar sing asale saka syarat lan anggepan kasebut.

Tanpa langkah iki, piranti lunak kita meh ora duwe pangarep-arep kanggo ngasilake asil sing kita
karepake ing jangka dawa.

Elinga yen dokumen ora kudu awujud prosa – ing sawetara
kasus, format sing bener kanggo dokumen bisa awujud usulan spesifikasi API kanthi dhaptar
poin watesan, prinsip, utawa syarat. Tujuwan dokumen yaiku mujudake
pamikiran panjenengan lan nuduhake marang wong liya.

Minangka pamikiran pungkasan, ora saben wong kudu nulis dokumen ing kene. Sawetara wong mung pengin
nglakokake, lan ana akeh papan kanggo iku uga – nanging yen panjenengan mung pengin
nglakokake, panjenengan bakal nglakokake rencana, arsitektur, utawa implementasi sing
digambarake ing dokumene wong liya. Domain kita kerumitan banget, lan ambisi kita
gedhe banget kanggo mbangun piranti lunak sakkarepe.
