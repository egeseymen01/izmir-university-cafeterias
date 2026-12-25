from pathlib import Path
import json, datetime, zipfile
root=Path(__file__).resolve().parents[1]
out=root/'outputs'; audit=out/'Detayli_Inceleme'
data=json.loads((audit/'Ekonomi_Kasim_2026_Verileri.json').read_text(encoding='utf-8'))
days=data['gunler']
note='''## 5 Kasım 2026 — İzmir Ekonomi menüsü eklendi

Kullanıcının ilettiği aynı panoya ait iki fotoğraf incelendi: Kasım 2026 öğle menüsü, 21 hafta içi günü ve 210 yemek satırı. Ürün bazında kcal ve günlük toplam var; 21 toplamın tamamı satır toplamlarıyla eşleşiyor. Toplamlar 10 kalemin tümünü kapsıyor; seçilen tek öğünün kalorisi olarak kullanılamaz. Fiyat ve set/seçim sistemi afişte yok; kullanıcı bu bilgileri sonra gönderecek. Makrobesin, gramaj, ayrıntılı reçete ve alerjen etiketi yok. Kaynak türü kullanıcıdan gelen menü fotoğrafıdır; ayrıca web teyidi yapılmadı.

Tam döküm: `Ekonomi_Kasim_2026_Menu.md`. Ayrıntılı inceleme: `Detayli_Inceleme/Ekonomi_Inceleme_2026-11-05.md`. Yapılandırılmış veri: `Detayli_Inceleme/Ekonomi_Kasim_2026_Verileri.json`. Aşağıdaki 4 Kasım kayıtlarında Ekonomi için geçen “menü bekleniyor” durumu bu ekle güncellenmiştir; eski internet bulguları tarihsel kayıt olarak korunmuştur.

'''
for filename in ['Genisletilmis_Yemek_Bilgi_Envanteri_2026-11-04.md','Fiyat_Arastirmasi_2026-11-04.md']:
 p=out/filename
 s=p.read_text(encoding='utf-8'); first,rest=s.split('\n',1)
 if '## 5 Kasım 2026 — İzmir Ekonomi menüsü eklendi' not in s:
  p.write_text(first+'\n\n'+note+rest.lstrip('\n'),encoding='utf-8')

p=audit/'Inceleme_Raporu.md'; s=p.read_text(encoding='utf-8')
s=s.replace('İzmir Ekonomi dosyası henüz bulunmadığından değerlendirilemedi.','5 Kasım eki: İzmir Ekonomi menüsü kullanıcıdan gelen iki fotoğrafla incelendi; toplam kapsam dokuz kuruma çıktı. Ayrıntılar Ekonomi_Inceleme_2026-11-05.md dosyasında.')
s=s.replace('|İzmir Ekonomi|Belge yok|Değerlendirilemedi|Değerlendirilemedi|Değerlendirilemedi|Değerlendirilemedi|Değerlendirilemedi|Resmî yanıtta Emax aylık duyuruları işaret ediliyor|','|İzmir Ekonomi|21 hafta içi günü; 5 Kasım fotoğraf eki|210/210 ürün için kcal; 21 günlük toplam aritmetik olarak doğru, 10 satırın tümünü kapsar|Yok|Yok|Yok|Yok; kullanıcıdan bekleniyor|Set/seçim kuralı açıklanmıyor; toplam tek öğün diye kullanılamaz|')
if '## 5 Kasım eki: Ekonomi' not in s:
 s+='\n\n## 5 Kasım eki: Ekonomi\n\nEkonomi_Inceleme_2026-11-05.md dosyası 21 gün/210 kalemin incelemesini içerir. Aynı ad için makarna 190/195 kcal farkı korundu; tarif/porsiyon bilinmediğinden kesin hata sayılmadı. İkinci yemek satırında 9 gün tavuk/piliç açıkça adlandırılıyor. Fiyat ve seçim sistemi bekleniyor.\n'
p.write_text(s,encoding='utf-8')

p=out/'OKU_Kaynaklar_ve_Kapsam.md'; s=p.read_text(encoding='utf-8')
s=s.replace('Son kontrol: 4 Kasım 2026.','Son menü eklemesi: 5 Kasım 2026 (Ekonomi fotoğrafları); internet kontrolü 4 Kasım 2026.')
s=s.replace('8 kurumun aylık menüsü bulundu;', '5 Kasım itibarıyla 9 kurumun aylık menüsü elde edildi;')
s=s.replace('İzmir Ekonomi için kamuya açık Kasım 2026 aylık menüsü doğrulanamadı. Bu, menünün hiç yayımlanmadığı anlamına gelmez.','İzmir Ekonomi menüsü 5 Kasım’da kullanıcıdan gelen iki pano fotoğrafıyla eklendi; web üzerinden ayrıca doğrulanmadı.')
s=s.replace('|İzmir Ekonomi|Vakıf|Kasım aylık menüsü doğrulanamadı|https://www.ieu.edu.tr/tr/kafe-ve-restoran|','|İzmir Ekonomi|Vakıf|21 hafta içi günü; 210 yemek satırı|Kullanıcının 5 Kasım 2026 tarihinde ilettiği iki menü panosu fotoğrafı|')
s+='\n\n5 Kasım kaynak eki: Ekonomi_Kasim_2026_Menu_Fotograf_1.jpeg ve Ekonomi_Kasim_2026_Menu_Fotograf_2.jpeg aynı panonun özgün fotoğraflarıdır. Tam döküm Ekonomi_Kasim_2026_Menu.md; enerji/seçenek kapsamı ve tutarlılık incelemesi Detayli_Inceleme/Ekonomi_Inceleme_2026-11-05.md.\n'
p.write_text(s,encoding='utf-8')

p=out/'Proje_Takip_Notu.md'; s=p.read_text(encoding='utf-8')
s=s.replace('Şimdilik diğer sekiz kurumla devam ediliyor.','5 Kasım 2026: Ekonomi menüsü geldi ve aşağıdaki inceleme adımları tamamlandı. Fiyat ve öğüne dahil seçimler kullanıcı tarafından daha sonra gönderilecek; bu alanlar beklemede.')
s+='\n\n5 Kasım Ekonomi sonucu: 21 gün/210 satır; iki özgün fotoğraf korundu. 21 kaynak toplamı yeniden toplanarak kontrol edildi; hepsi eşleşti. Bu toplamlar tüm seçenekleri kapsar, tüketilen öğün olarak kıyaslanmaz. Tam menü, ayrı denetim raporu ve JSON oluşturuldu; ana enerji kaydı ve raporlar güncellendi. Günlük ikinci satırda 9 tavuk/piliç, 5 kıymalı, 4 köfte, 1 sucuklu, 1 Kayseri yağlama, 1 karışık pizza var. Son iki grubun içeriği, kıyma/köfte/sucuğun et türü belirsiz. Fiyat/performans veya tier henüz hesaplanmadı. Kullanıcı fiyat/seçim bilgisi getirdiğinde kaynak ve geçerlilik tarihiyle ekle.\n'
p.write_text(s,encoding='utf-8')

p=audit/'Enerji_Kayitlari.json'; records=json.loads(p.read_text(encoding='utf-8-sig'))
records=[r for r in records if r['universite']!='İzmir Ekonomi']
for d in days:
 records.append({'universite':'İzmir Ekonomi','tarih':d['tarih'],'yemekler':[x['ad'] for x in d['yemekler']],'urun_kcal':[x['kaynak_kcal'] for x in d['yemekler']],'kaynak_toplam':d['kaynak_toplam_kcal'],'hesaplanan_tum_satirlar_toplami':d['hesaplanan_tum_satirlar_kcal'],'birim':'kcal','ekmek_kapsami':'Belirtilmemiş','enerji_kapsami':'Listelenen 10 kalemin tamamı; tüketilen tek öğün değil','standart_ogun_karsilastirmasina_uygun':False,'kaynak_turu':'Kullanıcıdan menü panosu fotoğrafı','kaynak_dosyalar':data['kaynaklar']})
p.write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf-8')
p=audit/'Gunluk_Enerji_Tablosu.md'; s=p.read_text(encoding='utf-8')
title='## 5 Kasım eki — Ekonomi: tüm listelenen kalemlerin toplamı'
if title not in s:
 s+='\n\n'+title+'\n\nBu bölüm üstteki standart öğün karşılaştırmasına dahil değildir. Her gün 10 ürünün toplamı gösterilir; fiyat/set seçimi ve tüketilen öğün kapsamı bilinmiyor. Kaynak kcal birimi korunmuştur.\n\n| Kasım günü | Kaynak toplamı (kcal) | Hesaplanan 10 satır toplamı (kcal) |\n|---|---:|---:|\n'
 s+='\n'.join(f"| {int(d['tarih'][-2:])} | {d['kaynak_toplam_kcal']} | {d['hesaplanan_tum_satirlar_kcal']} |" for d in days)+'\n'
p.write_text(s,encoding='utf-8')

expected=[datetime.date(2026,11,d).isoformat() for d in range(1,31) if datetime.date(2026,11,d).weekday()<5]
assert [d['tarih'] for d in days]==expected
assert all(len(d['yemekler'])==10 and d['kaynak_toplam_kcal']==d['hesaplanan_tum_satirlar_kcal'] for d in days)
assert len(records)==114
assert all((out/p).is_file() for p in data['kaynaklar'])
package=root/'Izmir_Kasim_2026_Guncel_Arastirma_5_Kasim.zip'
with zipfile.ZipFile(package,'w',zipfile.ZIP_DEFLATED) as z:
 for p in out.rglob('*'):
  if p.is_file(): z.write(p,p.relative_to(root))
print('Kontrol: 21 gun, 210 satir, 21 uyumlu toplam, 114 enerji kaydi; kaynak paketi olusturuldu.')
