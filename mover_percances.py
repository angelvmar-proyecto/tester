import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

moved = 0
for item in db:
    if item.get('c') == 'renta_percances' and item['n'].lower().startswith('report any strange noise at the time of delivery'):
        item['c'] = 'renta_reserva'
        moved += 1
        print(f'✓ {item["n"][:60]}... → renta_reserva')

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'renta_percances ahora tiene: {counts.get("renta_percances", 0)} frases')
print(f'renta_reserva: {counts.get("renta_reserva", 0)}')
