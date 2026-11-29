# Hukum tak tertulis rekayasa di Stedi

Dokumen ini merangkum pilar-pilar budaya rekayasa Stedi. Akibat mengikuti kerangka ini, pengembangan produk kadang bisa terhenti mendadak. Pekerjaannya sendiri bisa membosankan dan membuat frustrasi. Kemajuan bisa memakan waktu berkali-kali lipat dibanding memakai metode lain.

Dampak ini bersifat jangka pendek, tidak material, dan pada akhirnya tidak relevan. Kerangka ini selaras dengan ambisi jangka panjang kami; tidak ada yang lebih penting daripada menjaga standar tinggi di dimensi-dimensi ini.

Itulah perbedaan antara prinsip dan preferensi: prinsip adalah apa yang Anda lakukan berapa pun biayanya; selain itu hanyalah preferensi.

### Keyakinan utama

* Minimalkan kerja operasional yang melelahkan dalam jangka panjang.

* Hilangkan pemborosan.

### Praktik

Praktik berikut adalah harapan minimum bagi semua tim:

* Keamanan adalah pekerjaan nomor nol.

  * Tidak ada yang lebih penting daripada mengamankan sistem kita.

* Prioritaskan tugas siaga.

  * Terapkan peringatan dan alarm yang menyeluruh dan pragmatis.

  * Garis dasar peringatan dan alarm diharapkan nol.

  * Prioritaskan pekerjaan untuk mengatasi penyebab panggilan darurat di atas segalanya kecuali keamanan.

* Definisikan seluruh infrastruktur sebagai kode.

  * Definisikan seluruh infrastruktur produksi sebagai kode, mulai dari pipeline build dan peluncuran hingga dasbor operasional.

  * Otomatiskan pembaruan dependensi dan peluncuran ke produksi.

  * Jaga semua dependensi tetap mutakhir di semua repositori yang tidak diarsipkan.

  * Dependensi dapat diperbarui satu per satu atau sekaligus, secara langsung atau dengan sedikit jeda (demi keamanan atau kemudahan), tetapi prosesnya harus otomatis.

* Selidiki metrik layanan, waktu build, dan biaya infrastruktur.

  * Tinjau metrik layanan, waktu build, dan biaya infrastruktur (baik per permintaan maupun total pengeluaran).

  * Tujuannya bukan menekan metrik ini sekecil-kecilnya lewat investasi tanpa batas yang hasilnya makin menurun, melainkan menemukan kelemahan konfigurasi atau implementasi yang menyebabkan pemborosan yang tidak perlu.

* Majukan rasa sakitnya.

  * Ketika masa depan sebuah layanan sudah terjamin (yaitu, ketika layanan mencapai atau akan segera mencapai ketersediaan umum, GA), majukan penanganan masalah teknis yang makin sulit seiring waktu (mis., perubahan yang tidak kompatibel dengan versi sebelumnya; kekurangan arsitektur yang besar).

### Praktik untuk praktik

"Upaya terbaik" itu tidak efektif: jika "upaya terbaik" sudah cukup, semuanya pasti sudah beres!

Sebagai gantinya, terapkan mekanisme perbaikan berkelanjutan: umumnya kontrol pencegahan dan/atau kontrol pendeteksian di mana pun memungkinkan, dengan proses analisis akar masalah untuk setiap pengecualian.

## Pemilihan komponen

Dalam perlawanan terhadap entropi, kami memakai kerangka prioritas berikut untuk jenis komponen:

* Primitif terkelola tanpa server ("serverless").

  * Gunakan primitif terkelola tanpa server (didefinisikan sebagai "harga berdasarkan pemakaian dengan sedikit atau tanpa perencanaan kapasitas") di mana pun memungkinkan, bahkan dengan mengorbankan fungsionalitas.

  * Dalam pilihan layanan terkelola itu, gunakan primitif tingkat tertinggi yang sesuai untuk kasus penggunaan tertentu.

* Pustaka sumber terbuka dan standar terbuka.

  * Jika tidak ada layanan terkelola yang sesuai, gunakan pustaka sumber terbuka dan adopsi standar terbuka di mana pun memungkinkan.

* Kode dan format kami sendiri.

  * Jika semua pilihan lain sudah habis, kami membangunnya sendiri.

### Kerangka pemilihan sumber komponen

* Optimalkan untuk sekumpulan komponen yang padu alih-alih memilih yang terbaik di setiap kelas, bahkan ketika ada alternatif yang lebih menarik atau populer.

* Saat memilih sekumpulan komponen, berinvestasilah pada ekosistem yang terus bertumbuh, yang dibangun oleh organisasi berkecepatan tinggi yang selaras secara filosofis dengan Stedi. Ekosistem saat ini mencakup AWS (infrastruktur) dan GitHub (kontrol sumber, build, dan peluncuran).

* Perkenalkan ekosistem baru di batas yang jelas (mis., GitHub untuk kontrol sumber, build, dan peluncuran kode; AWS untuk menjalankan kode), bukan di tengah-tengah sebuah sistem. Misalnya, kami tidak akan memakai basis data yang dihosting di PlanetScale dalam backend yang selebihnya sepenuhnya AWS.

## Refaktor

Kami sering menemukan cara yang lebih sesuai untuk membangun sesuatu (yaitu, lebih sesuai menurut kerangka di atas) setelah kami mulai, atau setelah kami selesai. Misalnya, kami mungkin mulai dengan menulis kode sendiri, lalu belakangan menyadari bahwa yang kami tulis mirip dengan suatu pustaka sumber terbuka.

Ketika refaktor:

* akan makin mudah seiring waktu, kami akan menunggu sampai lebih mudah.

* akan makin sulit seiring waktu, kami akan mengerjakannya tanpa menunda.

Secara umum, kerangka saat mempertimbangkan refaktor adalah bertanya: jika hari ini kita memulai dari awal dengan semua yang kita ketahui sekarang, apakah kita akan membangunnya dengan cara baru yang sedang kita pertimbangkan ini? Jika ya, apakah akan makin mudah atau makin sulit seiring waktu? Jika Anda akan membangunnya dengan cara baru dan itu akan makin sulit seiring waktu, kerjakan sekarang.

Meski begitu, migrasi lateral skala besar (memindahkan apa adanya dengan hasil pengalaman pelanggan yang setara secara fungsional) sangat mahal. Kami berusaha menghindarinya bila memungkinkan.


## Komunikasi


### Membahas kompromi

Seperti semua pendekatan membangun perangkat lunak, pendekatan Stedi datang dengan banyak kompromi, termasuk tetapi tentu tidak terbatas pada:

* Layanan terkelola, pustaka sumber terbuka, dan standar terbuka sering memiliki kurva belajar yang curam dan dokumentasi yang buruk; sering kali kaku dan kurang fungsionalitas.

* Layanan terkelola lebih sulit diuji, lebih lambat untuk iterasi, dan lebih sulit didiagnosis; harganya mahal dan peta jalannya sulit diprediksi.

* Memelihara infrastruktur sebagai kode itu membosankan dan menyakitkan.

* Pembaruan dependensi otomatis mengganggu dan rawan kesalahan.

Kompromi yang sama ini akan muncul berulang kali; menyebutkannya di setiap kesempatan itu mengganggu dan melemahkan semangat. Sebagai gantinya, fokuskan diskusi pada mitigasi. Misalnya:

* "Mengingat layanan terkelola ini akan sulit diuji unit, mari kita susun rencana agar kita bisa merilis dengan percaya diri."

* "Karena siklus umpan balik peluncuran di cloud lebih lambat daripada pengembangan lokal, kita sebaiknya berinvestasi pada alat yang mempercepatnya."

* "Dokumentasi pustaka AWS ini minim dan usang, jadi mari pastikan kita berkontribusi balik sejak awal dan sesering mungkin sebelum kita kehilangan konteks."

* "Layanan AWS ini tidak mendukung fitur yang akan kita butuhkan nanti, jadi mari jadwalkan rapat dengan PM AWS untuk melihat apakah fitur itu ada di peta jalan mereka sebelum kita membangunnya sendiri."

### Membahas hambatan

Teknologi berkembang pesat. Semua fitur dan fungsionalitas yang kita pakai hari ini dulu pernah tidak ada; fitur dan fungsionalitas yang tidak ada hari ini mungkin ada besok. Yang terpenting, fitur dan fungsionalitas yang Anda kira tidak ada hari ini mungkin sudah ada.

Saat menghadapi hambatan atau jalan buntu yang tampak (misalnya, ketika tampaknya suatu layanan terkelola atau pustaka tidak mampu melakukan sesuatu), bedakan antara saat Anda telah memastikan secara definitif bahwa sesuatu tidak didukung, dengan saat Anda sudah kehabisan ide tetapi belum membuktikan secara definitif bahwa hal itu tidak mungkin.

Dengan kata lain: "tidak adanya bukti" bukan "bukti ketiadaan". Kesimpulan keliru tentang ketidakmungkinan sangat mahal bagi kami, terutama karena kesimpulan keliru di satu sudut Stedi menyebar ke seluruh Stedi.

Sesuatu bersifat definitif ketika Anda dapat memberikan tautan ke dokumentasi sumber yang memastikan bahwa hal itu tidak mungkin.

* Dapat diterima: "Sebuah Lambda tidak bisa berjalan lebih dari 15 menit; lihat dokumentasi: Batas waktu fungsi – 900 detik (15 menit)."

* Tidak dapat diterima: "X-Ray tidak mendukung jejak lintas akun [tanpa rujukan]."

Ketika Anda sudah mencoba sejumlah hal tetapi belum berhasil, itu belum definitif.

* Dapat diterima: "Saya belum berhasil mengunci sumber daya AWS ini lewat peran berlingkup penyewa. Inilah yang sudah saya coba…"

* Tidak dapat diterima: "Akses IAM berlingkup penyewa tidak akan berhasil untuk ini."

Jika Anda sudah mencoba sejumlah hal dan belum berhasil membuat sesuatu berfungsi, unggah di suatu tempat: "Saya belum berhasil membuat ini berfungsi, dan ide/waktu saya mulai habis. Inilah yang sudah saya coba…" Cara tercepat kehilangan kredibilitas di sini adalah menyatakan secara keliru dan dengan yakin bahwa sesuatu tidak mungkin tanpa melakukan pekerjaan yang mendukungnya.

Sebaliknya, jika Anda melihat sesuatu dinyatakan mustahil tanpa dokumentasi pendukung, mintalah dokumentasinya. Jika Anda melihat hal ini terjadi dan tidak meminta bukti pendukungnya, Anda telah menurunkan standar ketelitian teknis kita.

### Komunikasi tertulis

Standar kami "Tuliskan hal-hal penting" tidak berarti "catat tindakan yang sudah diambil".

Fungsi terpenting menulis adalah sebagai alat berpikir. Artinya, menulis hampir selalu harus mendahului tindakan, terutama dalam pengembangan perangkat lunak.

Paul Graham menjelaskan hal ini dengan baik dalam sebuah esai yang kutipannya saya sertakan di bawah:

"Menulis tentang sesuatu, bahkan sesuatu yang Anda kuasai dengan baik, biasanya menunjukkan kepada Anda bahwa Anda tidak memahaminya sebaik yang Anda kira. Menuangkan gagasan ke dalam kata-kata adalah ujian yang berat.

Begitu Anda menerbitkan sesuatu, kebiasaannya adalah menganggap apa pun yang Anda tulis adalah apa yang Anda pikirkan sebelum menulisnya. Itulah gagasan Anda, dan sekarang Anda telah mengungkapkannya. Tetapi Anda tahu itu tidak benar.

Bukan hanya keharusan mengikat gagasan pada kata-kata tertentu yang membuat menulis begitu menuntut. Ujian sesungguhnya adalah membaca apa yang telah Anda tulis. Anda harus berpura-pura menjadi pembaca netral yang tidak tahu apa pun tentang isi kepala Anda, hanya apa yang Anda tulis.

Mungkin ada orang yang pikirannya terbentuk begitu sempurna sehingga langsung mengalir menjadi kata-kata. Tetapi saya belum pernah mengenal orang yang bisa melakukan ini, dan jika saya bertemu seseorang yang mengaku bisa, itu lebih tampak sebagai bukti keterbatasannya daripada kemampuannya. Memang, ini klise dalam film: orang yang mengaku punya rencana untuk melakukan hal sulit, dan ketika ditanya lebih lanjut, mengetuk kepalanya dan berkata 'Semuanya ada di sini.' Semua penonton tahu apa artinya. Paling-paling rencananya samar dan tidak lengkap. Sangat mungkin ada cacat tersembunyi yang membuatnya sama sekali tidak berlaku.

Dalam bidang yang didefinisikan dengan tepat, mungkin saja membentuk gagasan lengkap di kepala. Orang bisa bermain catur di kepala, misalnya. Dan matematikawan bisa mengerjakan sejumlah matematika di kepala, meskipun tampaknya mereka tidak merasa yakin akan sebuah pembuktian yang melebihi panjang tertentu sampai mereka menuliskannya. Tetapi ini tampaknya hanya mungkin untuk gagasan yang dapat Anda ungkapkan dalam bahasa formal.

Alasan saya menghabiskan begitu banyak waktu menegaskan poin yang cukup jelas ini adalah karena poin ini mengarah ke poin lain yang akan mengejutkan banyak orang. Jika menuliskan gagasan selalu membuatnya lebih tepat dan lebih lengkap, maka tidak seorang pun yang belum menulis tentang suatu topik memiliki gagasan yang terbentuk sepenuhnya tentang topik itu. Dan orang yang tidak pernah menulis tidak memiliki gagasan yang terbentuk sepenuhnya tentang hal apa pun yang tidak remeh.

Bagi mereka terasa seolah-olah mereka memilikinya, terutama jika mereka tidak terbiasa memeriksa pemikiran sendiri secara kritis. Gagasan bisa terasa lengkap. Hanya ketika Anda mencoba menuangkannya ke dalam kata-kata Anda menemukan bahwa gagasan itu belum lengkap. Jadi jika Anda tidak pernah menguji gagasan Anda dengan cara itu, Anda tidak hanya tidak akan pernah memiliki gagasan yang terbentuk sepenuhnya, tetapi juga tidak akan pernah menyadarinya.

Menuangkan gagasan ke dalam kata-kata tentu tidak menjamin gagasan itu benar. Jauh dari itu. Tetapi meskipun bukan syarat yang cukup, itu adalah syarat yang perlu."

Menulis dokumen bukan sekadar formalitas, dan meminta seseorang menulis dokumen tentang sesuatu bukan hukuman atau mekanisme kendali. Menulis dokumen adalah cara untuk:

* memunculkan kebutuhan dan asumsi, dan

* mendorong kejelasan penalaran yang berangkat dari kebutuhan dan asumsi itu.

Tanpa langkah ini, perangkat lunak kita hampir tidak punya harapan memberikan hasil yang kita inginkan dalam jangka panjang.

Perlu dicatat bahwa dokumen tidak harus berbentuk prosa; dalam beberapa kasus, format yang tepat untuk sebuah dokumen bisa berupa usulan spesifikasi API dengan daftar butir berisi batasan, prinsip, atau kebutuhan. Tujuan dokumen adalah mewujudkan pemikiran Anda dan membagikannya kepada orang lain.

Sebagai pemikiran terakhir, tidak semua orang di sini harus menulis dokumen. Sebagian orang hanya ingin mengeksekusi, dan ada banyak ruang untuk itu juga, tetapi jika Anda hanya ingin mengeksekusi, Anda akan mengeksekusi rencana, arsitektur, atau implementasi yang dijelaskan dalam dokumen orang lain. Domain kita terlalu kompleks, dan ambisi kita terlalu besar, untuk membangun perangkat lunak secara asal-asalan.
