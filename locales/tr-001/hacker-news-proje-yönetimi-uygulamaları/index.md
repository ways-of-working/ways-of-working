# Proje yönetimi uygulamaları - Hacker News katılımcılarından

https://news.ycombinator.com/item?id=16377523

Yorum özetleri:

* Şelale (waterfall), çevik (agile), scrum, "agile", "scrum", kanban ve yapılacaklar listelerinin hepsinden geçtim. Yine de tek bir proje yönetimi tarzını sihirli çözüm olarak gösteremem. Ancak şu koşulların başarı olasılığını artırdığını fark ettim: iyi tanımlanmış bir hedef (çözüm değil) verilen, korkutucu derecede zeki ve sorumluluk sahibi insanlardan oluşan küçük ekipler ve bunların dikkat dağıtılmadan kendi hâllerine bırakılması. Bunun dışında neredeyse her zaman mikro yönetim tuzağına düşersiniz.

* Çevik yaklaşım hâlâ gidilecek yoldur ve birçok kuruluş daha çevik olmaya başlamış olsa da hâlâ çevik olmaktan uzaklar. Bence Scrum sorunun bir parçası ve tüm çevik yöntemlerin en kötüsü. Güçlü yanı kuşkusuz Scrum "yapmak" için neyi uygulamanız gerektiğinin çok iyi tanımlanmış olması, ancak çevik manifestonun da belirttiği gibi, çevik olmak "Bireyler ve etkileşimler süreçlerden ve araçlardan daha önemlidir" ilkesine değer vermek demektir.

* Hiç "proje" yapmayın. Bunun yerine her şey, dağıtılabilecek en küçük parçaya bölünmüş bir "iyileştirme" ya da bir "hata"dır. Bunların temaları (epikler), etiketleri ve bağımlılıkları olabilir. Önceliklendirmeyi iş birimiyle görüşerek yapın, ancak birkaç aydan fazlasını planlamayın.

* SAFe hem süreç değerlendirmesini ve iyileştirmesini doğrudan içine alıyor *hem de* farklı kuruluşlar ve farklı işler için uygun süreç başlangıç noktasının farklı olduğunu kabul ediyor; hangi süreç kombinasyonlarının yaygın olduğunu anlatsa da çerçevesi içinde bile düşük seviyeli ekip sürecini dayatmıyor. Dolayısıyla, hazır bir başlangıç süreci olabildiğince, Çevik Manifesto değerlerinin oldukça sağlam bir somut uygulaması gibi görünüyor.

* WhatsApp yaklaşımını seviyorum. Akıllı insanları işe alın. Bir hata bulunursa, tam orada ve o anda araştırıp düzeltin. 0 hatalı bir birikim listeniz (backlog) olsun. Asgari yazılım ayak izi: ihtiyacınız olmayan yazılımı yığınınıza (stack) koymayın. QA ekibi yok, şelale yok, kanban yok, scrum yok. Çok sayıda küçük, basit dağıtım.

* Ben, Trello'dan fazlasını sunan bir araçla zenginleştirilmiş Kanban benzeri bir yaklaşımı tercih ediyorum. Kişisel favorim Clubhouse. Ayrıca benimsenmesi gereken (ama henüz benimsenmemiş) bir eğilim/zihniyet de http://asyncmanifesto.org/ . Geliştirme ekibinizin herhangi bir bölümü uzaktan çalışıyorsa genellikle şarttır.

* Banka gibi bir kurumsal müşteri için ya da karma donanım/yazılım ortamlarında, küçük alt ekipler için Kanban/Agile görebilirsiniz, ancak asıl proje Prince2 altında yürütülür. Prince2, tek tek görevleri istediğiniz gibi yürütmenize izin verme konusunda oldukça esnektir; yalnızca bunun 'iş gerekçesini' (business case) nasıl etkilediğini gerekçelendirmeden gereksinimleri anında yeniden şekillendirebileceğinizi beklemeyin.

* Getting Things Done (GTD) uygulamaya başladım ve şimdiye kadar harika buldum. David Allen'ın iki kitabını almanızı öneririm. Bunları düzgünce okumak bir hafta sonu, yaklaşımı değiştirmek ise birkaç gün daha sürer.

* Kanban. Doğru yapıldığında, ürün sahibinin veya yöneticinin, devam etmeyen işlerin önceliklerini dinamik olarak yeniden düzenlemesine izin verir, kaynak veya süreç sorunlarının darboğaza yol açtığı yerleri görünür kılar ve o kadar fazla tören (ceremony) yoktur. ... Kanban kesinlikle Scrum'dan çok daha iyi. ... Kanban sürecindeki adımlardan biri, yazılım Üretime (Production) gitmeden önce UAT'dir. UAT WIP Limiti tanımlı bir eşiğin üzerine çıkarsa, bir demo yapma ve nihai onayı vermesi gereken kişileri rahatsız etme zamanı gelmiştir.

* Agile ve Scrum (büyük A/S), agile ve scrum'a (küçük a/s) dönüştü. 'Tek Gerçek ve Kutsal Süreç' yerini kuruluşun üzerinde yineleme yaptığı bir süreçler kümesine bıraktı. Süreç ekibe/kuruluşa uydurulmalıdır. Ekip/kuruluş sürece uydurulmamalıdır. Kişisel olarak, kanban ile çok parçalı tahmin ve tamamlanma tarihlerini öngörmek için Monte Carlo simülasyonlarının karışımıyla iyi sonuç aldım. Şimdiye kadar iyi çalıştı; değişimi yönetirken tamamlanma sürelerini de öngörebiliyorum.

*  Uzun vadeli planlamayı kısa vadeli çıktılara bağlamak için OKR'lere göz atın: https://blog.realkinetic.com/okr-process-489891e6b6a8

* Büyük çabalar için her zaman "şelaleyi tanımla, çeviği inşa et" yaklaşımını benimsedim. Paydaşların nihai üründe keşfetmek isteyebileceği tüm olası yolları, ilk kod satırı yazılmadan önce baştan sıkı bir şekilde ele alıp tam olarak listelemez ve doğrulamazsanız, "çevik" kısım yalnızca, genel çabada şu an bulunduğunuz noktaya göre, asgari uygulanabilir ürünü (minimum viable product) sunmak için bu şeylerden hangilerinin en kritik sayıldığı konusunda yön değiştirmekten ibaret olmalıdır.

* Hizmet olarak projeler (danışmanlık gibi) için kanban kullanın, ancak epikleri ve sprintleri dahil edin; epikler müşteriye yalnızca "aşamalar" olarak iletilir, sprintler ise geliştirici ekibine içseldir. Proje Yöneticiniz (PM) de en azından biraz çözüm üretebilmelidir. Çalıştığım en iyi projeler, PM'in aynı zamanda Çözüm Mimarı (SA) olduğu projelerdi. Her projeye bir teknik lider (TL) atanır. Bu kişi PM/SA'nın sağ koludur ve başvurulan kişidir. TL, SA'nın vizyonunun tasarımını ve uygulamasını üstlenir. Ayrıca geliştirici ekibine görev dağıtımını yönetir ve onlar için yükseltme noktasıdır. TL, müşterinin karşısına çıkıp teknik jargonu müşterinin anlayacağı şekilde açıklayabilmelidir. Yukarıdakinin danışmanlıkta 2-3 milyon dolarlık bütçe aralığındaki projelerde çok iyi çalıştığını gördüm.

* Önemli sorular şunlardır: Dağıtık ekipleriniz mi var yoksa aynı yerde çalışan ekipleriniz mi? Ekip üyelerinin olgunluğu, BT'deki deneyim yılları, birlikte çalışma süresi? Ekip üyeleri arasında, ekipler arasında ve ekipler ile yönetim arasında mevcut iş birliği ve iletişim sorunları? Bu sorular üzerinde analiz yapmaya zaman ayırırsanız, başarı şansınız yüksektir.
