import json
db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))
moved = 0
for item in db:
    if item.get('c') in ('dialogos', 'informacion'):
        item['c'] = 'preguntas_generales'
        moved += 1
open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')
total = sum(1 for d in db if d.get('c') == 'preguntas_generales')
print('Movidas:', moved, 'frases a PREGUNTAS_GENERALES')
print('Total PREGUNTAS_GENERALES:', total)
