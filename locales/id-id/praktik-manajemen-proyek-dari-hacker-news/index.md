# Praktik manajemen proyek - dari peserta Hacker News

https://news.ycombinator.com/item?id=16377523

Ringkasan komentar:

* Saya sudah melewati waterfall, agile, scrum, "agile", "scrum", kanban, dan daftar tugas. Namun, saya tidak bisa menunjuk satu gaya manajemen proyek pun sebagai solusi ajaib. Meski begitu, saya menyadari bahwa kondisi berikut meningkatkan peluang keberhasilan: tim kecil yang terdiri dari orang-orang yang luar biasa cerdas dan bertanggung jawab, diberi tujuan yang dirumuskan dengan baik (bukan solusi), dan dibiarkan bekerja tanpa gangguan. Tanpa itu, Anda hampir selalu jatuh ke dalam perangkap manajemen mikro.

* Agile masih merupakan jalan yang tepat, dan meskipun banyak organisasi mulai lebih agile, mereka masih jauh dari benar-benar agile. Menurut saya, Scrum adalah bagian dari masalah dan yang terburuk dari semua metode agile. Kekuatannya jelas karena sangat terdefinisi apa yang harus Anda terapkan untuk "menjalankan" Scrum, tetapi seperti kata manifesto agile, menjadi agile berarti menghargai "individu dan interaksi lebih dari proses dan alat".

* Jangan membuat "proyek" sama sekali. Sebagai gantinya, segala sesuatu adalah "peningkatan" atau "cacat" yang dipecah menjadi bagian terkecil yang dapat diluncurkan. Ini dapat memiliki tema (epik), label, dan ketergantungan. Tentukan prioritas bersama pihak bisnis, tetapi jangan merencanakan lebih dari beberapa bulan ke depan.

* SAFe secara langsung memasukkan evaluasi dan perbaikan proses *dan* mengakui bahwa titik awal proses yang tepat untuk organisasi dan tugas yang berbeda itu berbeda-beda, dan bahkan dalam kerangkanya tidak mendikte proses tim tingkat bawah meskipun menjelaskan kombinasi proses yang umum, sehingga tampaknya, sejauh yang bisa dicapai sebuah proses awal siap pakai, SAFe adalah penerapan konkret yang cukup kokoh dari nilai-nilai Manifesto Agile.

* Saya suka pendekatan WhatsApp. Rekrut orang-orang pintar. Jika ditemukan bug, selidiki dan perbaiki saat itu juga. Jaga backlog bug tetap nol. Jejak perangkat lunak minimal: jangan masukkan perangkat lunak yang tidak Anda butuhkan ke dalam stack Anda. Tanpa tim QA, tanpa waterfall, tanpa kanban, tanpa scrum. Banyak peluncuran kecil dan sederhana.

* Saya memakai pendekatan mirip kanban yang dilengkapi alat yang lebih dari sekadar Trello. Clubhouse adalah favorit pribadi saya. Selain itu, tren/pola pikir yang seharusnya sudah mendominasi (tetapi belum) adalah http://asyncmanifesto.org/ . Secara umum ini wajib jika ada bagian mana pun dari tim pengembang Anda yang bekerja jarak jauh.

* Untuk klien korporat seperti bank, atau untuk lingkungan campuran perangkat keras/perangkat lunak, Anda mungkin melihat kanban/agile untuk subtim kecil, tetapi proyek sebenarnya akan berjalan dengan Prince2. Prince2 cukup fleksibel dalam membiarkan Anda menjalankan tugas-tugas individual sesuai keinginan, hanya saja jangan berharap bisa mengubah kebutuhan di tengah jalan tanpa harus menjelaskan bagaimana hal itu memengaruhi "kasus bisnis".

* Saya mulai mempraktikkan Getting Things Done (GTD) dan sejauh ini merasa sangat terbantu. Saya sarankan Anda membaca dua buku David Allen. Butuh satu akhir pekan untuk membacanya dengan baik dan beberapa hari lagi untuk mengubah pendekatan.

* Kanban. Jika dilakukan dengan benar, kanban memungkinkan pemilik produk atau manajer menyusun ulang prioritas secara dinamis selama belum dikerjakan, menunjukkan di mana masalah sumber daya atau proses menimbulkan hambatan, dan tidak terlalu banyak seremoni. ... Kanban jelas jauh lebih baik daripada Scrum. ... Salah satu langkah dalam proses Kanban, sebelum perangkat lunak masuk ke produksi, adalah UAT (uji penerimaan pengguna). Jika batas pekerjaan berjalan UAT melewati ambang yang ditentukan, saatnya melakukan demo dan menagih orang-orang yang harus memberi persetujuan akhir.

* Agile dan Scrum (dengan huruf besar) telah memudar menjadi agile dan scrum (dengan huruf kecil). "Satu-satunya proses yang benar dan suci" telah memudar menjadi serangkaian proses yang terus diulang dan diperbaiki oleh organisasi. Proses seharusnya disesuaikan dengan tim/organisasi. Tim/organisasi tidak seharusnya disesuaikan dengan proses. Secara pribadi, saya cukup berhasil dengan campuran kanban, estimasi berbagai bagian, dan simulasi Monte Carlo untuk memproyeksikan tanggal penyelesaian. Sejauh ini berjalan baik dalam mengelola perubahan sambil tetap dapat memprediksi waktu penyelesaian.

* Lihat OKR untuk mengaitkan perencanaan jangka panjang dengan hasil kerja jangka pendek: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Untuk upaya besar, saya selalu berpegang pada "definisikan dengan waterfall, bangun dengan agile". Jika Anda tidak sungguh-sungguh menggarap di awal semua kemungkinan arah yang ingin dijelajahi pemangku kepentingan dalam produk akhir, dan mencantumkan serta memeriksanya secara lengkap sebelum baris kode pertama ditulis, maka bagian "agile" seharusnya hanya mengubah arah tentang mana di antara hal-hal itu yang dianggap paling penting untuk menghadirkan produk minimum yang layak, berdasarkan posisi Anda saat ini dalam upaya keseluruhan.

* Untuk proyek berbentuk layanan (seperti konsultasi), gunakan kanban, tetapi masukkan epik dan sprint, dengan epik dikomunikasikan kepada klien hanya sebagai "fase" dan sprint bersifat internal bagi tim pengembang. Manajer proyek (PM) Anda juga sebaiknya mampu merancang setidaknya sebagian solusi. Proyek terbaik yang pernah saya kerjakan adalah proyek yang PM-nya juga Arsitek Solusi (SA). Setiap proyek mendapat seorang pemimpin teknis (TL). Dialah tangan kanan PM/SA. TL menangani desain dan implementasi visi SA. Ia juga mengatur pembagian tugas kepada tim pengembang, dan menjadi tempat eskalasi mereka. TL harus mampu berdiri di depan klien dan menjelaskan jargon teknis dengan cara yang dipahami klien. Saya pernah melihat pendekatan ini berjalan sangat baik dalam konsultasi untuk proyek dengan anggaran 2-3 juta dolar.

* Pertanyaan pentingnya adalah: Apakah tim Anda tersebar atau berada di satu lokasi? Bagaimana kematangan anggota tim, berapa tahun pengalaman mereka di bidang TI, sudah berapa lama bekerja sama? Apa tantangan kolaborasi dan komunikasi saat ini antara anggota tim, di dalam tim, dan antara tim dengan manajemen? Jika Anda meluangkan waktu menganalisis pertanyaan-pertanyaan ini, peluang keberhasilan Anda cukup besar.
