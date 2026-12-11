import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

# Buscar cualquier frase de bienvenida que hable del club
moved = 0
for item in db:
    if item.get('c') == 'bienvenida' and 'welcome to our club' in item['n'].lower():
        item['c'] = 'timeshare_club'
        moved += 1
        print(f'✓ {item["n"][:60]}... → timeshare_club')

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'bienvenida ahora tiene: {counts.get("bienvenida", 0)} frases')
print(f'timeshare_club: {counts.get("timeshare_club", 0)}')
