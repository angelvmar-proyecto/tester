import json
db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))
moved = 0
for item in db:
    if item.get('c') == 'spa':
        item['c'] = 'ventas_spa'
        moved += 1
for item in db:
    if item.get('c') == 'ventas_spa':
        item['c'] = 'spa'
open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')
total = sum(1 for d in db if d.get('c') == 'spa')
print('Movidas:', moved, 'frases de SPA a VENTAS_SPA (unificada)')
print('Nuevo total SPA:', total)
