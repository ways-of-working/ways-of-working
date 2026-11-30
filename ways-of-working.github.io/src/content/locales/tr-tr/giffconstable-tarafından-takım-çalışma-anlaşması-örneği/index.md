# giffconstable tarafından takım çalışma anlaşmaları örneği

[Getting Tactical: Product Team Working Agreements](https://giffconstable.com/2016/03/getting-tactical-product-team-working-agreements/) (Taktik Olmak: Ürün Takımı Çalışma Anlaşmaları)

"İş dünyasında varsayımların sizi nasıl bitirebileceğinden çok söz ederiz. Ancak bir takımdaki varsayımlar da aynısını yapabilir. Şeffaf ve siyasetten uzak bir kültürü korumanın en iyi yollarından biri, her şeyi mümkün olduğunca görünür ve açık tutmaktır. Bu; strateji, vizyon ve değerler için olduğu kadar çalışma yöntemleri için de geçerlidir."

[Takım Çalışma Anlaşması örneği](https://docs.google.com/spreadsheets/d/1EYkSwnKVh_Y9207c_2FYSILXA6U-vUVq73hHmIe-yT0/edit?usp=sharing)

Süreç Genel Bakışı:

* Çevik Süreç Tarzı: Scrum/XP
* İterasyon Uzunluğu: 1 hafta
* %20 Zaman: Evet

Seremoniler:

* Ayakta Toplantı (Stand Up): Her gün ET saatiyle 10:00'da, video konferans ile
* IPM Öncesi Toplantı: Pazartesi günleri ET saatiyle 10:00'da, ürün yöneticisi (PM), mühendislik ve tasarım liderleriyle
* İterasyon Planlama Toplantısı (IPM): Pazartesi günleri ET saatiyle 10:00'da, video konferans ile
* Demo ve OKR Gözden Geçirmesi: Cuma günleri ET saatiyle 16:00'da, video konferans ile
* Retrospektifler: İki haftada bir Perşembe günü ET saatiyle 16:00'da, 60 dakika; notlar Google Drive'da saklanır
* Yol Haritası Planlaması: Ayda bir

İletişim/Araçlar

* Proje Tartışması: Slack
* Doküman Paylaşımı / Çıktı Saklama: Google Drive
* Hikâye Yönetimi: Pivotal Tracker
* Tasarım Araştırması: Trello
* Yol Haritası Planlaması: Kartlı fiziksel pano (fotoğrafını çekin ve e-postayla gönderin / Drive'da saklayın)

Tipik Çalışma Saatleri:

* Takım Çakışma Süresi: Doğu saati ile 11:00-17:00
* Takım Çalışma Günü: Yerel saatle 09:00-18:00

Kullanıcı Araştırması:

* Müşteri Görüşmeleri: İki haftada bir en az 2 kişi; daha büyük girişimler için daha fazla
* Kullanılabilirlik Testi: Her büyük değişiklikten önce
* Geliştirme Öncesi Deneyler: Tüm büyük yeni özellik kümeleri için

Kullanıcı Hikâyeleri:

* Kullanıcı hikâyesi şunları belirttiğinde tahmine hazırdır:
  * İstenen iş çıktısı
  * Kabul kriterleri
  * Karışıklığı önlemek için gerektiğinde kapsam dışı öğelerin belirtilmesi
  * İlgiliyse: Arayüz (UI) varlıkları hazır
* Başlıca kullanıcı hikâyesi yazarı: ürün yöneticisi
* Başlıca bakım işi (chore) yazarı: Herhangi bir takım üyesi
* Başlıca hata kaydı yazarı: Herhangi bir takım üyesi
* Önceliklendirme: ürün yöneticisi tarafından; IPM öncesi toplantıda ve IPM'de tartışmaya açıktır

Geliştirme:

* Eşli Programlama: Esnek
* Test beklentileri:
  * Test Güdümlü Geliştirme
  * Birim Testleri
  * Entegrasyon Testleri
  * Sürekli Entegrasyon
* Yeniden Düzenleme (Refactoring): Sürekli (Kırmızı-Yeşil-Yeniden Düzenleme modeli)
* Git Dallanma Modeli: Github flow
* Birleştirme Politikası: Bağımsız bir gözden geçiren, pull request'e dayanarak birleştirir
* Kabul kriterleri karşılandığında pull request için hazırdır:
  * Testler yazıldı/geçiyor
  * Ana geliştirme dalı birleştirildi
  * Tüm testler geçiyor

Devam Eden İş Sınırları:

* Birikim (Backlog) Boyutu: Mevcut iterasyon artı sonraki iterasyon
* Buzluk (Icebox) Boyutu: 20 hikâye
* Geliştirmede: Çift başına 1 hikâye
* Kabul Bekleyen: 4 hikâye

Dağıtım:

* Yayın temposu: İstediğiniz zaman, ürün sahibinin kabulü üzerine
* Kabul: Hazırlık (staging) ortamına dağıtılır, ürün yöneticisi tarafından test edilir ve onaylanır
* Dağıtımı yapan: Geliştirme takımı veya ürün yöneticisi
* Üretim desteği: yok

Ek Anlaşmalar:

* İyi niyet varsayın, ancak süreç iyileştirme fırsatlarını her zaman gözetin
* Uzaktan çalışırken bile birbirinizle birlikte olun
