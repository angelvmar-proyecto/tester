import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    # Intrusas claras (8)
    ("Would you like a bag for your belongings", "producto"),
    ("The Wi-Fi connection is free", "informacion"),
    ("Breakfast is served in the ground floor", "informacion"),
    ("Do you have any recommendations for dinner", "concierge"),
    ("On Fridays there is a Mexican party", "animacion"),
    ("Would you like us to activate the wake-up call", "recepcion"),
    ("You can rent a car with our business partner", "renta_reserva"),
    ("I thank you for choosing us and hope", "bienvenida"),
    # Borderline (2) → informacion
    ("The hotel has beach service", "informacion"),
    ("Here is the map of the hotel", "informacion"),
]

moved = 0
for item in db:
    if item.get('c') != 'botones':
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
print(f'botones ahora tiene: {counts.get("botones", 0)} frases')
print(f'informacion: {counts.get("informacion", 0)}')
print(f'producto: {counts.get("producto", 0)}')
print(f'concierge: {counts.get("concierge", 0)}')
print(f'animacion: {counts.get("animacion", 0)}')
print(f'recepcion: {counts.get("recepcion", 0)}')
print(f'renta_reserva: {counts.get("renta_reserva", 0)}')
print(f'bienvenida: {counts.get("bienvenida", 0)}')
