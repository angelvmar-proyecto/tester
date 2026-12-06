import json
db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))
moved = 0
for item in db:
    if item.get('c') == 'presentacion':
        item['c'] = 'bienvenida'
        moved += 1
open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')
total = sum(1 for d in db if d.get('c') == 'bienvenida')
print('Movidas:', moved, 'frases de PRESENTACION a BIENVENIDA')
print('Total BIENVENIDA:', total)
