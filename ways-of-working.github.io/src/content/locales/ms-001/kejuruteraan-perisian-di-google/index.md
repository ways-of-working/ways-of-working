# Kejuruteraan Perisian di Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Kami mengkatalogkan dan menerangkan amalan utama kejuruteraan perisian Google.

Repositori kod sumber:

* Kebanyakan kod Google disimpan dalam satu repositori kod sumber bersatu, dan boleh diakses oleh semua jurutera.

* Hampir semua pembangunan berlaku di "kepala" repositori, bukan pada cabang.

* Sistem automatik menjalankan ujian dengan kerap.

* Pokok kod mempunyai pemilik, dan sebarang perubahan kod dalam pokok mesti diluluskan oleh pemilik.

Sistem binaan:

* Setiap langkah binaan mesti "hermetik": ia hanya bergantung pada input yang diisytiharkannya.

* Setiap langkah binaan bersifat deterministik, maka hasilnya boleh dicache "dalam awan", dan binaan semula pantas.

* Setiap subpokok boleh mempunyai semakan sebelum hantar.

Semakan kod:

* Google telah membina alat semakan kod berasaskan web yang sangat baik.

* Semua perubahan pada repositori kod sumber utama MESTI disemak oleh sekurang-kurangnya seorang jurutera lain.

* Perbincangan semakan kod bagi setiap projek disalin secara automatik ke senarai e-mel projek.

* Terdapat bahagian "eksperimen" dalam repositori yang keperluan semakan kod biasa tidak dikuatkuasakan.

* Jurutera digalakkan mengekalkan setiap perubahan dalam saiz kecil.

* Cabaran yang lebih besar sebaiknya dipecahkan kepada perubahan lebih kecil yang mudah disemak sekali gus.

Pengujian:

* Ujian unit sangat digalakkan dan diamalkan secara meluas.

* Ujian integrasi dan ujian regresi juga diamalkan secara meluas.

* Semakan sebelum hantar boleh dikuatkuasakan secara automatik sebagai sebahagian daripada semakan kod dan proses komit.

* Ujian beban sebelum penggunaan produksi juga wajib di Google.

* Google mempunyai alat automatik untuk mengukur liputan ujian.

Penjejakan pepijat:

* Kami menjejak pepijat, permintaan ciri, isu pelanggan dan proses (seperti keluaran atau usaha pembersihan).
