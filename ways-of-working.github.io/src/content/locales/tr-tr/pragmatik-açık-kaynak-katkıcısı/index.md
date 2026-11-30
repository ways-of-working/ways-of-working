# Pragmatik Açık Kaynak Katkıcısı (The Pragmatic Open Source Contributor)

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Odak için alıntılanmış ve düzenlenmiştir.

İçindekiler:

* Adım 0: Hukuk birimiyle konuşun
* Adım 1: Arazinin durumunu öğrenin
* Adım 2: Bakımcıların desteğini kazanın
* Adım 3: İşi yapın
* Adım 4: Diğer işleri yapın
* Adım 5: Bitiş çizgisi
* Adım 6: Bağlayıp bitirin

Bazen maaşlı programcıların, aşağıdaki nedenlerin bir kısmı ya da tümü yüzünden açık kaynak kodunu düzeltmekten veya genişletmekten çekindiği izlenimine kapılıyorum:

* Bunun işlerinin bir parçası olduğunu düşünmüyorlar.

* İşverenleri bunun işlerinin bir parçası olduğunu düşünmüyor ve/veya gerekli hukuki altyapıya ve istenceye sahip değil.

* Geçmişte reddedilen ya da görmezden gelinen yama (patch) isteklerinden dolayı hayal kırıklığına uğradılar.

* Sürecin tamamı için gereken zaman taahhüdünden endişe ediyorlar.

Bunlar anlaşılır engeller ve ben bunları ortadan kaldırmak istiyorum. Daha genel olarak konuşursak, bu rehber için iki hedefim var.

Birincisi, açık kaynak yazılımın temsil ettiği ortak bilginin beslenmesini teşvik etmeyi umuyorum. Özellikle büyük ölçekli ortamlarda çalışıyorsanız ya da gelecek vaat eden yeni teknolojileri erken benimseyenlerdenseniz, herkesin yararlanabileceği sorunları ve iyileştirme alanlarını fark etmek için harika bir fırsatınız var.

İkincisi, bu tür işi başarıyla yapmak için bir oyun planı sunmayı ve sizden neler beklenebileceğine ve sizden neler beklendiğine dair beklentileri belirlemeyi amaçlıyorum. Yıllar içinde pek çok projeye katkıda bulundum; genellikle sorunumun %95'ini çözen bir kod bulup kalan %5'lik farkı geri katkı olarak sunma örüntüsünü izledim. Ayrıca, kamuya açık katkıların ve dağıtık eşgüdümün olağan durum olduğu tek bir açık kaynak topluluğunda, OpenStack'te, daha kapsamlı çalıştım.


## Adım 0: Hukuk birimiyle konuşun

**Başka herhangi bir şey yapmadan önce hukuk biriminizden onay alın.** Katkıda bulunduğunuz proje bir Katkıcı Lisans Sözleşmesi'ne (Contributor License Agreement, CLA) sahip olmasa bile, şirketinize ya da kendinize risk eklemediğinizden emin olma yükümlülüğünüz vardır. İdeal olarak bu görüşme, gözden geçirilmiş CLA'ları imzalama onayıyla sonuçlanır; proje destekliyorsa Şirket CLA'ları (CCLA), ekibinize yeni katılanlar için lisansların kendi kendine yönetilmesini sağlayabilir ve tek bir çalışana bağlı bireysel CLA'lardan çok daha geleceğe dayanıklıdır.

Bu biraz zorlu bir mücadele olabilir, ama deneyimlerime göre çoğunlukla bir zaman mücadelesidir. Tüm paydaşlara açık kaynağa geri katkı vermenin iş gerekçesini ve olası riskleri anlatırken biraz sabra ihtiyacınız olabilir. Genellikle şu argümana dayanırım:

* Şu anda X açık kaynak sistemini kullanıyoruz ve bu sistem yetenekleri ve maliyet verimliliği sayesinde iş değeri sağlıyor; yani genellikle ücretsiz, yani "bira gibi bedava".

* Ancak değişiklik yapılmadan bazı yeni iş kullanım durumlarını karşılayamıyor.

* Değişiklik çabası, kısıtı dolanmak için gereken çabaya göre küçük.

* Tescilli (özel) kodu açığa çıkarmamız gerekmiyor ve açığa çıkarmayacağız.

* Kodu özel olarak uyarlamak (fork etmek) uzun vadeli bir bakım yükü getirir ve risk ekler. X'in gelecekte, uyarlamalarımızın önemli ölçüde yeniden işlenmesini gerektirecek ve dolayısıyla güvenlik yükseltmelerini yapmamızı engelleyecek biçimde değiştirilmesi muhtemeldir.

* Kodu herkese açık biçimde uyarlamak bu riski azaltır ve (özellikle X sektörde iyi biliniyorsa) şirketin görünürlüğünü artırarak yeni yetenekleri çekmeye bile hizmet edebilir.

* Dolayısıyla X'e katkıda bulunmak işletmenin çıkarınadır.

**Yeterli motivasyon olduğunda bu argümanın başarısız olduğunu hiç görmedim.** Yine de istisnalar olduğundan eminim. Hatırlanması gereken bir şey, işi fiilen yapmayı savunmadığınız, zaman taahhüdünü ya da yatırım getirisini tahmin etmediğiniz; yalnızca seçenek için bir gerekçe sunduğunuzdur. Bununla birlikte, yapabileceğiniz katkı türlerine dair somut örnekler vermeye hazırlıklı olmalısınız.

## Adım 1: Arazinin durumunu öğrenin

**Geliştiricilerin çoğu zaman bu adımı atlayıp doğrudan yama göndermeye geçtiğini görüyorum.** Bu, hem sizin hem de bakımcılar (maintainers) için hayal kırıklığına yol açabilir. Tanımlı bir katkı sürecine hızlıca göz atmak ve kendinizi bakımcıların yerine koymak çoğunlukla bu sorunları önler.

**Katkı süreci nedir?** Önce bir CLA imzalamanız gerekiyor mu? Depoda pull request'ler kabul ediliyor mu? Dışarıdan gelen katkılara örnekler bulabiliyor musunuz? Bakımcılar katkı isteğine nasıl yanıt verdi? Bundan öğrenebileceğiniz bir şey var mı?

**Bakımcılar ne kadar etkin?** Yamaları günlük olarak mı inceliyorlar, yoksa daha mı düzensiz görünüyor? Sorulara nasıl ve ne zaman yanıt verdiklerinde herhangi bir örüntü fark edebiliyor musunuz? Paylaşımlı bir bakımcı modeli mi var, yoksa tek bir sahip mi? Paylaşımlıysa, son zamanlarda en etkin görünen kim?

**Bu gerçekçi olarak ne kadar sürecek?** Bir pull request'in açılmasıyla birleştirilmesi arasındaki gecikme nedir? Bunun ne kadarı yama yazarını beklemekten, ne kadarı bakımcıların geri bildiriminden kaynaklanıyor? Kaç yama yapmanız gerekeceğini düşünüyorsunuz ve bunların art arda mı yapılması gerekiyor? Bunlardan genellikle kabaca bir tahmin elde edebilirsiniz, ayrıca benim bir sezgisel kuralım da var: bir hata düzeltmesinin kabul edilmesi için iki haftadan bir aya, büyük bir özellik çalışması için üç aydan bir yıla kadar süre bekleyin. Bunun büyük kısmı, sürece ne kadar dikkat ayırdığınıza bağlıdır.

## Adım 2: Bakımcıların desteğini kazanın

**Küçük değişiklikler için bu adımı genellikle atlayabilirsiniz.** Ancak kod tabanında önemli değişiklikler yapmayı düşünüyorsanız, burada zaman yatırmak tüm süreci çok daha sorunsuz hale getirir. Amacınız, değişikliğinizin savunuculuğunu üstlenecek en az bir bakımcı bulmaktır.

**Bakımcılarla onların bulunduğu yerde buluşun.** Değişiklikleri koordine etmek ve bilgi paylaşmak için kullandıkları bir Slack kanalı var mı? İki haftada bir yapılan bir özel ilgi grubu (SIG) toplantısı? Bir e-posta listesi? Tercih ettikleri iletişim yöntemini bulun ve ardından kendinizi tanıtın. Kim olduğunuza, projeye neden katkıda bulunmak istediğinize ve hangi sorunu çözmeye çalıştığınıza dair biraz bilgi verin.

**Resmî öneri sürecini izleyin.** Proje bir öneri sistemi kullanıyorsa (örn. Kubernetes Enhancement Proposal [KEP], yani Kubernetes Geliştirme Önerisi), bir öneriyi nasıl göndereceğinizi öğrenin. Öneri yapmadan önce bakımcılarla konuşabilir ya da öneriyi gönderdikten sonra onları bilgilendirebilirsiniz. Yine de burada bir "sıcak devir teslimin" önemli olduğunu düşünüyorum; yani bakımcılara bizzat ulaşıp tartışmaya açık olduğunuzu ve önemli bir katkı sürecine girmeye ciddi olarak niyetlendiğinizi bildirmek.

**Kapsam üzerinde anlaşın ve bir kayıt izi bırakın.** Bakımcılarla konuşmalarınızda katkınızın kapsamının ne olacağı ve önemlisi neyin kapsam dışı sayılabileceği konusunda anlaşmaya varırsanız, bunu herkese açık bir yere yazdığınızdan emin olun. Bu, ileride işi inceleyebilecek diğer bakımcılara bağlam sağlamak için yararlı olabilir. Genellikle bu bilgi, böyle bir süreç varsa bir öneri belgesinde de yer almalıdır, ancak başka kayıtlara sahip olmak yine de yararlıdır.

## Adım 3: İşi yapın

**Fork etmekten korkmayın.** Bazı insanlar "fork" sözcüğünden ürker. Şahsen, açık kaynak katkıları üzerinde çalışırken projeyi her zaman fork ederim, yamaları orada yaparım ve fork'u bir süre şirket içinde kullanırım. Teslim hızı (yamanızdan hemen yararlanmak) ile bakım yükü (fork'unuzu yükseltmeler boyunca taşımak) arasında bir ödünleşim yapıyorsunuz; benim çalıştığım yerlerde, yukarı akış (upstream) değişikliklerini ne sıklıkla çekmeyi beklediğinize bağlı olarak genellikle ilki ikincisine baskın gelir. Şirket içinde fork etmek, yamaları yukarı akışa göndermeden önce değişikliklerinizi gerçek bir ortamda sınamanıza da olanak tanır. Bu yolla sık sık hatalar buluyorum ya da bir şeyin pratikte nasıl çalıştığına dair yanlış varsayımları düzeltebiliyorum.

**İstediğiniz özgül sonuçtan geriye doğru çalışın.** Bu sonuca (ve belki diğerlerine de) yardımcı olan genel bir mekanizma bulmaya çalışın. Örneğin, bu eski webpack yamasında istediğim şey, webpack tarafından derlenen dosyaların adına bir Git commit SHA'sı koymanın bir yoluydu. Bu durumu açıkça kodlamak yerine, eklentilerin yeni dosya adı deseni yer tutucuları için destek sağlamasına olanak tanıyan bir yol önerdim. Bu, ihtiyacımı ayrı bir eklentide karşılamamı sağladı ve yıllar içinde başkaları için de yararlı olmuş görünüyor.

**Test ekleyin.** Bir kodda hata bulduysanız, bu muhtemelen o davranış için yeterince iyi bir test olmadığı anlamına gelir. Yamanız olmadan başarısız olan, yamanızla başarılı olan bir test ekleyin. Yeni işlevsellik ekliyorsanız, iyi bir kapsama sahip olduğunuzdan emin olun. Kodunuzdaki hatalardan sonuçta bakımcılar sorumlu olacak ve sizin göreviniz bu yükü olabildiğince azaltmaktır. Bazen ihtiyaç duyduğunuz testleri ifade edecek uygun bir test altyapısı bulunmayabilir. Bu durumda, nasıl ilerleneceği konusunda görüşlerini sormak için bakımcılara ulaşın; çoğunlukla kodun o yönünü test etmek için genel bir çözüm bulmaya çalıştıklarından daha az test kapsamına razı olurlar.

**Her yamayı tek bir atomik değişiklikle sınırlı tutun.** Buradaki "değişiklik" tanımı yoruma açıktır. Bir açık kaynak projesinde yoğun biçimde çalışıyorsanız ve kodun birçok alanına dokunan büyük bir özellik uyguluyorsanız, uygulamanın her parçasını kod tabanının bir alt kümesini hedefleyen tek bir yamaya bölmelisiniz. Bu, çalışmanızın daha geniş bağlamı biliniyorsa ve resmî olarak izleniyorsa en iyi sonucu verir; her projede bu altyapı bulunmaz. Ben yamalarımı, inceleyen kişi için bağlam yükünü en aza indirmek üzere kapsamlı tutmayı severim. Örneğin daha büyük bir özellik üzerinde çalışırken, önce özelliğin uygulanmasını kolaylaştıracak (oldukça büyük) bir yeniden düzenleme belirledim. O değişiklik için bir yama, ardından asgari özellik uygulaması için bir yama gönderdim.

**Atomik değişikliğiniz yine de büyükse, onu yinelemeli commit'lere bölün.** İkinci örnekteki yamada, incelemeyi ve düşünce sürecini görmeyi kolaylaştırmak için onu birkaç commit'e böldüm. Bu commit'leri ayrı pull request'lere de bölebilirdim, ancak her şeyin üzerine atıfta bulunulabilecek ve yinelemeler yapılabilecek tek bir pull request'te olması bana (inceleyenler için) bilişsel yükü azaltıyor gibi göründü. Commit'leri bu şekilde yapılandırdıysanız, daha sonra her zaman ayrı isteklere bölebilirsiniz.

**Yeniden düzenlemeyi asgari düzeyde tutun.** Kodunuzla özellikle ilgili olmayan diğer alanları "temizlemek" isteyebilirsiniz. Zor olabilir, ama bu dürtülere teslim olmamaya çalışmalısınız. Gereksiz her yeniden düzenleme, özellikle kodun okunabilirliği veya biçimiyle ilgiliyse, inceleyenin yapması gereken işi artırır ve yamanızla gerçekte neyi başarmaya çalıştığınızın mesajını bozar. Yeniden düzenlemeyi yalnızca değişikliğinizi mümkün kılmak için gerekli olanla sınırlayın. Daha sonra isterseniz geri dönüp yeniden düzenlemeyi yapabilirsiniz. Yama istekleri, bakımcılara gelecekte böyle bir yeniden düzenlemeye nasıl bakacaklarını sormak için de iyi bir fırsattır; böylece erken bir destek alabilirsiniz.

**Geriye dönük uyumluluğu koruyun.** Açık kaynak projeleri geniş çapta kullanılır ve bugün hangi yollarla kullanıldıklarını bilemezsiniz. Muhtemelen bir noktada, bir kütüphanenin ana sürüm numarasını artırmadan varsayılan davranışını ya da API yüzeyini değiştirmesi yüzünden zarar görmüşsünüzdür. Ana sürümler bir açık kaynak kod tabanı için büyük adımlardır ve değişikliğinizi uyumluluğu bozan bir sürüme bağlarsanız, değişikliğinizin kullanıma sunulma gecikmesi çok büyük ölçüde artar. Bu nedenle, yaptığınız şeyin mevcut davranışı bozmadığından emin olmak için çalışın.

## Adım 4: Diğer işleri yapın

**İyi dokümantasyon yazın.** Projeye eklediğiniz her yeni yetenek için doküman yazmalısınız. Bazen tamamen yeni bir dokümantasyon bölümü eklemeniz gerekir! Dokümantasyonun yararlarını ve eksikliğinin ne kadar sinir bozucu olabileceğini savunmam gerektiğini sanmıyorum. Bu sizin için özellikle zor bir görevse, günümüzde büyük dil modellerinin (LLM) doküman yazmada oldukça iyi olduğunu ve bir özelliğin nasıl çalıştığını daha tüketilebilir bir biçimde özetlemek için iyi bir araç olabileceğini tahmin ediyorum. Bunu henüz kendim denemedim ve tüm dokümantasyonu hâlâ elle yazıyorum.

**Örnekler de dokümantasyondur.** Genellikle açık kaynak kodu için teknik dokümantasyon "teknik başvuru" türündedir. Ancak bu, dokümantasyonun yalnızca bir türüdür. Örnekler daha çok "nasıl yapılır" tadı katar ve bazen göstermek gerçekten anlatmaktan daha iyidir. Koda bir özellik daha ekliyorsanız, nasıl kullanılacağına dair bazı örnekler sunmalısınız.

## Adım 5: Bitiş çizgisi

**Bakımcılara proaktif olarak ulaşın.** Daha büyük bir değişiklikse, 2. Adım'da kurduğunuz kanalları ve bağlantıları kullanın. Bakımcılar değişikliğinizi kendi süreçlerinin bir parçası olarak resmî olarak tartışmak isteyebilir ve yamanızın incelemeye hazır olduğunu önceden haber vermek, onun önceliğini belirlemelerine yardımcı olabilir. Daha küçük değişiklikler için bunu genellikle yapmam, çünkü esasen yama isteğinin kendisi aracılığıyla zaten bilgilendirildikleri bir şey için bakımcılara mesaj atmanın biraz can sıkıcı olduğunu düşünüyorum.

**Görünürlüğü artırmak için düzenli aralıklarla nazikçe sorun.** Bir yama isteğime göz atacak kimseyi bulmakta zorlanıyorsam, genellikle bir iki hafta bekler, ardından bazı bakımcılara nazikçe mesaj atar, yamaya bir göz atmalarını ya da yapmam gereken başka bir şey olup olmadığını rica ederim. İlk seferde işe yaramazsa, bir hafta kadar sonra tekrar yaparım. Bir ay kadar geçerse, daha yaratıcı olmaya başlar ve onlara başka uygun bir herkese açık sosyal kanaldan ulaşıp ulaşamayacağıma bakarım. Daima kibar olun ve kesinlikle ısrarcı olmayın; projeye yardım ettiğinizi düşünseniz bile bakımcıların zamanını ve dikkatini de alıyorsunuz.

**Bakımcıların dikkatini çeker çekmez harekete geçin.** Özellikle daha büyük isteklerde, kodunuzun ilk gözden geçirmesini aldıysanız, geri bildirime bir gün kadar içinde yanıt vermeye çalışın. Bu, yama konuşmasını herkes için oldukça taze tutar. Bakımcı, kodunuzu inceleyerek çalışmanız hakkında bağlam oluşturmak için zaman harcadı ve deneyimlerime göre yorumların hızla takip edilmesini takdir ediyorlar. Kendi iş taahhütlerinize bağlı olarak bunu dengelemek zor olabilir. Bir yama son aşamalarındayken tampon olarak ayrılmış bir miktar iş zamanım olması gerektiği yönünde beklenti oluşturmaya çalışırım.

## Adım 6: Bağlayıp bitirin

**Buraya kadar geldiyseniz, yamanız kabul edildi!** O birleştirmenin başarıyla tamamlandığını gördüğünüzde her zaman harika bir his (rahatlama mı?) olur. Bu her zaman olmaz; yıllardır bekleyen ve üzerlerine ara sıra üzgün "+1" yorumları gelen bazı pull request'lerim var. Pragmatik bir katkıcı olarak bu çok büyük bir sorun değildir, çünkü bu genellikle kodun evrim hızının düşük olduğunu ve dolayısıyla kendi fork'unuzu sürdürmenin çok fazla iş olmadığını gösterir.

**Kodunuzu inceleyen bakımcılara teşekkür edin.** Bakımcı olmak çoğu zaman karşılığı verilmeyen bir iştir, bu yüzden içten bir teşekkürün çok yol aldığını düşünüyorum. Açık kaynak bakımcılarıyla yaptığım kod incelemelerinden sıklıkla çok şey öğrenirim ve bunu bir hediye olarak görürüm. Yama konuşmanıza bir teşekkür bırakabilir ya da onlarla geçmiş iletişiminize göre hangisi daha uygunsa doğrudan ulaşabilirsiniz.

**Otobüs faktörünüzü (bus factor) azaltın.** Daha uzun bir ilgili özellikler kümesi üzerinde çalışmaya başladınız mı? Öyleyse, işin sonraki adımlarının neler olduğunu bir yerde açıkça belgelediğinizden emin olun. Birçok şey olabilir. Tüm dikkatinizi çeken başka iş taahhütlerine girebilirsiniz, işten çıkarılabilirsiniz, şirketiniz yamaladığınız yazılımı tamamen kullanmayı bırakabilir. Yine de birisi daha sonra gelip başladığınız işi bitirmek isteyebilir. Bunu sizin katılımınız olmadan yapmak mümkün olmalıdır.

**Yamalarınızı şirket içine geri getirin.** Kodun özel bir fork'u üzerinde çalışıyorsanız, değişikliklerinizi kendi fork'unuza geri almaya çalışın. Belki fork'unuzu tamamen kullanmayı bırakmayı bile mümkün kılmışsınızdır!
