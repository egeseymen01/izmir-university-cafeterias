from pathlib import Path
import json, shutil, datetime, collections

root=Path(__file__).resolve().parents[1]
out=root/'outputs'
audit=out/'Detayli_Inceleme'
raw='''2|1695|Kremalı brokoli çorba:130;Bodrum köfte-saman patates:312;Zeytinyağlı pırasa:130;Pirinç pilavı:200;Erişte:190;Vişneli ekmek kadayıfı:350;Meyve:114;Pancar salatası:120;Mevsim salata:59;Havuç tarator:90
3|1743|Sebzeli tel şehriye çorba:170;Soya soslu piliç kavurma:295;Zeytinyağlı kereviz:140;Makarna kavurması:190;Sebzeli pirinç pilavı:210;Meyveli magnolya:250;Meyve:114;Bakliyat salatası:225;Mevsim salatası:59;Yoğurtlu biber:90
4|1793|Antep çorba:150;Kıymalı biber dolma:330;Manisa usulü nohut:250;Peynirli börek:190;Şehriyeli bulgur pilavı:185;Limonlu irmik tatlısı:280;Meyve:114;Sebze buketi:145;Mevsim salatası:59;Yoğurt:90
5|1636|Mercimek çorba:140;Tavuk ızgara-soğanlama:345;Sebze güveç:145;Erişte:190;Pirinç pilavı:200;Kazandibi:220;Meyve:114;Acılı ezme:133;Mevsim salatası:59;Ayranaşı:90
6|1767|Domates çorbası:120;Kayseri yağlama:380;Zeytinyağlı kabak yemeği:180;Meyhane pilavı:185;Makarna:190;Kakaolu ıslak kek:254;Meyve:114;Piyaz:195;Mevsim salatası:59;Atom:90
9|1799|Ezogelin çorba:140;Çıtır tavuk-patates:345;Zeytinyağlı barbunya:183;Arabiatta soslu makarna:210;Pirinç pilavı:200;Gelin tatlısı:228;Meyve:114;Kısır:230;Mevsim salata:59;Haydari:90
10|1700|Sebze çorba:140;Kıymalı tirit:362;Zeytinyağlı karnabahar:130;Bulgur pilavı:185;Erişte:190;Tiramisu:300;Meyve:114;Zeytinyağlı ıspanak:130;Mevsim salata:59;Yoğurtlu köz patlıcan:90
11|1858|Tutmaç çorba:185;Fırında piliç baget:350;Patlıcan çığırtma:180;Pirinç pilavı:200;Makarna:195;Supangle:290;Meyve:114;Buğday salatası:195;Mevsim salatası:59;Cunda mezesi:90
12|1827|Süzme mercimek çorba:140;Kadınbudu köfte-patates garn.:320;Kuru fasülye yemeği:295;Şehriyeli bulgur:185;Sebzeli makarna:200;Fırın sütlaç:304;Meyve:114;Havuç kavurma:120;Mevsim salatası:59;Bitlis cacığı:90
13|1903|Arpa şehriye çorba:170;Tavuk döner-patates garn.:290;Kabak sandal:180;Pirinç pilavı:200;Soslu makarna:210;Revani:300;Meyve:114;Çiğköfte:180;Mevsim salata:59;Alman salatası:200
16|1807|Düğün çorba:154;Sucuklu kuru fasülye:310;Zeytinyağlı brokoli yemeği:150;Pirinç pilavı:200;Domatesli erişte:200;Kemalpaşa tatlısı:300;Meyve:114;Pancarlı kısır:230;Mevsim salatası:59;Atom:90
17|1705|Süleymaniye çorba:140;Keşkekli lokma köfte:350;Sebze graten:145;Arpa şehriye pilavı:190;Nohutlu bulgur pilavı:200;Türk kahveli kazandibi:220;Meyve:114;Zeytinyağlı bezelye:197;Mevsim salata:59;Pembe sultan:90
18|1811|Tarhana çorba:145;Sebzeli tavuk graten:325;Taze fasulye yemeği:138;Makarna:190;Pirinç pilavı:200;Kıbrıs tatlısı:360;Meyve:114;Zeytinyağlı ot kavurma:190;Mevsim salatası:59;Kuru cacık:90
19|1735|İzmir çorba:165;Kıymalı karışık dolma:330;Bezelye yemeği:197;Peynirli rulo börek:190;Erişte:190;Damla sakızlı muhallebi:280;Meyve:114;Pancar turşusu:120;Mevsim salatası:59;Yoğurtlu köz biber:90
20|1845|Köz patlıcan çorba:153;Piliç şnitzel-patates garn.:350;Börülce yemeği:185;Pirinç pilavı:200;Makarna:190;Islak kek:254;Meyve:114;Zeytinyağlı nohut salatası:250;Mevsim salata:59;Cunda meze:90
23|1728|Sebze çorba:140;Kıymalı çökertme kebabı:320;Çıtır kabak-dip soslu:150;Sebzeli bulgur pilavı:185;Makarna kavurma:190;Çerkez tatlısı:300;Meyve:114;Tahinli ezo:180;Mevsim salatası:59;Atom:90
24|1753|Sütlü domates çorba:120;Piliç topkapı:380;Karnabahar yemeği:130;Soslu makarna:210;Peynirli börek-:190;İrmik helvası:280;Meyve:114;Zeytinyağlı kabak kalye:180;Mevsim salatası:59;Yoğurt:90
25|1953|Kesme çorbası:185;Tire köfte:330;Kuru fasülye yemeği:295;Sebzeli pirinç pilavı:210;Makarna:190;Peynir tatlısı:300;Meyve:114;Çiğ köfte:180;Mevsim salatası:59;Kuru cacık:90
26|1863|Tarhana çorba:145;Terbiyeli tavuk haşlama:345;Patlıcan yemeği:180;Domatesli bulgur pilavı:200;Fırın makarna:285;Orman meyveli magnolya:250;Meyve:114;Yeşil mercimek salatası:195;Mevsim salata:59;Kabak tarator:90
27|1819|İzmir çorba:165;Karışık pizza-patates cips:330;Yeşil mercimek yemeği:224;Arabiatta soslu penne:210;Pirinç pilavı:200;Trileçe:227;Meyve:114;Zeytinyağlı brokoli:90;Mevsim salata:59;Hardallı patates:200
30|1681|Mercimek çorba:140;Hünkar beğendi (Kıymalı):322;Zeytinyağlı bezelye:197;Pirinç pilavı:200;Bulgur pilavı:185;Krem şokola:241;Meyve:114;Acılı ezme:133;Mevsim salata:59;Havuç tarator:90'''

days=[]
for line in raw.splitlines():
 d,total,foods=line.split('|')
 items=[{'sira':i,'ad':p.rsplit(':',1)[0],'kaynak_kcal':int(p.rsplit(':',1)[1])} for i,p in enumerate(foods.split(';'),1)]
 name=items[1]['ad'].lower()
 group=('Tavuk/piliç açıkça yazıyor' if ('tavuk' in name or 'piliç' in name) else 'Kıyma açıkça yazıyor; et türü belirtilmemiş' if 'kıymalı' in name else 'Köfte; et türü belirtilmemiş' if 'köfte' in name else 'Sucuk; et türü belirtilmemiş' if 'sucuklu' in name else 'İçerik teyidi gerekiyor')
 days.append({'tarih':f'2026-11-{int(d):02}', 'yemekler':items,'kaynak_toplam_kcal':int(total),'hesaplanan_tum_satirlar_kcal':sum(x['kaynak_kcal'] for x in items),'ikinci_satir_sinifi':group})

data={'universite':'İzmir Ekonomi Üniversitesi','donem':'2026-11','ogun':'Öğle','kaynak_turu':'Kullanıcının gönderdiği menü panosu fotoğrafları; web üzerinden ayrıca doğrulanmadı','alinma_tarihi':'2026-11-05','kaynaklar':['Ekonomi_Kasim_2026_Menu_Fotograf_1.jpeg','Ekonomi_Kasim_2026_Menu_Fotograf_2.jpeg'],'kampus':None,'isletmeci':None,'ogrenci_fiyati_tl':None,'ogune_dahil_secim_kurali':None,'eksik_bilgi_durumu':'Kullanıcı fiyatı ve seçim sistemini sonradan gönderecek.','enerji_kapsami':'Günlük listelenen 10 satırın toplamı; tüketilen öğün/set toplamı olduğu doğrulanmadı.','aktarim_notu':'Büyük/küçük harfler okunabilirlik için düzenlendi; sayılar ve kaynak adları korundu. Tahinli ezo ve yerel yemek adları reçete olarak yorumlanmadı.','gunler':days}
(audit/'Ekonomi_Kasim_2026_Verileri.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
for i,time in enumerate(['13.02.18','13.02.41'],1):
 shutil.copy2(Path.home()/'Desktop'/f'WhatsApp Image 2026-11-05 at {time}.jpeg',out/f'Ekonomi_Kasim_2026_Menu_Fotograf_{i}.jpeg')

md=['# İzmir Ekonomi Üniversitesi — Kasım 2026 öğle menüsü','', 'Kaynak: 5 Kasım 2026 tarihinde kullanıcının ilettiği aynı panoya ait iki fotoğraf. 21 hafta içi günü, 210 yemek satırı. Aylık plan kaydıdır; fiilen servis edildiğinin kanıtı değildir.','', '**Kaloriler kaynakta Kcal olarak yazılıdır. Günlük toplam 10 satırın toplamıdır; öğrencinin seçtiği öğünün kalorisi olarak kullanılmamalıdır. Fiyat ve set/seçim kuralı bekleniyor.**','']
weekdays=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar']
for d in days:
 date=datetime.date.fromisoformat(d['tarih'])
 md.extend([f"## {date.day} Kasım 2026 {weekdays[date.weekday()]}",'','| Sıra | Kaynakta yemek adı | Kcal |','|---|---|---:|'])
 md.extend(f"| {x['sira']} | {x['ad']} | {x['kaynak_kcal']} |" for x in d['yemekler'])
 md.extend(['',f"Kaynak toplamı: **{d['kaynak_toplam_kcal']} kcal**. Satırların hesaplanan toplamı: **{d['hesaplanan_tum_satirlar_kcal']} kcal**.",''])
(out/'Ekonomi_Kasim_2026_Menu.md').write_text('\n'.join(md),encoding='utf-8')
print(json.dumps({'gun':len(days),'yemek_satiri':sum(len(d['yemekler']) for d in days),'farklar':[(d['tarih'],d['kaynak_toplam_kcal'],d['hesaplanan_tum_satirlar_kcal']) for d in days if d['kaynak_toplam_kcal']!=d['hesaplanan_tum_satirlar_kcal']],'gruplar':dict(collections.Counter(d['ikinci_satir_sinifi'] for d in days))},ensure_ascii=False))
