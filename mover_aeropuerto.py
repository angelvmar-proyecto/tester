import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    # asistencia_pmr (1)
    ("I need assistance for a person with reduced mobility", "asistencia_pmr"),
    # informacion (4)
    ("Where can I exchange my money", "informacion"),
    ("Is there a pharmacy in the terminal", "informacion"),
    ("Where is the tourist information office", "informacion"),
    ("Are there free city maps", "informacion"),
    # producto (1)
    ("Where can I buy a power adapter", "producto"),
    # tour (1)
    ("Where can I book a tour from the airport", "tour"),
]

moved = 0
for item in db:
    if item.get('c') != 'aeropuerto':
        continue
    texto = item['n']
    for prefix, nueva_cat in movimientos:
        if texto.lower().startswith(prefix.lower()):
            item['c'] = nueva_cat
            moved += 1
            print(f'✓ {texto[:55]}... → {nueva_cat}')
            break

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'aeropuerto ahora tiene: {counts.get("aeropuerto", 0)} frases')
print(f'informacion: {counts.get("informacion", 0)}')
print(f'asistencia_pmr: {counts.get("asistencia_pmr", 0)}')
print(f'producto: {counts.get("producto", 0)}')
print(f'tour: {counts.get("tour", 0)}')
