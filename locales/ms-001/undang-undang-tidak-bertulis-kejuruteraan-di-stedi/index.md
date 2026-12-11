# Undang-undang tidak bertulis kejuruteraan di Stedi

Dokumen ini merakamkan tiang seri budaya kejuruteraan Stedi. Akibat mengikuti
rangka kerja ini, pembangunan produk kadangkala boleh terhenti sama sekali.
Kerja itu sendiri mungkin menjemukan dan mengecewakan. Kemajuan mungkin
mengambil masa berlipat kali ganda berbanding kaedah lain.

Kesan ini jangka pendek, tidak material dan akhirnya tidak relevan. Rangka
kerja ini selaras dengan cita-cita jangka panjang kami; tiada yang lebih penting
daripada mengekalkan standard tinggi merentas dimensi ini.

Itulah beza antara prinsip dan keutamaan: prinsip ialah apa yang anda lakukan
tanpa mengira kos – yang lain semuanya sekadar keutamaan.

### Pegangan utama

* Minimumkan kerja operasi remeh jangka panjang.

* Hapuskan pembaziran.

### Amalan

Amalan berikut mewakili jangkaan minimum bagi semua pasukan:

* Keselamatan ialah tugas sifar.

  * Tiada yang lebih penting daripada melindungi sistem kami.

* Utamakan tugas siap sedia.

  * Laksanakan amaran dan penggera yang teliti serta pragmatik.

  * Garis dasar bagi amaran dan penggera dijangka sifar.

  * Utamakan kerja mengurangkan punca panggilan kecemasan melebihi segalanya
    kecuali keselamatan.

* Takrifkan semua infrastruktur sebagai kod.

  * Takrifkan semua infrastruktur produksi sebagai kod, dari saluran paip
    binaan dan penggunaan hingga papan pemuka operasi.

  * Automasikan kemas kini kebergantungan dan penggunaan ke produksi.

  * Pastikan semua kebergantungan terkini merentas semua repositori yang tidak
    diarkibkan.

  * Kebergantungan boleh dikemas kini satu persatu atau berkelompok, serta-merta
    atau dengan sedikit kelewatan (demi keselamatan atau kemudahan), tetapi
    prosesnya mesti diautomasikan.

* Siasat metrik perkhidmatan, masa binaan dan kos infrastruktur.

  * Semak metrik perkhidmatan, masa binaan dan kos infrastruktur (kedua-dua
    setiap permintaan dan jumlah perbelanjaan).

  * Matlamatnya bukan meminimumkan metrik ini secara ketat melalui pelaburan
    tanpa had dengan pulangan yang makin berkurang, tetapi menonjolkan
    kecacatan konfigurasi atau pelaksanaan yang menyebabkan pembaziran tidak
    perlu.

* Tarik kesakitan ke hadapan.

  * Apabila masa depan sesuatu perkhidmatan terjamin (iaitu apabila ia mencapai
    atau akan mencapai GA), kedepankan masalah teknikal yang makin sukar dari
    semasa ke semasa (cth. perubahan tidak serasi ke belakang; kelemahan seni
    bina utama).

### Amalan untuk amalan

'Usaha terbaik' tidak berkesan – jika 'usaha terbaik' sudah cukup, segalanya
tentu sudah tersedia!

Sebaliknya, laksanakan mekanisme penambahbaikan berterusan – secara umumnya:
kawalan pencegahan dan/atau kawalan pengesanan di mana boleh, dengan proses
analisis punca akar bagi sebarang pengecualian.

## Pemilihan komponen

Dalam melawan entropi, kami menggunakan rangka keutamaan berikut bagi jenis
komponen:

* Primitif terurus, 'tanpa pelayan'.

  * Guna primitif terurus tanpa pelayan (ditakrifkan sebagai 'harga berasaskan
    penggunaan dengan sedikit atau tiada perancangan kapasiti') di mana boleh,
    walaupun dengan mengorbankan fungsi.

  * Dalam pilihan perkhidmatan terurus itu, guna primitif peringkat tertinggi
    yang sesuai dengan kes penggunaan.

* Pustaka sumber terbuka dan piawaian terbuka.

  * Jika tiada perkhidmatan terurus yang sesuai, guna pustaka sumber terbuka dan
    terima pakai piawaian terbuka di mana boleh.

* Kod dan format kami sendiri.

  * Apabila semua pilihan lain habis, kami bina sendiri.

### Rangka pemilihan sumber komponen

* Optimumkan set komponen yang padu dan bukan memilih pilihan terbaik dalam
  kelasnya, walaupun ada alternatif lebih menarik atau popular.

* Apabila memilih set komponen, laburkan dalam ekosistem yang terus berganda,
  dibina oleh organisasi berkelajuan tinggi yang sefalsafah dengan Stedi.
  Ekosistem semasa termasuk AWS (infrastruktur) dan GitHub (kawalan sumber,
  binaan dan penggunaan).

* Perkenalkan ekosistem baharu pada sempadan yang jelas (cth. GitHub untuk
  kawalan sumber, binaan dan penggunaan kod; AWS untuk menjalankan kod),
  bukan di tengah sistem. Contohnya, kami tidak akan menggunakan pangkalan data
  yang dihoskan di PlanetScale dalam bahagian belakang yang selebihnya AWS.

## Pemfaktoran semula

Kami sering mengenal pasti cara lebih sesuai membina sesuatu (iaitu lebih sesuai
mengikut rangka di atas) selepas bermula, atau selepas siap. Contohnya, kami
mungkin bermula dengan menulis kod sendiri, kemudian menyedari bahawa apa yang
ditulis serupa dengan pustaka sumber terbuka.

Apabila pemfaktoran semula itu:

* akan menjadi lebih mudah dari semasa ke semasa, kami tunggu sehingga mudah.

* akan menjadi lebih sukar dari semasa ke semasa, kami lakukannya tanpa
  berlengah.

Secara amnya, rangka apabila mempertimbangkan pemfaktoran semula ialah bertanya:
jika kami bermula semula hari ini dengan semua yang diketahui sekarang, adakah
kami akan membinanya dengan cara baharu yang dipertimbangkan? Jika ya, adakah ia
menjadi lebih mudah atau sukar dari semasa ke semasa? Jika anda akan membinanya
dengan cara baharu dan ia akan menjadi lebih sukar, lakukannya sekarang.

Walau begitu, migrasi sisi berskala besar (angkat dan alih yang menghasilkan
pengalaman pelanggan setara dari segi fungsi) amat mahal. Kami cuba
mengelakkannya apabila boleh.


## Komunikasi


### Membincangkan tukar ganti

Seperti semua pendekatan membina perisian, pendekatan Stedi datang dengan banyak
tukar ganti – termasuk, tetapi sudah tentu tidak terhad kepada:

* Perkhidmatan terurus, pustaka sumber terbuka dan piawaian terbuka sering
  mempunyai lengkung pembelajaran curam dan dokumentasi lemah; ia selalunya
  tidak fleksibel dan kurang fungsi.

* Perkhidmatan terurus lebih sukar diuji, lebih lambat diulang-baiki dan lebih
  sukar didiagnosis; ia mahal dan peta jalannya tidak boleh dijangka.

* Menyelenggara infrastruktur sebagai kod menjemukan dan menyakitkan.

* Kemas kini kebergantungan automatik mengganggu dan mudah ralat.

Tukar ganti yang sama akan muncul berkali-kali; menyenaraikannya di setiap
persimpangan mengganggu dan melemahkan semangat. Sebaliknya, tumpukan
perbincangan pada cara mengurangkannya. Contohnya:

* "Memandangkan perkhidmatan terurus ini sukar diuji unit. Mari rangka pelan
  cara kita boleh menghantar dengan yakin."

* "Oleh sebab gelung maklum balas penggunaan awan lebih lambat daripada
  pembangunan setempat, kita patut melabur dalam alatan untuk mempercepatkannya."

* "Dokumentasi pustaka AWS ini jarang dan lapuk, jadi mari pastikan kita
  menyumbang semula awal dan kerap sebelum kehilangan konteks."

* "Perkhidmatan AWS ini tidak menyokong ciri yang kita mahu kemudian, jadi mari
  jadualkan mesyuarat dengan PM AWS untuk melihat sama ada ia dalam peta jalan
  mereka sebelum membinanya sendiri."

### Membincangkan halangan

Teknologi berkembang pesat. Semua ciri dan fungsi yang kita guna hari ini tidak
wujud pada suatu ketika; ciri yang tidak wujud hari ini mungkin wujud esok.
Paling penting, ciri yang anda fikir tidak wujud hari ini mungkin sudah wujud.

Apabila menemui halangan atau jalan yang nampak buntu – contohnya apabila nampak
sesuatu perkhidmatan terurus atau pustaka tidak dapat melakukan sesuatu –
bezakan antara apabila anda telah menentukan secara muktamad bahawa sesuatu
tidak disokong, dengan apabila anda kehabisan idea tetapi belum membuktikan
secara muktamad ia mustahil.

Dengan kata lain: 'ketiadaan bukti' bukan 'bukti ketiadaan.' Penentuan palsu
tentang kemustahilan amat mahal bagi kami, terutama kerana penentuan palsu di
satu sudut Stedi merebak ke seluruh Stedi.

Sesuatu adalah muktamad apabila anda boleh memberikan pautan kepada dokumentasi
sumber yang mengesahkan ia mustahil.

* Boleh diterima: "Lambda tidak boleh berjalan lebih 15 minit – lihat
  dokumentasi: Function timeout – 900 seconds (15 minutes)."

* Tidak boleh diterima: "X-ray tidak menyokong jejak rentas akaun [tiada
  rujukan]."

Apabila anda telah mencuba beberapa perkara tetapi tidak berjaya, itu tidak
muktamad.

* Boleh diterima: "Saya belum dapat mengunci sumber AWS ini melalui peranan
  berskop penyewa. Ini yang telah saya cuba…"

* Tidak boleh diterima: "Akses IAM berskop penyewa tidak akan berfungsi untuk
  ini."

Jika anda telah mencuba beberapa perkara dan tidak berjaya, siarkan di suatu
tempat: "Saya belum dapat menjadikan ini berfungsi, dan saya kehabisan idea/masa.
Ini yang telah saya cuba…" Cara terpantas hilang kredibiliti di sini ialah
mengisytiharkan secara palsu dan penuh autoriti bahawa sesuatu mustahil tanpa
melakukan kerja menyokongnya.

Sebaliknya, jika anda melihat sesuatu diisytiharkan mustahil tanpa dokumentasi
sokongan, mintalah dokumentasinya. Jika anda melihat ini berlaku dan tidak
meminta kerja sokongan, anda telah merendahkan standard ketelitian teknikal kita.

###     Komunikasi bertulis

Standard kami "Tuliskan perkara penting" tidak bermaksud "rekodkan tindakan yang
telah diambil."

Fungsi paling penting penulisan ialah sebagai alat berfikir. Maka penulisan
patut hampir selalu mendahului tindakan, terutama dalam pembangunan perisian.

Paul Graham menjelaskannya dengan baik dalam sebuah esei yang petikannya saya
ambil di bawah:

"Menulis tentang sesuatu, walaupun perkara yang anda tahu dengan baik, biasanya
menunjukkan anda tidak mengetahuinya sebaik yang disangka. Meletakkan idea dalam
kata-kata ialah ujian yang berat.

Sebaik anda menerbitkan sesuatu, lazimnya dianggap apa yang ditulis ialah apa
yang difikirkan sebelum menulisnya. Itulah idea anda, dan kini anda telah
menyatakannya. Tetapi anda tahu itu tidak benar.

Bukan sekadar terpaksa mengikat idea kepada perkataan tertentu yang menjadikan
penulisan begitu menuntut. Ujian sebenar ialah membaca apa yang anda tulis. Anda
perlu berpura-pura menjadi pembaca neutral yang tidak tahu apa-apa dalam kepala
anda, hanya apa yang anda tulis.

Mungkin wujud orang yang fikirannya terbentuk begitu sempurna hingga mengalir
terus menjadi kata-kata. Tetapi saya tidak pernah mengenali sesiapa yang boleh
berbuat begini, dan jika bertemu seseorang yang mendakwa boleh, ia seolah-olah
bukti keterbatasan mereka dan bukan kebolehan. Malah ini klise dalam filem: lelaki
yang mendakwa mempunyai rancangan melakukan sesuatu yang sukar, dan apabila
disoal lanjut, menepuk kepala lalu berkata "Semuanya ada di sini." Semua penonton
tahu maksudnya. Paling baik, rancangan itu kabur dan tidak lengkap. Sangat
mungkin ada kecacatan yang belum ditemui yang membatalkannya sama sekali.

Dalam domain yang ditakrifkan dengan tepat, boleh membentuk idea lengkap dalam
kepala. Contohnya, orang boleh bermain catur dalam kepala. Dan ahli matematik
boleh membuat sedikit matematik dalam kepala, walaupun nampaknya tidak yakin
tentang bukti yang melebihi panjang tertentu sehingga menulisnya. Tetapi ini
nampaknya hanya boleh bagi idea yang dapat diungkapkan dalam bahasa formal.

Sebab saya begitu lama menegakkan perkara yang agak jelas ini ialah ia membawa
kepada satu lagi yang akan mengejutkan ramai. Jika menulis idea sentiasa
menjadikannya lebih tepat dan lengkap, maka tiada sesiapa yang belum menulis
tentang sesuatu topik mempunyai idea yang terbentuk sepenuhnya tentangnya. Dan
orang yang tidak pernah menulis tiada idea terbentuk sepenuhnya tentang apa-apa
yang bukan remeh.

Bagi mereka rasanya ada, terutama jika tidak biasa memeriksa pemikiran sendiri
secara kritis. Idea boleh terasa lengkap. Hanya apabila cuba meletakkannya dalam
kata-kata barulah mendapati tidak. Jadi jika anda tidak pernah menundukkan idea
kepada ujian itu, anda bukan sahaja tidak akan pernah mempunyai idea terbentuk
sepenuhnya, malah tidak menyedarinya.

Meletakkan idea dalam kata-kata sudah tentu bukan jaminan ia betul. Jauh sekali.
Tetapi walaupun bukan syarat mencukupi, ia syarat perlu."

Menulis dokumen bukan isyarat sambil lewa, dan meminta seseorang menulis dokumen
tentang sesuatu bukan hukuman atau mekanisme kawalan. Menulis dokumen ialah cara:

* memunculkan keperluan dan andaian, serta

* mendorong kejelasan taakulan yang berpunca daripada keperluan dan andaian itu.

Tanpa langkah ini, perisian kita sedikit harapan menyampaikan hasil yang
dimahukan dalam jangka panjang.

Ambil perhatian bahawa dokumen tidak semestinya berbentuk prosa – dalam sesetengah
kes, format yang betul mungkin spesifikasi API cadangan dengan senarai bertitik
kekangan, prinsip atau keperluan. Matlamat dokumen ialah mengkonkritkan pemikiran
anda dan berkongsinya dengan orang lain.

Akhirnya, tidak semua orang perlu menulis dokumen di sini. Sesetengah orang
cuma mahu melaksanakan, dan ada banyak ruang untuk itu juga – tetapi jika anda
cuma mahu melaksanakan, anda akan melaksanakan pelan, seni bina atau pelaksanaan
yang diterangkan dalam dokumen orang lain. Domain kami terlalu kompleks dan
cita-cita kami terlalu besar untuk membina perisian sesuka hati.
