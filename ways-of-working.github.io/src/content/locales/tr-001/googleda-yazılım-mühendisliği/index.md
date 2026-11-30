# Google'da Yazılım Mühendisliği

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Google'ın temel yazılım mühendisliği uygulamalarını listeliyor ve açıklıyoruz.

Kaynak Deposu:

* Google'ın kodunun çoğu tek bir birleşik kaynak kodu deposunda tutulur ve tüm mühendisler tarafından erişilebilir.

* Neredeyse tüm geliştirme, dallarda (branch) değil, deponun "head" noktasında gerçekleşir.

* Otomatik sistemler testleri sık sık çalıştırır.

* Kod ağaçlarının sahipleri vardır ve ağaçtaki kodda yapılan her değişikliğin bir sahip tarafından onaylanması gerekir.

Derleme Sistemi:

* Tekil derleme adımları "hermetik" olmalıdır: yalnızca bildirilen girdilerine bağlıdırlar.

* Tekil derleme adımları deterministiktir; bu nedenle sonuçlar "bulutta" önbelleğe alınabilir ve yeniden derlemeler hızlıdır.

* Her alt ağacın ön gönderim (presubmit) denetimleri olabilir.

Kod İncelemesi:

* Google mükemmel web tabanlı kod inceleme araçları geliştirmiştir.​

* Ana kaynak kodu deposundaki tüm değişiklikler en az bir başka mühendis tarafından İNCELENMELİDİR.

* Her projenin kod inceleme tartışmaları otomatik olarak bir proje e-posta listesine kopyalanır.

* Deponun, normal kod inceleme gereksinimlerinin uygulanmadığı "deneysel" bir bölümü vardır.

* Mühendisler her bir değişikliği küçük tutmaya teşvik edilir.

* Daha büyük zorluklar, tek seferde kolayca incelenebilecek daha küçük değişikliklere bölünür.

Test:

* Birim testi güçlü biçimde teşvik edilir ve yaygın olarak uygulanır.

* Entegrasyon testi ve regresyon testi de yaygın olarak uygulanır.

* Ön gönderim (presubmit) denetimleri, kod inceleme ve commit sürecinin bir parçası olarak otomatik biçimde zorunlu kılınabilir.

* Dağıtımdan önce yük testi yapmak da Google'da zorunludur (de rigueur).

* Google'ın test kapsamını ölçmek için otomatik araçları vardır.

Hata takibi:

* Hataları, özellik isteklerini, müşteri sorunlarını ve süreçleri (örneğin sürümler veya temizlik çalışmaları) takip ederiz.
