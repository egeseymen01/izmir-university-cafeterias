from pathlib import Path
from docx import Document
import openpyxl, re, datetime, json
from pypdf import PdfReader

base=Path('outputs'); out=base/'Detayli_Inceleme'; out.mkdir(exist_ok=True)
records=[]
doc=Document(base/'Ege_Kasim_2026_Ogle_Menusu.docx')
for table in doc.tables:
 for row in table.rows:
  for cell in row.cells:
   lines=[s.strip() for s in cell.text.splitlines() if s.strip()]
   if lines and re.fullmatch(r'\d{2}',lines[0]):
    records.append(dict(universite='Ege',tarih=f'2026-11-{lines[0]}',yemekler=[s for s in lines[1:] if not s.startswith('CAL:')],kaynak_toplam=int(re.search(r'CAL:\s*(\d+)',cell.text).group(1)),birim='kcal',ekmek_kapsami='Belirtilmemiş'))
rows=list(openpyxl.load_workbook(base/'IYTE_Kasim_2026_Menu.xlsx',data_only=True).active.values)
for i,row in enumerate(rows):
 for j,v in enumerate(row):
  if isinstance(v,datetime.datetime):
   items=[]
   for k in range(i+1,i+5):
    raw=rows[k][j].strip(); m=re.search(r'\((\d+) cal\)',raw)
    items.append(dict(kaynak_metin=raw,enerji=int(m.group(1)) if m else None,birim='cal' if m else None))
   records.append(dict(universite='İYTE',tarih=v.strftime('%Y-%m-%d'),yemekler=items,kaynak_toplam=None,hesaplanan_toplam=sum(x['enerji'] for x in items) if all(x['enerji'] is not None for x in items) else None,birim='Kaynakta cal; kcal olarak standartlaştırılmadı',ekmek_kapsami='Belirtilmemiş'))
for line in (base/'Bakircay_Kasim_2026_Menu.md').read_text(encoding='utf8').splitlines():
 m=re.match(r'\|(\d+)\|(.+)\|(\d+)\|',line)
 if m: records.append(dict(universite='Bakırçay',tarih=f'2026-11-{int(m[1]):02}',yemekler=m[2].split(' / '),kaynak_toplam=int(m[3]),birim='kkal',ekmek_kapsami='100 g ekmek, 256 kkal dahil'))
days=[2,3,4,5,6,9,10,11,12,13,16,17,18,19,20,23,24,25,26,27,30]
deu=[1050,1150,1145,1178,980,1145,1285,1058,990,950,1235,975,1215,1050,1100,1150,985,1145,1040,1105,1070]
for day,val in zip(days,deu): records.append(dict(universite='Dokuz Eylül',tarih=f'2026-11-{day:02}',kaynak_toplam=val,birim='kcal',ekmek_kapsami='50 g ekmek, 136 kcal dahil'))
(out/'Enerji_Kayitlari.json').write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf8')
lines=['# Günlük enerji değerleri — Kasım 2026','', 'Kaynak dosyalardan aktarılmıştır. İYTE sütunu yalnızca dört ürünün de sayısı mevcutsa hesaplanan toplamdır; kaynak birimi **cal** olarak korunmuştur. Diğer sütunlar yayımlanmış öğün toplamıdır. Eksik değer sıfır değildir. Üniversiteler arasında ekmek/porsiyon kapsamı eşit değildir.','', '| Gün | Ege (kcal) | Dokuz Eylül (kcal) | Bakırçay (kkal) | İYTE (cal; hesaplanan) |','|---|---:|---:|---:|---:|']
for day in range(1,31):
 vals=[]
 for uni in ['Ege','Dokuz Eylül','Bakırçay','İYTE']:
  r=next((r for r in records if r['universite']==uni and r['tarih']==f'2026-11-{day:02}'),None)
  vals.append('Menü kaydı yok' if r is None else str(r.get('hesaplanan_toplam') if uni=='İYTE' else r['kaynak_toplam']))
 vals=[v if v!='None' else 'Eksik; toplanmadı' for v in vals]
 lines.append('|'+str(day)+'|'+'|'.join(vals)+'|')
lines+=['','Yaşar ürün bazlı seçenek listesi içerir; bütün satırların toplamı tek öğünün enerjisi olarak kullanılamaz. Demokrasi, Tınaztepe ve Kâtip Çelebi belgelerinde kalori verilmemiştir.','', 'Kaynak dosyalar: Ege_Kasim_2026_Ogle_Menusu.docx; Dokuz_Eylul_Kasim_2026_Menu.jpg; Bakircay_Kasim_2026_Menu.md; IYTE_Kasim_2026_Menu.xlsx.']
(out/'Gunluk_Enerji_Tablosu.md').write_text('\n'.join(lines),encoding='utf8')
r=PdfReader(base/'Yasar_Kasim_2026_Menuler.pdf')
(out/'Yasar_Ogle_Kaynak_Metin.txt').write_text('Özgün dosyanın 1. ve 2. sayfalarının metin aktarımı. Yan yana günler satır bazında birleşebilir; sütun eşleştirmesinde özgün PDF esas alınmalıdır. Bu metin temizlenmiş veri değildir.\n\n'+r.pages[0].extract_text()+'\n\n'+r.pages[1].extract_text(),encoding='utf8')
assert len(records)==93
assert len([x for x in records if x['universite']=='İYTE'])==21
print('93 tarih/kurum enerji kaydı; 3 dosya oluşturuldu.')
