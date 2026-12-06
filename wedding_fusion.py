import json
files = [
    'batch_wedding_flores.txt',
    'batch_wedding_musica.txt',
    'batch_wedding_catering.txt',
    'batch_wedding_decoracion.txt',
    'batch_wedding_pastel.txt',
]
nuevas = []
for fn in files:
    with open(fn, encoding='utf-8') as f:
        for line in f:
            p = line.strip().split('|')
            if len(p) == 5:
                nuevas.append({'c': p[0], 'n': p[1], 'e': p[2], 'rn': p[3], 're': p[4]})
print('Frases leidas:', len(nuevas))
db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))
added = 0
for item in nuevas:
    if not any(d['n'].lower().strip() == item['n'].lower().strip() for d in db):
        db.append(item)
        added += 1
open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')
# Conteos por categoría nueva
for cat in ['wedding_flores', 'wedding_musica', 'wedding_catering', 'wedding_decoracion', 'wedding_pastel']:
    total = sum(1 for d in db if d.get('c') == cat)
    print(f'{cat}: {total} frases')
print('Agregadas:', added)
print('Total DB:', len(db))
