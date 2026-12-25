from pathlib import Path
import zipfile
p=Path('outputs/OKU_Kaynaklar_ve_Kapsam.md')
s=p.read_text(encoding='utf-8')
s=s.replace('Kontrol ve indirme tarihi: 2 Kasım 2026.', 'İlk indirme: 2 Kasım 2026. Son kontrol: 4 Kasım 2026. Güncel ayrıntılar: Kontrol_2026-11-04.md.')
s=s.replace('7 kurumun aylık menüsü bulundu; Kâtip Çelebi için iki günlük kayıt bulundu.', '8 kurumun aylık menüsü bulundu; Kâtip Çelebi standart ve vejetaryen aylık PDF’leri 4 Kasım’da eklendi.')
s=s.replace('|Yalnızca 2–3 Kasım; eksik|https://ikcu.edu.tr/YemekListesi/|','|21 hafta içi günü; standart ve vejetaryen|https://sks.ikcu.edu.tr/S/13347|')
p.write_text(s,encoding='utf-8')
with zipfile.ZipFile('Izmir_Kasim_2026_Menu_Kaynaklari_4_Kasim.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in Path('outputs').iterdir():
        z.write(f,f.name)
print('Updated package created')
