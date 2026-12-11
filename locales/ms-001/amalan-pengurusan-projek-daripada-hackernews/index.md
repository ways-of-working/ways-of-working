# Amalan pengurusan projek - daripada peserta Hacker News

https://news.ycombinator.com/item?id=16377523

Rumusan komen:

* Saya telah melalui air terjun, agile, scrum, "agile", "scrum", kanban dan senarai tugasan. Namun saya tidak dapat menunjuk satu gaya pengurusan projek sebagai peluru perak. Bagaimanapun, saya sedar bahawa keadaan berikut meningkatkan kebarangkalian berjaya: pasukan kecil yang terdiri daripada orang yang sangat pandai dan bertanggungjawab, diberi objektif (bukan penyelesaian) yang dinyatakan dengan baik, dan dibiarkan tanpa gangguan. Tanpa ini, anda hampir selalu terjerumus ke dalam perangkap pengurusan mikro.

* Agile masih jalannya, dan walaupun banyak organisasi telah mula menjadi lebih agile, mereka masih jauh daripada benar-benar agile. Pada pendapat saya, Scrum ialah sebahagian daripada masalah dan yang paling teruk antara semua kaedah agile. Kekuatannya ialah apa yang perlu dilaksanakan untuk "melakukan" Scrum ditakrifkan dengan sangat jelas, tetapi seperti yang dinyatakan manifesto agile, menjadi agile bermaksud menghargai "individu dan interaksi lebih daripada proses dan alat".

* Jangan buat "projek" langsung. Sebaliknya, segalanya sama ada "penambahbaikan" atau "kecacatan" yang dipecahkan kepada bahagian terkecil yang boleh digunakan. Ia boleh mempunyai tema (epic), label dan kebergantungan. Utamakan dengan berunding bersama pihak perniagaan, tetapi jangan merancang lebih daripada beberapa bulan ke hadapan.

* SAFe secara langsung memasukkan penilaian dan penambahbaikan proses *dan* mengakui bahawa titik mula proses yang sesuai berbeza bagi organisasi dan tugas yang berbeza, dan dalam rangka kerjanya pun tidak mendikte proses peringkat pasukan, walaupun ia menerangkan gabungan proses yang lazim. Jadi nampaknya, sejauh mana proses permulaan siap pakai boleh jadi, ia pelaksanaan konkrit yang agak kukuh bagi nilai Manifesto Agile.

* Saya suka pendekatan WhatsApp. Ambil orang pandai. Jika pepijat ditemui, siasat dan betulkan di situ juga. Kekalkan tunggakan pepijat sifar. Jejak perisian minimum: jangan masukkan perisian yang tidak diperlukan dalam susunan anda. Tiada pasukan QA, tiada air terjun, tiada kanban, tiada scrum. Banyak penggunaan produksi kecil dan ringkas.

* Saya memilih pendekatan seperti Kanban yang diperkukuh dengan alat yang lebih daripada Trello. Clubhouse ialah kegemaran peribadi saya. Satu lagi trend/pemikiran yang sepatutnya sudah mengambil alih (tetapi belum) ialah http://asyncmanifesto.org/ . Secara amnya ia wajib jika sebahagian pasukan pembangunan anda bekerja jarak jauh.

* Bagi pelanggan perusahaan seperti bank, atau persekitaran campuran perkakasan/perisian, anda mungkin melihat Kanban/Agile untuk subpasukan kecil, tetapi projek sebenar berjalan di bawah Prince2. Prince2 agak fleksibel membiarkan anda menjalankan tugas individu mengikut cara anda, cuma jangan harap boleh mengubah keperluan serta-merta tanpa perlu mewajarkan kesannya pada "kes perniagaan".

* Saya mula mengamalkan Getting Things Done (GTD) dan mendapatinya hebat setakat ini. Saya syorkan anda dapatkan dua buku David Allen. Ambil satu hujung minggu untuk membacanya dengan baik dan beberapa hari lagi untuk beralih pendekatan.

* Kanban. Jika dilakukan dengan betul, ia membolehkan pemilik produk atau pengurus menyusun semula keutamaan secara dinamik selagi tugas belum bermula, ia menonjolkan di mana isu sumber atau proses menyebabkan kesesakan, dan upacaranya tidak sebanyak itu. ...  Kanban pasti jauh lebih baik daripada Scrum. ... Salah satu langkah dalam proses Kanban, sebelum perisian masuk produksi, ialah UAT. Jika had kerja sedang berjalan UAT melebihi ambang yang ditetapkan, tibalah masanya untuk membuat demo dan mendesak orang yang perlu memberi kelulusan akhir.

* Agile dan Scrum (A/S besar) telah pudar menjadi agile dan scrum (a/s kecil). "Proses Tunggal yang Benar dan Suci" telah pudar menjadi set proses yang diulang-baiki oleh organisasi. Proses patut disesuaikan dengan pasukan/organisasi. Pasukan/organisasi tidak patut disesuaikan dengan proses. Secara peribadi, saya berjaya dengan campuran kanban, anggaran berbilang bahagian dan simulasi Monte-Carlo untuk meramal tarikh siap. Setakat ini ia berkesan, mengurus perubahan sambil mampu meramal masa siap.

*  Lihat OKR untuk mengaitkan perancangan jangka panjang dengan hasil jangka pendek: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Untuk usaha besar, saya sentiasa berpegang pada "takrifkan secara air terjun, bina secara agile". Jika anda tidak benar-benar meneliti di awal semua kemungkinan yang mahu diterokai pihak berkepentingan dalam produk akhir, dan menyenaraikan serta menapisnya sebelum baris kod pertama ditulis, maka bahagian "agile" hanya patut berupa menukar hala berdasarkan perkara mana yang dianggap paling kritikal untuk menyampaikan produk berdaya maju minimum, mengikut kedudukan semasa dalam usaha keseluruhan.

* Untuk projek sebagai perkhidmatan (seperti perundingan), gunakan kanban, tetapi masukkan epic dan sprint, dengan epic disampaikan kepada pelanggan sebagai "fasa" sahaja dan sprint bersifat dalaman pasukan pembangun. Pengurus Projek (PM) anda juga patut mampu membuat sekurang-kurangnya sedikit reka bentuk penyelesaian. Projek terbaik yang saya kerjakan ialah yang PM-nya juga Arkitek Penyelesaian (SA). Setiap projek mendapat ketua teknikal (TL). Dia tangan kanan PM/SA. TL mengendalikan reka bentuk dan pelaksanaan visi SA, mengurus pengagihan tugas kepada pasukan pembangun dan menjadi titik eskalasi mereka. TL mesti mampu tampil di hadapan pelanggan dan menerangkan jargon teknikal dengan cara yang difahami pelanggan. Saya telah melihat cara di atas berkesan dalam perundingan bagi projek berbelanjawan $2-3 juta.

* Soalan penting: Adakah anda mempunyai pasukan teragih atau pasukan bersama setempat? Kematangan ahli pasukan, tahun pengalaman dalam IT, bekerja bersama? Cabaran kolaborasi dan komunikasi semasa antara ahli, dalam pasukan serta antara pasukan dan pengurusan? Jika anda meluangkan masa menganalisis soalan-soalan ini, peluang berjaya anda baik.
