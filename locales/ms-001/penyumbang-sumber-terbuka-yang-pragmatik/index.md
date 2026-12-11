# Penyumbang Sumber Terbuka yang Pragmatik

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Dipetik dan disunting untuk fokus.

Kandungan:

* Langkah 0: Bercakap dengan pihak undang-undang
* Langkah 1: Kenali medan
* Langkah 2: Dapatkan sokongan penyelenggara
* Langkah 3: Lakukan kerja
* Langkah 4: Lakukan kerja yang lain
* Langkah 5: Garisan penamat
* Langkah 6: Kemaskan

Kadangkala saya merasakan bahawa pengaturcara bergaji mengelak daripada membaiki atau melanjutkan kod sumber terbuka kerana gabungan perkara berikut:

* Mereka tidak menganggapnya sebahagian daripada kerja mereka.

* Majikan mereka tidak menganggapnya sebahagian daripada kerja mereka, dan/atau tidak mempunyai prasarana undang-undang serta kemahuan yang diperlukan.

* Mereka pernah kecewa kerana permintaan tampalan ditolak atau diabaikan.

* Mereka bimbang tentang komitmen masa bagi keseluruhan proses.

Ini halangan yang boleh difahami, yang mahu saya runtuhkan. Secara lebih umum, saya ada dua matlamat untuk panduan ini.

Pertama, saya berharap dapat menggalakkan pemupukan pengetahuan bersama yang diwakili perisian sumber terbuka. Terutama jika anda bekerja dalam persekitaran berskala besar atau antara pengguna awal teknologi baharu yang berpotensi, anda berpeluang besar mengesan isu dan ruang penambahbaikan yang boleh memanfaatkan semua orang.

Kedua, saya mahu menyediakan buku panduan tentang cara berjaya melakukan kerja sebegini dan menetapkan jangkaan tentang apa yang boleh anda harapkan serta apa yang diharapkan daripada anda. Saya telah menyumbang kepada banyak projek selama bertahun-tahun, lazimnya mengikut pola mengenal pasti kod yang menyelesaikan 95% masalah saya lalu menyumbangkan 5% selebihnya semula. Saya juga pernah bekerja lebih meluas dalam satu komuniti sumber terbuka, OpenStack, yang sumbangan terbuka dan penyelarasan teragih ialah kebiasaan.


## Langkah 0: Bercakap dengan pihak undang-undang

**Sebelum melakukan apa-apa, dapatkan kelulusan daripada jabatan undang-undang anda.** Walaupun anda menyumbang kepada projek yang tiada Perjanjian Lesen Penyumbang (CLA), anda wajib memastikan anda tidak menambah risiko kepada syarikat atau diri sendiri. Sebaiknya perbualan ini menghasilkan kelulusan menandatangani mana-mana CLA yang disemak; CLA Syarikat (CCLA), jika disokong projek, boleh membolehkan lesen diurus sendiri untuk ahli baharu pasukan, dan jauh lebih tahan masa daripada CLA individu yang terikat pada seorang pekerja.

Ini mungkin agak mencabar, tetapi dari pengalaman saya ia kebanyakannya soal masa. Anda mungkin perlukan kesabaran untuk membawa semua pihak berkepentingan melalui kes perniagaan menyumbang semula kepada sumber terbuka, serta risiko yang mungkin. Saya lazimnya bersandar pada hujah berikut:

* Kita kini menggunakan sistem sumber terbuka X, dan ia memberi nilai perniagaan melalui keupayaan dan kecekapan kos, iaitu lazimnya percuma—"seperti bir percuma".

* Namun, ia tidak dapat mengendalikan sesuatu kes penggunaan perniagaan baharu tanpa pengubahsuaian.

* Usaha pengubahsuaian kecil berbanding mengelak kekangan itu.

* Kita tidak perlu dan tidak akan mendedahkan kod proprietari.

* Menyesuaikan kod secara tertutup (fork) menimbulkan beban penyelenggaraan jangka panjang dan menambah risiko. Berkemungkinan X akan diubah pada masa hadapan dengan cara yang memerlukan kerja semula besar pada penyesuaian kita, lalu menghalang kita membuat naik taraf keselamatan.

* Menyesuaikan kod secara terbuka mengurangkan risiko ini dan (terutama jika X terkenal dalam industri) malah boleh membantu menarik bakat baharu dengan meningkatkan keterlihatan syarikat.

* Maka menyumbang kepada X adalah demi kepentingan terbaik perniagaan.

**Saya tidak pernah melihat hujah ini gagal apabila ada motivasi yang cukup.** Tetapi saya pasti ada pengecualian. Satu perkara untuk diingat ialah anda bukan berhujah untuk benar-benar melakukan kerja atau menganggar komitmen masa atau pulangan pelaburan; anda membuat kes untuk pilihan itu. Namun anda patut bersedia memberi contoh konkrit tentang jenis sumbangan yang mungkin dibuat.

## Langkah 1: Kenali medan

**Saya sering melihat pembangun melangkau langkah ini dan terus menghantar tampalan.** Ini boleh mengecewakan anda dan juga penyelenggara. Semakan pantas tentang proses sumbangan yang ditetapkan dan meletakkan diri di tempat penyelenggara lazimnya mengelakkan masalah ini.

**Apakah proses sumbangan?** Adakah anda perlu menandatangani CLA dahulu? Adakah pull request dialu-alukan pada repositori? Bolehkah anda menemui contoh sumbangan dari luar? Bagaimana penyelenggara membalas permintaan itu? Ada apa-apa yang boleh dipelajari?

**Seaktif mana penyelenggara?** Adakah mereka menyemak tampalan setiap hari, atau nampak lebih sekali-sekala? Bolehkah anda perasan pola bila dan bagaimana mereka membalas pertanyaan? Adakah model penyelenggaraan dikongsi atau ada pemilik tunggal? Jika dikongsi, siapa nampak paling aktif kebelakangan ini?

**Berapa lama ini akan mengambil masa secara realistik?** Berapa lamakah antara pull request dibuka dan digabungkan? Berapa banyak daripadanya menunggu penulis tampalan berbanding maklum balas penyelenggara? Berapa banyak tampalan yang anda fikir perlu, dan adakah ia mesti dibuat berturutan? Daripada ini anda lazimnya boleh mendapat anggaran kasar, tetapi saya juga ada petua: jangkakan dua minggu hingga sebulan untuk pembaikan pepijat diterima, dan tiga bulan hingga setahun untuk kerja ciri besar. Banyak bergantung pada berapa banyak perhatian yang anda curahkan untuk mengurus proses itu.

## Langkah 2: Dapatkan sokongan penyelenggara

**Untuk perubahan kecil, anda lazimnya boleh melangkau langkah ini.** Tetapi jika anda bercadang membuat perubahan besar pada pangkalan kod, melabur masa di sini akan melicinkan seluruh proses. Objektif anda ialah mengenal pasti sekurang-kurangnya seorang penyelenggara yang akan membantu memperjuangkan perubahan anda.

**Temui penyelenggara di tempat mereka berada.** Adakah mereka mempunyai saluran Slack untuk menyelaraskan perubahan dan berkongsi maklumat? Mesyuarat kumpulan minat khas (SIG) dua minggu sekali? Senarai e-mel? Kenal pasti kaedah komunikasi pilihan mereka, kemudian perkenalkan diri. Beri sedikit latar tentang siapa anda, mengapa berminat menyumbang dan masalah apa yang cuba diselesaikan.

**Ikuti proses cadangan rasmi.** Jika projek menggunakan sistem cadangan (cth. Kubernetes Enhancement Proposal [KEP]), pelajari cara menghantar cadangan. Anda boleh bercakap dengan penyelenggara sebelum membuat cadangan, atau memaklumkan mereka selepas menghantarnya. Saya tetap berpendapat "serahan mesra" penting di sini, iaitu benar-benar menghubungi penyelenggara secara peribadi supaya mereka tahu anda terbuka untuk berbincang dan serius memulakan proses membuat sumbangan bererti.

**Persetujui skop dan simpan jejak bertulis.** Jika dalam perbualan dengan penyelenggara anda mencapai persetujuan tentang skop sumbangan, dan, yang penting, apa yang boleh dianggap di luar skop, pastikan anda menuliskannya di tempat awam. Ini membantu memberi konteks kepada penyelenggara lain yang mungkin menyemak kerja itu kemudian. Lazimnya maklumat ini patut juga berada dalam dokumen cadangan, jika proses itu wujud, tetapi rekod lain tetap berguna.

## Langkah 3: Lakukan kerja

**Jangan takut membuat fork.** Sesetengah orang tersentak dengan perkataan "fork". Secara peribadi, apabila mengusahakan sumbangan sumber terbuka, saya sentiasa fork projek itu, membuat tampalan di situ dan menggunakan fork secara dalaman buat seketika. Anda membuat tukar ganti antara kelajuan penghantaran (memanfaatkan tampalan serta-merta) dan beban penyelenggaraan (membawa fork melalui naik taraf); di tempat kerja saya, yang pertama lazimnya mengatasi yang kedua, bergantung pada kekerapan anda menjangka menarik perubahan huluan. Fork secara dalaman juga membolehkan anda menguji perubahan dalam persekitaran sebenar sebelum menghantar ke huluan. Saya sering menemui pepijat begini, atau boleh membetulkan andaian salah tentang cara sesuatu berfungsi dalam amalan.

**Bekerja ke belakang daripada hasil khusus yang diingini.** Cari mekanisme generik yang membantu mencapai hasil itu (dan mungkin yang lain.) Contohnya, dalam tampalan webpack lama ini, yang saya mahu ialah cara meletakkan SHA komit Git dalam nama fail yang dibina webpack. Daripada mengekod kes ini secara khusus, saya mencadangkan cara untuk membolehkan pemalam menyokong pemegang tempat pola nama fail baharu. Ini membolehkan saya menangani keperluan sendiri dalam pemalam berasingan, dan nampaknya berguna kepada orang lain selama ini.

**Tambah ujian.** Jika anda menemui pepijat dalam sesuatu kod, mungkin bermakna tiada ujian yang cukup baik untuk tingkah laku itu. Tambah ujian yang gagal tanpa tampalan anda dan berjaya dengannya. Jika menambah fungsi baharu, pastikan liputannya baik. Penyelenggara akhirnya akan menanggung pepijat dalam kod anda, dan tugas anda ialah mengurangkan beban itu sebanyak mungkin. Kadangkala tiada prasarana ujian yang sesuai untuk ujian yang diperlukan. Jika begitu, hubungi penyelenggara untuk meminta pendapat tentang cara meneruskan; selalunya mereka menerima liputan ujian yang kurang sementara mencari penyelesaian generik untuk menguji bahagian kod itu.

**Kekalkan setiap tampalan sebagai satu perubahan atomik.** Takrif "perubahan" di sini terbuka kepada tafsiran. Jika anda bekerja meluas dalam projek sumber terbuka dan melaksanakan ciri besar yang menyentuh banyak bahagian kod, mungkin patut memecahkan setiap bahagian pelaksanaan kepada satu tampalan yang menyasarkan subset pangkalan kod. Ini paling berkesan jika konteks kerja yang lebih luas diketahui dan dijejaki secara rasmi; tidak semua projek mempunyai prasarana ini. Saya suka mengekalkan skop tampalan untuk meminimumkan beban konteks penyemak. Contohnya, semasa mengusahakan ciri lebih besar, saya mula-mula mengenal pasti satu pemfaktoran semula (agak besar) yang akan memudahkan pelaksanaan ciri. Saya menghantar satu tampalan untuk perubahan itu, kemudian satu tampalan untuk pelaksanaan ciri minimum.

**Jika perubahan atomik masih besar, pecahkan kepada komit berperingkat.** Dalam contoh tampalan kedua tadi, saya memecahkannya kepada beberapa komit supaya mudah disemak dan proses fikirannya kelihatan. Saya boleh memecahkan komit itu kepada pull request berasingan, tetapi pada saya beban kognitif (bagi penyemak) berkurangan apabila semuanya dalam satu pull request yang boleh dirujuk dan diulang-baiki. Anda sentiasa boleh memecahkannya kemudian jika komit disusun begini.

**Minimumkan pemfaktoran semula.** Anda mungkin tergoda "mengemas" bahagian lain kod yang tidak khusus berkaitan dengan kod anda. Mungkin sukar, tetapi cubalah jangan menurut dorongan itu. Sebarang pemfaktoran semula tidak perlu, terutama yang berkaitan kebolehbacaan atau gaya kod, menambah kerja penyemak dan mengganggu mesej tentang apa yang sebenarnya anda cuba capai. Kurangkan pemfaktoran semula kepada yang perlu sahaja untuk membolehkan perubahan anda. Kemudian anda boleh kembali melakukannya jika mahu. Permintaan tampalan juga peluang baik untuk bertanya pendapat penyelenggara tentang pemfaktoran sebegitu pada masa depan, supaya dapat sokongan awal.

**Kekalkan keserasian ke belakang.** Projek sumber terbuka digunakan secara meluas dan anda tidak boleh mengetahui semua cara ia digunakan hari ini. Anda mungkin pernah terkena akibat pustaka yang mengubah tingkah laku lalai atau permukaan API tanpa menaikkan versi major. Versi major ialah langkah besar bagi pangkalan kod sumber terbuka, dan jika anda mengikat perubahan kepada keluaran yang memecahkan keserasian, kependaman sebelum perubahan itu tersedia akan meningkat mendadak. Oleh itu, usahakan supaya apa yang dilakukan tidak memecahkan tingkah laku sedia ada.

## Langkah 4: Lakukan kerja yang lain

**Tulis dokumentasi yang baik.** Anda patut menulis dokumentasi untuk sebarang keupayaan baharu yang ditambah kepada projek. Kadangkala perlu menambah bahagian dokumentasi yang sama sekali baharu! Saya rasa tidak perlu berhujah tentang manfaat dokumentasi, dan betapa mengecewakan apabila ia sangat kurang. Jika ini tugas yang sukar bagi anda, saya agak LLM mungkin agak pandai menulis dokumentasi sekarang, dan boleh menjadi alat yang baik untuk merumuskan cara sesuatu ciri berfungsi dalam format yang lebih mudah dihadam. Saya sendiri belum mencubanya dan masih menulis semua dokumentasi dengan tangan.

**Contoh juga dokumentasi.** Lazimnya dokumentasi teknikal kod sumber terbuka jenis "rujukan teknikal". Namun itu hanya satu jenis dokumentasi. Contoh menambah rasa "cara melakukan", dan kadangkala menunjukkan memang lebih baik daripada memberitahu. Jika anda menambah ciri lain kepada kod, patut sediakan beberapa contoh cara menggunakannya.

## Langkah 5: Garisan penamat

**Hubungi penyelenggara secara proaktif.** Gunakan saluran dan hubungan yang dibina pada Langkah 2 jika perubahannya lebih besar. Penyelenggara mungkin mahu membincangkan perubahan anda secara rasmi dalam proses mereka, dan makluman awal bahawa tampalan sedia disemak boleh membantu mereka menentukan keutamaan. Untuk perubahan kecil, saya lazimnya tidak berbuat begini, kerana saya rasa agak menjengkelkan mengusik penyelenggara untuk sesuatu yang pada asasnya sudah dimaklumkan melalui permintaan tampalan itu sendiri.

**Semak dengan sopan dari semasa ke semasa untuk menaikkan keterlihatan.** Jika saya sukar mendapat sesiapa melihat permintaan tampalan, saya lazimnya menunggu seminggu dua, kemudian mengusik beberapa penyelenggara dengan baik dan meminta mereka melihatnya, atau bertanya jika ada apa-apa lagi patut saya buat. Jika kali pertama tidak berhasil, saya buat lagi dalam seminggu. Jika berlalu sebulan lebih, saya mula lebih kreatif dan melihat sama ada boleh menghubungi mereka melalui saluran sosial awam lain yang sesuai. Sentiasa sopan, dan jangan sekali-kali mendesak; walaupun anda rasa membantu projek, anda juga mengambil masa dan perhatian penyelenggara.

**Sebaik mendapat perhatian penyelenggara, bertindak segera.** Terutama untuk permintaan besar, jika menerima semakan pusingan pertama, cuba balas maklum balas dalam sehari. Ini mengekalkan perbualan tampalan segar bagi semua. Penyelenggara baru meluangkan masa membina konteks kerja anda dengan menyemak kod, dan dari pengalaman saya mereka menghargai tindakan susulan pantas atas komen. Ini mungkin sukar diimbangkan bergantung pada komitmen kerja anda. Saya cuba menetapkan jangkaan bahawa apabila tampalan di peringkat akhir, saya patut ada masa kerja yang diperuntukkan sebagai penampan.

## Langkah 6: Kemaskan

**Jika anda sampai ke sini, tampalan anda diterima!** Selalu ada rasa lega yang hebat apabila melihat penggabungan selesai dengan jaya. Ini tidak selalu berlaku—saya ada pull request yang tersadai bertahun-tahun mengumpul titisan komen "+1" yang sayu. Sebagai penyumbang pragmatik, ini tidak begitu besar, kerana lazimnya menunjukkan kod itu jarang berubah, maka tidak banyak kerja menyelenggara fork sendiri.

**Ucapkan terima kasih kepada penyelenggara yang menyemak kod anda.** Menjadi penyelenggara selalunya kerja tanpa penghargaan, jadi saya dapati ucapan terima kasih yang ikhlas sangat bermakna. Saya sering belajar banyak daripada semakan kod bersama penyelenggara sumber terbuka, dan menganggapnya hadiah. Anda boleh tinggalkan ucapan dalam perbualan tampalan, atau hubungi terus, mana yang lebih sesuai mengikut komunikasi terdahulu.

**Kurangkan kebergantungan pada diri anda.** Adakah anda memulakan kerja pada set ciri berkaitan yang lebih panjang? Jika ya, pastikan anda mendokumenkan dengan jelas di suatu tempat apa langkah seterusnya. Banyak perkara boleh berlaku. Anda boleh terlibat dalam komitmen kerja lain yang menyita seluruh perhatian, boleh diberhentikan, syarikat boleh berhenti menggunakan perisian yang anda tampal. Namun mungkin ada yang mahu menyiapkan apa yang anda mulakan kemudian. Sepatutnya boleh dibuat tanpa penglibatan anda.

**Bawa tampalan pulang ke dalam.** Jika anda bekerja pada fork tertutup kod, usahakan membawa perubahan kembali ke dalam fork itu. Mungkin anda malah telah membolehkan penggunaan fork dihentikan sama sekali!
