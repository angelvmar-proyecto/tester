import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

# Las 5 intrusas de camarista (prefijos únicos para identificarlas)
movimientos = [
    ("Laundry service is picked up at 9 AM", "lavanderia"),
    ("If you need anything extra, dial 0", "recepcion"),
    ("Beach towels are requested at the pool area", "areas_publicas"),
    ("We are doing maintenance in the hallway", "mantenimiento"),
    ("I will replace the light bulb", "mantenimiento"),
]

moved = 0
for item in db:
    if item.get('c') != 'camarista':
        continue
    texto = item['n']
    for prefix, nueva_cat in movimientos:
        if texto.lower().startswith(prefix.lower()):
            item['c'] = nueva_cat
            moved += 1
            print(f'OK: "{texto[:50]}..." → {nueva_cat}')
            break

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'camarista ahora tiene: {counts.get("camarista", 0)} frases (antes 47)')
print(f'lavanderia: {counts.get("lavanderia", 0)}')
print(f'recepcion: {counts.get("recepcion", 0)}')
print(f'areas_publicas: {counts.get("areas_publicas", 0)}')
print(f'mantenimiento: {counts.get("mantenimiento", 0)}')
