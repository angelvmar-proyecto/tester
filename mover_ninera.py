import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

moved = 0
for item in db:
    if item.get('c') == 'ninera' and item['n'].lower().startswith('do you need a crib in the room'):
        item['c'] = 'housekeeping'
        moved += 1
        print(f'✓ {item["n"][:60]}... → housekeeping')

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'ninera ahora tiene: {counts.get("ninera", 0)} frases')
print(f'housekeeping: {counts.get("housekeeping", 0)}')
