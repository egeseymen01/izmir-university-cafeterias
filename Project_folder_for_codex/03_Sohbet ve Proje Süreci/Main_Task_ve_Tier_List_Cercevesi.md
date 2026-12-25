Bu güncellemeyle projenin odağı netleşiyor: **üniversite yemekhanelerini mevcut menü verileri üzerinden karşılaştırmak ve sıralamak.** Hocalarının geri bildirimi doğrultusunda yorum/sohbet kısmını şimdilik ana kapsamdan çıkarabiliriz; task flow’u veri keşfi ve karşılaştırma üzerine kurarız.

## 9 Kasım — çalışma sırası

Main task kullanıcının temel amacı; task flow bu amaca giderken izlediği adımlar; wireframe ekranlardaki bilgi ve işlevlerin yerleşim taslağıdır. Örnek akış: siteye giriş → üniversiteleri seçme → ölçüt seçme → karşılaştırma → üniversite detayı. Bu öneri, kesinleşmiş tasarım değildir.

İlerleme sırası: main task → veriyi düzenleme → task flow → wireframe → etkileşimli Figma prototipi. Kullanıcı veri ve infografik üretimi için ayrı komut verecek; bu arşiv güncellemesi üretimin başladığı anlamına gelmez.

Main task’i şöyle düzenleyebiliriz:


Öğrencilerin İzmir’deki üniversite yemekhanelerini öğün fiyatı, et ve tavuk içeren yemeklerin sunulma sıklığı, menü çeşitliliği ve yayımlanan yemek bilgileri üzerinden incelemesini, karşılaştırmasını ve seçtikleri ölçütlere göre sıralamasını sağlamak.

**Tier list fikri kullanılabilir; ancak “performans”ın ne anlama geldiğini açıkça tanımlamalıyız.** Elimizdeki verilerle şu ayrımı yapabiliriz:

| Ölçüt | Elimizdeki verilerle yapabileceklerimiz |
|---|---|
| **Öğün fiyatı** | Güncel fiyatı doğrulanmış kurumları karşılaştırmak |
| **Et/tavuk sıklığı** | Ortak dönemde kaç gün et veya tavuk içeren ana yemek/seçenek bulunduğunu saymak |
| **Menü çeşitliliği** | Farklı yemek sayısını ve aynı yemeklerin tekrar sıklığını hesaplamak |
| **Yemek bilgileri** | Yayımlanan kalori, diyet seçeneği, alerjen açıklaması ve diğer ayrıntıları göstermek |
| **Porsiyon, lezzet, doyuruculuk** | Mevcut verilerle güvenilir biçimde puanlayamıyoruz |

İki noktayı özellikle düzeltelim:

- **“Yemek içerikleri” ifadesi tam malzeme listesi izlenimi vermesin.** Çoğunlukla yemek adlarını biliyoruz; reçete ve gramajları bilmiyoruz. Yemek adından açıkça anlaşılan içeriği, kurumun açıkladığı içeriği ve belirsiz olanı ayırmalıyız.
- **Daha sık et çıkmasını doğrudan daha kaliteli veya daha sağlıklı yemek olarak yorumlamayalım.** Bunu kullanıcının önem verdiği bir karşılaştırma ölçütü olarak sunabiliriz.

Bence tier list’i **kullanıcının seçtiği ölçüte göre değişen bir sıralama** olarak tasarlamak projenin etkileşim tarafını da güçlendirir. Örneğin kullanıcı “düşük fiyat”, “et/tavuk sıklığı” veya “menü çeşitliliği” seçtiğinde sıralamanın nasıl değiştiğini görür. Bir üniversiteye tıkladığında da hangi verinin o konumu oluşturduğunu inceleyebilir.

**Eksik veri olan üniversiteleri en alt seviyeye koymamalıyız.** “Sıralama için veri yetersiz” alanında göstermeliyiz. Ayrıca şu an fiyatların tamamı doğrulanmadığı ve sıklık/çeşitlilik sayımları henüz yapılmadığı için tier seviyelerini belirlemeye hazır değiliz.

Bu kapsamla task flow’un ana hattı şu olur: **ölçüt seç → sıralamayı incele → üniversitenin verilerini aç → başka bir üniversiteyle karşılaştır.**