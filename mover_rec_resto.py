import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    # botones (1)
    ("A bellboy will accompany you", "botones"),
    # mantenimiento (1)
    ("If the AC is not working", "mantenimiento"),
    # animacion (4)
    ("Here is the schedule of today's activities", "animacion"),
    ("Would you like to join the dance classes", "animacion"),
    ("The yoga class is at 7 AM", "animacion"),
    ("The evening show is at 9 PM", "animacion"),
    # spa (2)
    ("Would you like a massage or a facial", "spa"),
    ("I recommend booking the spa", "spa"),
    # guest_relations (1)
    ("Would you like us to prepare a romantic dinner", "guest_relations"),
    # ninera (2)
    ("Babysitting service is available", "ninera"),
    ("Do you need a crib in the room", "ninera"),
    # camarista (4)
    ("We can provide an extra bed", "camarista"),
    ("We'll send an iron to your room", "camarista"),
    ("Housekeeping service is from 9 to 5", "camarista"),
    ("Would you like us to clean the room now", "camarista"),
    # housekeeping (1)
    ("You can hang the 'Do Not Disturb' sign", "housekeeping"),
    # areas_publicas (3)
    ("Do you need extra towels for the beach", "areas_publicas"),
    ("You can request towels at the pool hut", "areas_publicas"),
    ("The pool area is for guests only", "areas_publicas"),
    # lavanderia (4)
    ("The hotel has a laundry service", "lavanderia"),
    ("The clothes will be ready in 24 hours", "lavanderia"),
    ("You can leave the clothes in the room bag", "lavanderia"),
    ("Do you need to iron your suit", "lavanderia"),
    # tour (2)
    ("The island tour leaves at 9 AM", "tour"),
    ("Do you want me to schedule the tour for tomorrow", "tour"),
    # postventa (1)
    ("Do you have any complaint or suggestion", "postventa"),
]

moved = 0
for item in db:
    if item.get('c') != 'recepcion':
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
print(f'recepcion ahora tiene: {counts.get("recepcion", 0)} frases')
print(f'animacion: {counts.get("animacion", 0)}')
print(f'spa: {counts.get("spa", 0)}')
print(f'camarista: {counts.get("camarista", 0)}')
print(f'lavanderia: {counts.get("lavanderia", 0)}')
print(f'areas_publicas: {counts.get("areas_publicas", 0)}')
print(f'tour: {counts.get("tour", 0)}')
print(f'botones: {counts.get("botones", 0)}')
print(f'mantenimiento: {counts.get("mantenimiento", 0)}')
print(f'ninera: {counts.get("ninera", 0)}')
print(f'postventa: {counts.get("postventa", 0)}')
print(f'guest_relations: {counts.get("guest_relations", 0)}')
