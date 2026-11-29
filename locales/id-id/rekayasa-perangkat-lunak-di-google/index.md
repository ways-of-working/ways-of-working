# Rekayasa Perangkat Lunak di Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Kami mendaftar dan menjelaskan praktik-praktik utama rekayasa perangkat lunak di Google.

Repositori kode sumber:

* Sebagian besar kode Google disimpan dalam satu repositori kode sumber terpadu, dan dapat diakses oleh semua insinyur.

* Hampir semua pengembangan terjadi di "head" repositori, bukan di cabang.

* Sistem otomatis sering menjalankan pengujian.

* Pohon kode memiliki pemilik, dan setiap perubahan pada kode di pohon itu harus disetujui oleh pemiliknya.

Sistem build:

* Setiap langkah build harus "hermetis": hanya bergantung pada masukan yang dideklarasikan.

* Setiap langkah build bersifat deterministik, sehingga hasilnya dapat disimpan dalam cache "di cloud", dan build ulang berlangsung cepat.

* Setiap subpohon dapat memiliki pemeriksaan sebelum pengiriman.

Tinjauan kode:

* Google telah membangun alat tinjauan kode berbasis web yang sangat baik.

* Semua perubahan pada repositori kode sumber utama HARUS ditinjau oleh setidaknya satu insinyur lain.

* Diskusi tinjauan kode setiap proyek otomatis disalin ke milis proyek.

* Ada bagian "eksperimental" di repositori yang tidak menerapkan persyaratan tinjauan kode yang biasa.

* Insinyur didorong untuk menjaga setiap perubahan tetap kecil.

* Tantangan yang lebih besar sebaiknya dipecah menjadi perubahan-perubahan kecil yang mudah ditinjau sekaligus.

Pengujian:

* Pengujian unit sangat dianjurkan dan dipraktikkan secara luas.

* Pengujian integrasi dan pengujian regresi juga dipraktikkan secara luas.

* Pemeriksaan sebelum pengiriman dapat diberlakukan secara otomatis sebagai bagian dari proses tinjauan kode dan commit.

* Pengujian beban sebelum peluncuran juga wajib di Google.

* Google memiliki alat otomatis untuk mengukur cakupan pengujian.

Pelacakan bug:

* Kami melacak bug, permintaan fitur, masalah pelanggan, dan proses (seperti rilis atau upaya pembersihan).
