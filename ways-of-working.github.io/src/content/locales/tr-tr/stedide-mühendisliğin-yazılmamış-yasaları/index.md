# Stedi'de mühendisliğin yazılmamış yasaları

Bu doküman, Stedi'nin mühendislik kültürünün temel taşlarını ortaya koyar. Bu
çerçeveyi izlemenin bir sonucu olarak, ürün geliştirme zaman zaman ani bir
duraklamaya girebilir. İşin kendisi sıkıcı ve sinir bozucu olabilir. İlerleme,
diğer yöntemler kullanıldığında gerekecek sürenin kat kat fazlasını
alabilir.

Bu etki kısa vadelidir, önemsizdir ve nihayetinde alakasızdır. Çerçeve, uzun
vadeli hedeflerimizle örtüşür; bu boyutlarda yüksek bir çıtayı korumaktan daha
önemli hiçbir şey yoktur.

İlkeler ile tercihler arasındaki fark budur: ilkeler, maliyeti ne olursa olsun
yaptığınız şeylerdir – geri kalan her şey yalnızca bir tercihtir.

### Temel esaslar

* Uzun vadeli operasyonel angaryayı en aza indirin.

* İsrafı ortadan kaldırın.

### Uygulamalar

Aşağıdaki uygulamalar, tüm takımlardan beklenen asgari düzeyi temsil eder:

* Güvenlik sıfırıncı iştir.

  * Sistemlerimizi güvence altına almaktan daha önemli hiçbir şey yoktur.

* Nöbeti (on-call) önceliklendirin.

  * Kapsamlı ve pragmatik uyarı ve alarm mekanizmaları uygulayın.

  * Uyarılar ve alarmlar için temel seviyenin sıfır olması beklenir.

  * Güvenlik dışında her şeyden önce, çağrıların (page) nedenlerini hafifletecek
    işleri önceliklendirin.

* Tüm altyapıyı kod olarak tanımlayın.

  * Derleme ve dağıtım hatlarından operasyonel gösterge panolarına kadar tüm
    üretim altyapısını kod olarak tanımlayın.

  * Bağımlılık güncellemelerini ve üretime dağıtımları otomatikleştirin.

  * Arşivlenmemiş tüm depolardaki bağımlılıkları güncel tutun.

  * Bağımlılıklar tek tek veya toplu olarak, gerçek zamanlı olarak veya bir
    gecikmeye tabi olarak (güvenlik ya da kolaylık için) güncellenebilir, ancak
    süreç otomatik olmalıdır.

* Servis metriklerini, derleme sürelerini ve altyapı maliyetlerini inceleyin.

  * Servis metriklerini, derleme sürelerini ve altyapı maliyetlerini (hem
    istek başına hem de toplam harcama) gözden geçirin.

  * Amaç, azalan getirili sınırsız yatırımla bu metrikleri kesin olarak en aza
    indirmek değil, yapılandırmada veya uygulamada gereksiz israfa neden olan
    kusurları ortaya çıkarmaktır.

* Acıyı öne çekin.

  * Bir servisin geleceği güvence altına alındığında (yani GA'ya ulaştığında
    veya yakında ulaşacağında), zamanla zorlaşan teknik sorunları (örneğin geriye
    dönük uyumsuz değişiklikler; büyük mimari eksiklikler) öne çekin.

### Uygulamalar için uygulamalar

‘Elinden gelenin en iyisi’ etkisizdir – eğer ‘elinden gelenin en iyisi’ yeterli
olsaydı, her şey şimdiye kadar yerli yerinde olurdu!

Bunun yerine, sürekli iyileştirme için mekanizmalar uygulayın – genel olarak:
mümkün olan her yerde önleyici kontroller ve/veya tespit edici kontroller; her
istisna için de bir kök neden analizi süreci.

## Bileşen seçimi

Entropiye karşı mücadelede, bileşen türleri için aşağıdaki önceliklendirme
çerçevesini kullanırız:

* Yönetilen, ‘sunucusuz’ (serverless) yapı taşları.

  * Mümkün olan her yerde, işlevsellikten ödün vermek pahasına bile olsa,
    yönetilen, sunucusuz (‘kullanıma dayalı fiyatlandırma ve çok az kapasite
    planlaması gerektiren veya hiç gerektirmeyen’ olarak tanımlanır) yapı
    taşlarını kullanın.

  * Bu yönetilen servis seçenekleri içinde, belirli bir kullanım senaryosuna
    uyan en üst düzey yapı taşını kullanın.

* Açık kaynak kütüphaneler ve açık standartlar.

  * Uygun bir yönetilen servis bulunamadığında, mümkün olan her yerde açık
    kaynak kütüphaneleri kullanın ve açık standartları benimseyin.

* Kendi kodumuz ve formatlarımız.

  * Diğer tüm seçenekler tükendiğinde, onu kendimiz inşa ederiz.

### Bileşen kaynakları için seçim çerçevesi

* Daha çekici veya daha popüler alternatifler olsa bile, kendi alanının en
  iyileri arasından seçim yapmak yerine uyumlu bir bileşen kümesi için
  optimizasyon yapın.

* Bir bileşen kümesi seçerken, Stedi ile felsefi olarak uyumlu, yüksek hızlı
  kuruluşlar tarafından oluşturulan, sürekli bileşik getiri sağlayan
  ekosistemlere yatırım yapın. Mevcut ekosistemler arasında AWS (altyapı) ve
  GitHub (kaynak kontrolü, derleme ve dağıtım) bulunur.

* Yeni ekosistemleri bir sistemin ortasında değil, net bir sınırda devreye
  alın (örneğin kodun kaynak kontrolü, derlemesi ve dağıtımı için GitHub; kodu
  çalıştırmak için AWS). Örneğin, aksi halde tamamen AWS olan bir arka uçta
  PlanetScale üzerinde barındırılan bir veritabanı kullanmayız.

## Yeniden düzenlemeler (Refactors)

Bir şeyi inşa etmenin daha uygun yollarını (yani yukarıda listelenen çerçeveye
göre daha uygun yollarını) çoğu zaman başladıktan sonra ya da bitirdikten sonra
fark ederiz. Örneğin, kendi kodumuzu yazarak başlayıp, daha sonra yazdığımız
şeyin aslında bir açık kaynak kütüphaneye benzediğini fark edebiliriz.

Yeniden düzenleme:

* zamanla kolaylaşacaksa, kolaylaşana kadar bekleriz.

* zamanla zorlaşacaksa, gecikmeden yaparız.

Genel olarak, bir yeniden düzenlemeyi değerlendirirken çerçeve şudur: bugün,
şimdi bildiğimiz her şeyi bilerek yeniden başlıyor olsaydık, düşündüğümüz bu yeni
yöntemle inşa eder miydik? Cevap evet ise, zamanla kolaylaşacak mı yoksa
zorlaşacak mı? Yeni yöntemle inşa edecekseniz ve zamanla zorlaşacaksa, hemen
yapın.

Bununla birlikte, büyük ölçekli yatay geçişler (işlevsel olarak eşdeğer bir
müşteri deneyimiyle sonuçlanan olduğu gibi taşıma) son derece maliyetlidir.
Mümkün olduğunda bunlardan kaçınmaya çalışırız.


## İletişim


### Ödünleşimleri (tradeoff) tartışma

Yazılım geliştirmenin tüm yaklaşımları gibi, Stedi'nin yaklaşımı da – aşağıdakilerle
sınırlı olmamak üzere – birçok ödünleşim getirir:

* Yönetilen servisler, açık kaynak kütüphaneler ve açık standartlar çoğu zaman
  dik öğrenme eğrilerine ve zayıf dokümantasyona sahiptir; çoğu zaman esnek
  değildir ve işlevsellikten yoksundur.

* Yönetilen servislerin test edilmesi daha zordur, üzerlerinde yineleme yapmak
  daha yavaştır ve teşhis edilmeleri daha zordur; pahalıdırlar ve yol haritaları
  öngörülemezdir.

* Altyapıyı kod olarak sürdürmek sıkıcı ve acı vericidir.

* Otomatik bağımlılık güncellemeleri dikkat dağıtıcıdır ve hataya açıktır.

Bu aynı ödünleşimler tekrar tekrar karşımıza çıkacaktır; bunları her
aşamada sıralamak dikkat dağıtıcı ve moral bozucudur. Bunun yerine, tartışmaları
hafifletmeye odaklayın. Örneğin:

* “Bu yönetilen servisin birim testinin zor olacağını göz önünde bulundurursak,
  güvenle nasıl yayın yapabileceğimize dair bir plan oluşturalım.”

* “Bulut dağıtımı geri bildirim döngüsü yerel geliştirmeden daha yavaş olduğu
  için, bunu hızlandıracak araçlara yatırım yapmalıyız.”

* “Bu AWS kütüphanesinin dokümantasyonu yetersiz ve güncel değil; bu yüzden
  bağlamı kaybetmeden önce erken ve sık sık katkıda bulunduğumuzdan emin
  olalım.”

* “Bu AWS servisi ileride isteyeceğimiz bu özelliği desteklemiyor; bu yüzden
  kendimiz inşa etmeden önce yol haritalarında olup olmadığını görmek için AWS
  ürün yöneticisi (PM) ile bir toplantı planlayalım.”

### Engelleri tartışma

Teknoloji hızla evrilir. Bugün kullandığımız tüm özellikler ve işlevler bir
zamanlar mevcut değildi; bugün var olmayan özellikler ve işlevler yarın var
olabilir. Hepsinden önemlisi, bugün var olmadığını düşündüğünüz özellikler ve
işlevler zaten mevcut olabilir.

Bir engelle ya da görünürde bir çıkmazla karşılaştığınızda – örneğin belirli bir
yönetilen servisin veya kütüphanenin bir şeyi yapamadığı görüldüğünde – bir
şeyin desteklenmediğini kesin olarak belirlediğiniz durum ile aklınıza gelen
fikirleri tükettiğiniz ama bunun mümkün olmadığını kesin olarak kanıtlamadığınız
durum arasında ayrım yapın.

Başka bir deyişle: ‘Kanıt yokluğu’, ‘yokluğun kanıtı’ değildir. İmkânsızlıklara
dair yanlış kararlar bizim için son derece maliyetlidir; özellikle de Stedi'nin
bir köşesindeki yanlış karar tüm Stedi'ye yayıldığı için.

Bir şey, bunun mümkün olmadığını doğrulayan kaynak dokümantasyonuna bir bağlantı
verebildiğinizde kesindir.

* Kabul edilebilir: “Bir Lambda 15 dakikadan uzun çalışamaz – bkz. dokümantasyon:
  Function timeout – 900 seconds (15 minutes).”

* Kabul edilemez: “X-ray hesaplar arası izlemeleri desteklemiyor [kaynak yok].”

Birçok şey denediğinizde ancak çalıştıramadığınızda, bu kesin değildir.

* Kabul edilebilir: “Bu AWS kaynağını kiracı kapsamlı bir rol üzerinden
  kilitlemeyi başaramadım. Denediklerim şunlar…”

* Kabul edilemez: “Kiracı kapsamlı IAM erişimi bunun için işe yaramaz.”

Birçok şey denediyseniz ve bir şeyi çalıştıramadıysanız, bir yerde şunu paylaşın:
“Bunu çalıştıramadım ve fikir/zaman açısından tükenmek üzereyim. Denediklerim
şunlar…” Burada itibarınızı kaybetmenin en hızlı yolu, bunu destekleyecek işi
yapmadan, bir şeyin mümkün olmadığını yanlış ve otoriter bir şekilde ilan
etmektir.

Öte yandan, bir şeyin destekleyici dokümantasyon olmadan imkânsız olarak ilan
edildiğini görürseniz, dokümantasyonu isteyin. Bunun olduğunu görüp de
desteklemek için kanıt istemezseniz, teknik titizlik çıtamızı düşürmüş olursunuz.

### Yazılı iletişim

“Önemli şeyleri yazın” standardımız, “önceden gerçekleştirilmiş eylemleri
kaydedin” anlamına gelmez.

Yazmanın en önemli işlevi, bir düşünme aracı olmasıdır. Buradan, yazmanın
özellikle yazılım geliştirmede hemen her zaman eylemden önce gelmesi gerektiği
sonucu çıkar.

Paul Graham bunu bir denemesinde güzelce açıkladı; aşağıya o denemeden
aldığım pasajları aktarıyorum:

“Bir şey hakkında yazmak, hatta iyi bildiğiniz bir şey hakkında yazmak bile,
genellikle size onu sandığınız kadar iyi bilmediğinizi gösterir. Fikirleri
sözcüklere dökmek çetin bir sınavdır.

Bir şeyi yayımladığınızda, yazdığınız her şeyin yazmadan önce düşündüğünüz şey
olduğu kabul edilir. Bunlar sizin fikirlerinizdi ve şimdi onları ifade ettiniz.
Ama bunun doğru olmadığını biliyorsunuz.

Yazmayı bu kadar titiz kılan yalnızca fikirlerinizi belirli sözcüklere
bağlamak zorunda olmanız değil. Asıl sınav, yazdığınızı okumaktır. Zihninizde
olanlardan hiçbir şey bilmeyen, yalnızca yazdıklarınızı bilen tarafsız bir
okuyucu gibi davranmanız gerekir.

Düşünceleri o kadar mükemmel biçimlenmiş olan, düşünceleri doğrudan sözcüklere
akan insanlar olabilir. Ama ben bunu yapabilen kimseyi tanımadım ve bunu
yapabildiğini söyleyen biriyle karşılaşsam, bu onun yeteneğinden çok sınırlarının
kanıtı gibi görünürdü. Gerçekten de bu, filmlerde bir klişedir: zor bir şeyi
yapmak için bir planı olduğunu iddia eden ve daha fazla sorgulandığında
başına vurup “Hepsi burada” diyen adam. Filmi izleyen herkes bunun ne anlama
geldiğini bilir. En iyi ihtimalle plan belirsiz ve eksiktir. Büyük ihtimalle onu
tamamen geçersiz kılan keşfedilmemiş bir kusur vardır.

Kesin olarak tanımlanmış alanlarda, tam fikirleri kafanızda oluşturmak
mümkündür. İnsanlar örneğin kafalarında satranç oynayabilir. Matematikçiler de
kafalarında bir miktar matematik yapabilir, ancak belirli bir uzunluğun
üzerindeki bir ispatı yazana kadar kendilerinden emin olamıyor gibi
görünürler. Ama bu yalnızca resmî bir dille ifade edebileceğiniz fikirlerle
mümkün görünüyor.

Bu oldukça bariz noktayı oturtmak için bu kadar uzun zaman harcamamın nedeni,
birçok insanı şaşırtacak başka bir sonuca götürmesidir. Fikirlerinizi yazıya
dökmek onları her zaman daha kesin ve daha eksiksiz kılıyorsa, bir konu hakkında
yazmamış hiç kimsenin o konuda tam biçimlenmiş fikirleri yoktur. Ve hiç yazmayan
biri, önemsiz olmayan hiçbir şey hakkında tam biçimlenmiş fikirlere sahip
değildir.

Onlara öyle geliyor, özellikle de kendi düşüncelerini eleştirel biçimde
incelemeye alışkın değillerse. Fikirler eksiksiz hissettirebilir. Onların
eksik olduğunu ancak sözcüklere dökmeye çalıştığınızda keşfedersiniz. Yani
fikirlerinizi asla bu sınava tabi tutmazsanız, yalnızca asla tam biçimlenmiş
fikirlere sahip olmakla kalmaz, bunu fark etmezsiniz de.

Fikirleri sözcüklere dökmek elbette doğru olacaklarının garantisi değildir.
Hiç de öyle değil. Ama yeterli bir koşul olmasa da, gerekli bir koşuldur.”

Bir doküman yazmak yüzeysel bir jest değildir ve birinden bir konuda doküman
istemek bir ceza ya da kontrol mekanizması değildir. Doküman yazmak şunların bir
yoludur:

* gereksinimleri ve varsayımları ortaya çıkarmak ve

* bu gereksinimlerden ve varsayımlardan doğan akıl yürütmenin netliğini sağlamak.

Bu adım olmadan, yazılımımızın uzun vadede istediğimiz sonuçları sunma şansı
çok azdır.

Bir dokümanın mutlaka düzyazı biçiminde olması gerekmediğini unutmayın – bazı
durumlarda bir doküman için doğru biçim, kısıtlamaların, ilkelerin veya
gereksinimlerin madde işaretli listeleriyle önerilen bir API belirtimi olabilir.
Bir dokümanın amacı, düşüncenizi somutlaştırmak ve başkalarıyla paylaşmaktır.

Son bir düşünce olarak, burada herkesin doküman yazması gerekmez. Bazı insanlar
yalnızca uygulamak ister ve buna da bolca yer vardır – ancak yalnızca
uygulamak istiyorsanız, başkasının dokümanında açıklanan plan, mimari veya
uygulama üzerinde çalışıyor olacaksınız. Alanımız çok karmaşık ve hedeflerimiz
yazılımı gelişigüzel inşa edemeyecek kadar büyük.
