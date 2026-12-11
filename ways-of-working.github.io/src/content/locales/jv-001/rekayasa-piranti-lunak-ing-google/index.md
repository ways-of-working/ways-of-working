# Rekayasa Piranti Lunak ing Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Kita nyathet lan nggambarake praktik-praktik rekayasa piranti lunak utama ing Google.

Repositori Sumber:

* Akeh-akehe kode Google disimpen ing siji repositori kode sumber sing manunggal, lan bisa diakses kabeh insinyur.

* Meh kabeh pangembangan kedadeyan ing "head" repositori, ora ing cabang (branch).

* Sistem otomatis nglakokake tes kanthi kerep.

* Wit kode duwe pamilik, lan owah-owahan apa wae ing kode ing wit kasebut kudu disetujoni dening pamilik.

Sistem Build:

* Saben langkah build kudu "hermetis": mung gumantung marang input sing wis diumumake.

* Saben langkah build iku deterministik, mula asile bisa disimpen ing cache "ing awan (cloud)", lan build ulang dadi cepet.

* Saben subtree bisa duwe priksa presubmit.

Review Kode:

* Google wis nggawe piranti review kode adhedhasar web sing apik banget.

* Kabeh owah-owahan ing repositori kode sumber utama KUDU direview paling ora dening siji insinyur liyane.

* Diskusi review kode kanggo saben proyek kanthi otomatis disalin menyang milis proyek.

* Ana bagean "eksperimental" ing repositori ing ngendi syarat review kode normal ora dipeksa.

* Para insinyur disengkuyung supaya saben owah-owahan tetep cilik.

* Tantangan sing luwih gedhe luwih becik dipecah dadi owah-owahan sing luwih cilik sing bisa gampang direview sapisan.

Testing:

* Unit testing disengkuyung banget lan ditindakake kanthi amba.

* Integration testing lan regression testing uga ditindakake kanthi amba.

* Priksa Presubmit bisa dipeksa kanthi otomatis minangka bagean saka proses review kode lan commit.

* Load testing sadurunge deployment uga dadi kawajiban ing Google.

* Google duwe piranti otomatis kanggo ngukur cakupan tes.

Nglacak bug:

* Kita nglacak bug, panyuwunan fitur, masalah pelanggan, lan proses (kayata rilis utawa upaya resik-resik).
