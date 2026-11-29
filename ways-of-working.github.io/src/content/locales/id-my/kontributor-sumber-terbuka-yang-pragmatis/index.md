# Kontributor Sumber Terbuka yang Pragmatis

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Dikutip dan disunting agar lebih fokus.

Daftar isi:

* Langkah 0: Bicaralah dengan bagian hukum
* Langkah 1: Kenali medannya
* Langkah 2: Dapatkan dukungan pengelola
* Langkah 3: Kerjakan pekerjaannya
* Langkah 4: Kerjakan pekerjaan lainnya
* Langkah 5: Garis akhir
* Langkah 6: Tuntaskan

Kadang saya merasa para pemrogram bergaji enggan memperbaiki atau memperluas kode sumber terbuka karena kombinasi beberapa hal berikut:

* Mereka tidak menganggapnya sebagai bagian dari pekerjaan mereka.

* Pemberi kerja mereka tidak menganggapnya sebagai bagian dari pekerjaan mereka, dan/atau tidak memiliki infrastruktur hukum dan kemauan yang diperlukan.

* Mereka pernah frustrasi karena permintaan patch yang ditolak atau diabaikan.

* Mereka khawatir tentang waktu yang dibutuhkan untuk seluruh proses.

Ini adalah hambatan yang dapat dipahami, dan saya ingin meruntuhkannya. Secara lebih luas, saya punya dua tujuan untuk panduan ini.

Pertama, saya berharap mendorong pemeliharaan pengetahuan bersama yang diwakili perangkat lunak sumber terbuka. Terutama jika Anda bekerja di lingkungan berskala besar atau termasuk pengguna awal teknologi baru yang menjanjikan, Anda punya peluang besar untuk menemukan masalah dan bidang yang perlu diperbaiki yang dapat bermanfaat bagi semua orang.

Kedua, saya ingin menyediakan buku panduan tentang cara melakukan pekerjaan ini dengan berhasil, serta menetapkan harapan tentang apa yang dapat Anda harapkan dan apa yang akan diharapkan dari Anda. Selama bertahun-tahun saya berkontribusi pada banyak proyek, umumnya mengikuti pola menemukan kode yang menyelesaikan 95% masalah saya lalu mengontribusikan kembali 5% sisanya. Saya juga pernah bekerja lebih mendalam di satu komunitas sumber terbuka, OpenStack, tempat kontribusi publik dan koordinasi terdistribusi adalah hal yang biasa.


## Langkah 0: Bicaralah dengan bagian hukum

**Sebelum melakukan apa pun, dapatkan persetujuan dari bagian hukum Anda.** Bahkan jika Anda berkontribusi pada proyek yang tidak memiliki Contributor License Agreement (CLA), Anda wajib memastikan bahwa Anda tidak menambah risiko bagi perusahaan atau diri Anda sendiri. Idealnya, percakapan ini menghasilkan persetujuan untuk menandatangani CLA yang telah ditinjau; CLA perusahaan (CCLA), jika didukung proyek, dapat memungkinkan anggota baru tim Anda mengurus lisensi secara mandiri, dan jauh lebih tahan lama daripada CLA perorangan yang terikat pada satu karyawan.

Ini bisa menjadi perjuangan yang agak berat, tetapi menurut pengalaman saya ini terutama soal waktu. Anda mungkin perlu sedikit kesabaran untuk menjelaskan kepada semua pemangku kepentingan alasan bisnis untuk berkontribusi kembali ke sumber terbuka, serta risiko yang mungkin ada. Saya biasanya mengandalkan argumen berikut:

* Saat ini kita memakai sistem sumber terbuka X, dan sistem itu memberi nilai bisnis melalui kemampuan dan efisiensi biayanya, yaitu biasanya gratis, "seperti bir gratis".

* Namun, sistem itu tidak dapat menangani suatu kasus penggunaan bisnis baru tanpa modifikasi.

* Upaya modifikasinya kecil dibandingkan dengan mengakali keterbatasan itu.

* Kita tidak perlu dan tidak akan membuka kode milik perusahaan.

* Menyesuaikan kode secara privat (membuat fork) menambah beban pemeliharaan jangka panjang dan menambah risiko. Kemungkinan besar X akan berubah di masa depan dengan cara yang menuntut pengerjaan ulang besar atas penyesuaian kita sehingga menghalangi kita melakukan pembaruan keamanan.

* Menyesuaikan kode secara publik mengurangi risiko ini dan (terutama jika X terkenal di industri) bahkan dapat membantu menarik talenta baru dengan meningkatkan visibilitas perusahaan.

* Karena itu, berkontribusi pada X adalah demi kepentingan terbaik bisnis.

**Saya belum pernah melihat argumen ini gagal jika motivasinya cukup.** Tetapi saya yakin ada pengecualian. Satu hal yang perlu diingat: Anda tidak sedang memperjuangkan pelaksanaan pekerjaan itu atau memperkirakan komitmen waktu atau imbal hasil investasinya; Anda sedang memperjuangkan pilihan untuk melakukannya. Namun, Anda sebaiknya siap memberikan contoh konkret jenis kontribusi yang mungkin Anda buat.

## Langkah 1: Kenali medannya

**Saya melihat pengembang sering melewati langkah ini dan langsung mengirim patch.** Ini bisa membuat Anda dan para pengelola sama-sama frustrasi. Memeriksa sekilas proses kontribusi yang sudah ditetapkan dan menempatkan diri di posisi pengelola sering mencegah masalah ini.

**Seperti apa proses kontribusinya?** Apakah Anda perlu menandatangani CLA dulu? Apakah pull request diterima di repositori? Bisakah Anda menemukan contoh kontribusi dari luar? Bagaimana para pengelola menanggapi permintaan kontribusi itu? Adakah yang bisa Anda pelajari dari situ?

**Seberapa aktif para pengelola?** Apakah mereka meninjau patch setiap hari, atau tampaknya lebih jarang? Apakah Anda melihat pola dalam cara dan waktu mereka menanggapi pertanyaan? Apakah ada model pengelola bersama atau satu pemilik saja? Jika bersama, siapa yang tampaknya paling aktif belakangan ini?

**Berapa lama ini realistisnya?** Berapa jeda antara pull request dibuka dan digabungkan? Berapa bagian dari itu yang menunggu penulis patch dibandingkan menunggu umpan balik pengelola? Berapa banyak patch yang menurut Anda perlu dibuat, dan apakah harus dikerjakan berurutan? Dari sini, Anda biasanya bisa mendapat perkiraan kasar, tetapi saya juga punya pedoman praktis: perkirakan dua minggu sampai satu bulan agar perbaikan bug digabungkan, dan tiga bulan sampai satu tahun untuk pekerjaan fitur besar. Banyak hal bergantung pada seberapa besar perhatian yang Anda curahkan untuk mengawal prosesnya.

## Langkah 2: Dapatkan dukungan pengelola

**Untuk perubahan kecil, Anda biasanya bisa melewati langkah ini.** Tetapi jika Anda berencana membuat perubahan signifikan pada basis kode, meluangkan waktu di sini akan membuat seluruh proses jauh lebih lancar. Tujuan Anda adalah menemukan setidaknya satu pengelola yang akan membantu memperjuangkan perubahan Anda.

**Temui para pengelola di tempat mereka berada.** Apakah mereka punya kanal Slack untuk mengoordinasikan perubahan dan berbagi informasi? Rapat kelompok minat khusus (SIG) dua mingguan? Milis? Cari tahu cara komunikasi yang mereka sukai, lalu perkenalkan diri Anda. Ceritakan sedikit latar belakang tentang siapa Anda, mengapa Anda tertarik berkontribusi pada proyek, dan masalah apa yang ingin Anda selesaikan.

**Ikuti proses usulan formal.** Jika proyek memakai sistem usulan (mis., Kubernetes Enhancement Proposal [KEP]), pelajari cara mengajukan usulan. Anda bisa berbicara dengan pengelola sebelum membuat usulan, atau memberi tahu mereka setelah mengajukannya. Menurut saya "serah terima yang hangat" tetap penting di sini, yaitu benar-benar menghubungi pengelola secara langsung untuk memberi tahu bahwa Anda terbuka untuk berdiskusi dan serius memulai proses membuat kontribusi yang signifikan.

**Sepakati cakupannya dan simpan catatan tertulis.** Jika dalam percakapan dengan pengelola Anda mencapai kesepakatan tentang cakupan kontribusi Anda, dan yang penting, apa yang dapat dianggap di luar cakupan, pastikan Anda menuliskannya di suatu tempat yang publik. Ini dapat membantu memberi konteks bagi pengelola lain yang mungkin meninjau pekerjaan itu nanti. Umumnya, informasi ini juga sebaiknya ada di dokumen usulan, jika proses itu ada, tetapi catatan lain tetap berguna.

## Langkah 3: Kerjakan pekerjaannya

**Jangan takut membuat fork.** Sebagian orang ngeri mendengar kata "fork". Secara pribadi, saat mengerjakan kontribusi sumber terbuka, saya selalu membuat fork proyek, membuat patch di sana, dan memakai fork itu secara internal untuk sementara waktu. Anda sedang menimbang antara kecepatan pengiriman (langsung memanfaatkan patch Anda) dan beban pemeliharaan (membawa fork Anda melewati pembaruan); di tempat kerja saya, yang pertama biasanya lebih unggul, tergantung seberapa sering Anda berencana menarik perubahan dari upstream. Membuat fork secara internal juga memungkinkan Anda menguji perubahan di lingkungan nyata sebelum mengirim patch ke upstream. Saya sering menemukan bug dengan cara ini, atau dapat memperbaiki asumsi keliru tentang cara kerja sesuatu dalam praktik.

**Bekerjalah mundur dari hasil spesifik yang Anda inginkan.** Berusahalah menemukan mekanisme umum yang membantu mencapai hasil itu (dan mungkin hasil lain). Misalnya, dalam patch webpack lama ini, yang saya inginkan adalah cara untuk memasukkan SHA commit Git ke nama berkas yang dibangun webpack. Alih-alih membuat kode khusus untuk kasus ini, saya mengusulkan cara agar plugin dapat mendukung placeholder baru dalam pola nama berkas. Ini memungkinkan saya menangani kebutuhan saya dalam plugin terpisah, dan tampaknya berguna bagi orang lain selama bertahun-tahun.

**Tambahkan pengujian.** Jika Anda menemukan bug dalam sebuah kode, kemungkinan besar belum ada pengujian yang cukup baik untuk perilaku itu. Tambahkan pengujian yang gagal tanpa patch Anda dan berhasil dengan patch Anda. Jika Anda menambahkan fungsionalitas baru, pastikan cakupan pengujiannya baik. Pada akhirnya para pengelolalah yang akan menanggung bug dalam kode Anda, dan tugas Anda adalah mengurangi beban itu sebanyak mungkin. Kadang tidak tersedia infrastruktur pengujian yang memadai untuk menyatakan pengujian yang Anda butuhkan. Dalam hal itu, tanyakan pendapat pengelola tentang cara melanjutkan; sering kali mereka tidak keberatan dengan cakupan pengujian yang lebih rendah sementara mereka mencari solusi umum untuk menguji aspek kode itu.

**Jadikan setiap patch satu perubahan atomik.** Definisi "perubahan" di sini dapat ditafsirkan. Jika Anda bekerja secara intensif di proyek sumber terbuka dan sedang menerapkan fitur besar yang menyentuh banyak bagian kode, sebaiknya Anda memecah setiap bagian implementasi menjadi satu patch yang menyasar sebagian basis kode. Ini paling berhasil jika konteks pekerjaan Anda yang lebih luas sudah diketahui dan dilacak secara formal; tidak semua proyek memiliki infrastruktur ini. Saya suka membatasi cakupan patch untuk meminimalkan beban konteks bagi peninjau. Misalnya, saat mengerjakan fitur yang lebih besar, saya pertama-tama mengidentifikasi satu refaktor (yang cukup besar) yang akan memudahkan implementasi fitur. Saya mengirim satu patch untuk perubahan itu, lalu satu patch untuk implementasi fitur minimal.

**Jika perubahan atomik Anda masih besar, pecah menjadi commit-commit bertahap.** Pada contoh patch terakhir, saya memecahnya menjadi beberapa commit agar lebih mudah ditinjau dan alur pikirnya terlihat. Saya bisa saja memecah commit itu menjadi pull request terpisah, tetapi menurut saya beban kognitif (bagi peninjau) lebih ringan jika semuanya ada dalam satu pull request yang dapat dirujuk dan diiterasi. Anda selalu bisa memecahnya menjadi permintaan terpisah nanti jika commit Anda tersusun seperti ini.

**Jaga refaktor seminimal mungkin.** Anda mungkin tergoda untuk "merapikan" bagian lain kode yang tidak berkaitan langsung dengan kode Anda. Mungkin sulit, tetapi usahakan untuk tidak menuruti dorongan itu. Setiap refaktor yang tidak perlu, terutama yang menyangkut keterbacaan atau gaya kode, menambah pekerjaan peninjau dan mengaburkan pesan tentang apa yang sebenarnya ingin Anda capai dengan patch Anda. Kurangi refaktor hanya pada yang diperlukan agar perubahan Anda dimungkinkan. Nanti, Anda bisa kembali dan melakukan refaktor jika mau. Permintaan patch juga merupakan kesempatan baik untuk menanyakan kepada pengelola pendapat mereka tentang refaktor semacam itu di masa depan, sehingga Anda mendapat dukungan sejak awal.

**Pertahankan kompatibilitas dengan versi sebelumnya.** Proyek sumber terbuka dipakai secara luas dan Anda tidak dapat mengetahui semua cara proyek itu dipakai saat ini. Anda mungkin pernah dirugikan oleh pustaka yang mengubah perilaku bawaan atau API-nya tanpa menaikkan versi utama. Versi utama adalah langkah besar bagi basis kode sumber terbuka, dan jika Anda mengaitkan perubahan Anda dengan rilis yang memuat perubahan yang merusak kompatibilitas, waktu sampai perubahan Anda tersedia akan bertambah drastis. Karena itu, berusahalah memastikan apa pun yang Anda lakukan tidak merusak perilaku yang sudah ada.

## Langkah 4: Kerjakan pekerjaan lainnya

**Tulis dokumentasi yang baik.** Anda sebaiknya menulis dokumentasi untuk setiap kemampuan baru yang Anda tambahkan ke proyek. Kadang Anda perlu menambahkan bagian dokumentasi yang sepenuhnya baru! Saya rasa saya tidak perlu meyakinkan Anda tentang manfaat dokumentasi, dan betapa menjengkelkannya saat dokumentasi sangat kurang. Jika ini tugas yang sangat sulit bagi Anda, saya kira LLM sekarang cukup pandai menulis dokumentasi, dan bisa menjadi alat yang baik untuk merangkum cara kerja suatu fitur dalam format yang lebih mudah dicerna. Saya sendiri belum mencobanya dan masih menulis semua dokumentasi secara manual.

**Contoh juga merupakan dokumentasi.** Biasanya, dokumentasi teknis untuk kode sumber terbuka berjenis "referensi teknis". Namun, itu hanya satu jenis dokumentasi. Contoh menambahkan nuansa "cara melakukan", dan kadang menunjukkan memang lebih baik daripada menjelaskan. Jika Anda menambahkan fitur lain pada kode, Anda sebaiknya memberikan beberapa contoh cara memakainya.

## Langkah 5: Garis akhir

**Hubungi para pengelola secara proaktif.** Gunakan saluran dan koneksi yang Anda bangun di Langkah 2 jika perubahannya besar. Para pengelola mungkin ingin membahas perubahan Anda secara formal sebagai bagian dari proses mereka sendiri, dan memberi tahu bahwa patch Anda siap ditinjau dapat membantu mereka menentukan prioritasnya. Untuk perubahan yang lebih kecil, saya biasanya tidak melakukannya, karena menurut saya agak mengganggu jika mengingatkan pengelola tentang sesuatu yang pada dasarnya sudah mereka ketahui lewat permintaan patch itu sendiri.

**Tanyakan kabarnya secara sopan sesekali untuk meningkatkan visibilitas.** Jika saya kesulitan membuat orang melihat suatu permintaan patch, saya biasanya menunggu satu atau dua minggu lalu dengan ramah mengingatkan beberapa pengelola dan meminta mereka melihat patch itu, atau menanyakan apakah ada hal lain yang perlu saya lakukan. Jika itu belum berhasil, saya melakukannya lagi sekitar seminggu kemudian. Jika sudah lewat sebulan atau lebih, saya mulai lebih kreatif dan mencoba menghubungi mereka lewat saluran sosial publik lain yang sesuai. Selalu bersikap sopan, dan jangan sekali-kali memaksa; meskipun Anda merasa sedang membantu proyek, Anda juga menyita waktu dan perhatian para pengelola.

**Begitu Anda mendapat perhatian pengelola, segera bertindak.** Terutama untuk permintaan yang lebih besar, jika kode Anda mendapat tinjauan pertama, usahakan menanggapi umpan balik dalam sekitar satu hari. Ini menjaga percakapan tentang patch tetap segar bagi semua orang. Pengelola baru saja meluangkan waktu membangun konteks tentang pekerjaan Anda dengan meninjau kode Anda, dan menurut pengalaman saya mereka menghargai tindak lanjut yang cepat atas komentar. Hal ini bisa sulit diseimbangkan tergantung komitmen pekerjaan Anda sendiri. Saya berusaha menetapkan harapan bahwa ketika sebuah patch berada di tahap akhir, saya menyisihkan sebagian waktu kerja sebagai cadangan.

## Langkah 6: Tuntaskan

**Jika Anda sampai di sini, patch Anda diterima!** Selalu ada perasaan luar biasa (lega?) ketika Anda melihat penggabungan itu berhasil. Ini tidak selalu terjadi: saya punya beberapa pull request yang sudah bertahun-tahun terbengkalai dan hanya sesekali mendapat komentar "+1" yang menyedihkan. Sebagai kontributor yang pragmatis, ini bukan masalah besar, karena biasanya menandakan bahwa kode itu jarang berubah sehingga memelihara fork Anda sendiri tidak terlalu merepotkan.

**Berterima kasihlah kepada pengelola yang meninjau kode Anda.** Menjadi pengelola sering kali merupakan tugas yang jarang dihargai, jadi saya mendapati ucapan terima kasih yang tulus sangat berarti. Saya sering belajar banyak dari tinjauan kode bersama pengelola sumber terbuka, dan menganggapnya sebagai hadiah. Anda bisa sekadar meninggalkan ucapan terima kasih di percakapan patch, atau menghubungi mereka secara langsung, mana pun yang tampak lebih sesuai berdasarkan komunikasi Anda sebelumnya dengan mereka.

**Kurangi bus factor Anda.** Apakah Anda mulai mengerjakan rangkaian fitur terkait yang lebih panjang? Jika ya, pastikan Anda mendokumentasikan dengan jelas di suatu tempat langkah-langkah selanjutnya. Banyak hal bisa terjadi. Anda bisa terlibat dalam komitmen kerja lain yang menyita seluruh perhatian Anda, Anda bisa diberhentikan, perusahaan Anda bisa berhenti memakai perangkat lunak yang Anda tambal sama sekali. Meski begitu, seseorang mungkin ingin datang kemudian untuk menyelesaikan apa yang Anda mulai. Hal itu seharusnya bisa dilakukan tanpa keterlibatan Anda.

**Bawa kembali patch Anda ke internal.** Jika Anda selama ini bekerja di fork privat kode itu, berusahalah membawa perubahan Anda kembali ke fork Anda. Mungkin Anda bahkan telah memungkinkan untuk berhenti memakai fork Anda sama sekali!
