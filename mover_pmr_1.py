import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

moved = 0
for item in db:
    if item.get('c') == 'asistencia_pmr' and item['n'].lower().startswith('the hotel has wheelchairs available'):
        item['c'] = 'informacion'
        moved += 1
        print(f'✓ {item["n"][:60]}... → informacion')

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'asistencia_pmr ahora tiene: {counts.get("asistencia_pmr", 0)} frases')
print(f'informacion: {counts.get("informacion", 0)}')
