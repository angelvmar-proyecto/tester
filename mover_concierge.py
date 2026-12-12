import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    # producto (3)
    ("Do you need sunscreen", "producto"),
    ("I forgot my sunscreen", "producto"),
    ("Where can I buy mosquito repellent", "producto"),
    # informacion (2)
    ("Is there a supermarket nearby", "informacion"),
    ("The nearest supermarket is open", "informacion"),
    # asistencia_pmr (2)
    ("Do you need a wheelchair or walker", "asistencia_pmr"),
    ("The hotel has wheelchairs available", "asistencia_pmr"),
    # room_service (2)
    ("Do you need ice for your drink", "room_service"),
    ("We'll send ice to your room", "room_service"),
]

moved = 0
for item in db:
    if item.get('c') != 'concierge':
        continue
    texto = item['n']
    for prefix, nueva_cat in movimientos:
        if texto.lower().startswith(prefix.lower()):
            item['c'] = nueva_cat
            moved += 1
            print(f'✓ {texto[:50]}... → {nueva_cat}')
            break

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'concierge ahora tiene: {counts.get("concierge", 0)} frases')
print(f'producto: {counts.get("producto", 0)}')
print(f'informacion: {counts.get("informacion", 0)}')
print(f'asistencia_pmr: {counts.get("asistencia_pmr", 0)}')
print(f'room_service: {counts.get("room_service", 0)}')
