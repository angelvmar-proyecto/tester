import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    # presentacion_guia (8)
    ("Nice to meet you, my name is Angel", "presentacion_guia"),
    ("Follow me, I will show you the facilities", "presentacion_guia"),
    ("Welcome to the tour, get ready to have fun", "presentacion_guia"),
    ("Do you need anything to refresh before starting", "presentacion_guia"),
    ("Hello, good afternoon, welcome to the activity", "presentacion_guia"),
    ("Welcome aboard, relax and enjoy", "presentacion_guia"),
    ("Let's get started, follow me this way", "presentacion_guia"),
    ("Have an excellent start to the tour", "presentacion_guia"),
    # producto (2)
    ("Welcome to our store, were you looking", "producto"),
    ("Come in, come in, here you will find", "producto"),
    # botones (1)
    ("Let me help you with your luggage", "botones"),
    # timeshare_club (2: la del club + la dudosa)
    ("Welcome to our club", "timeshare_club"),
    ("Are you coming alone or with family", "timeshare_club"),
    # informacion (1)
    ("Can I offer you a map of the area", "informacion"),
    # tour (1 dudosa)
    ("What a great day to enjoy the sea", "tour"),
]

moved = 0
for item in db:
    if item.get('c') != 'bienvenida':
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
print(f'bienvenida ahora tiene: {counts.get("bienvenida", 0)} frases')
print(f'presentacion_guia: {counts.get("presentacion_guia", 0)}')
print(f'producto: {counts.get("producto", 0)}')
print(f'botones: {counts.get("botones", 0)}')
print(f'timeshare_club: {counts.get("timeshare_club", 0)}')
print(f'informacion: {counts.get("informacion", 0)}')
print(f'tour: {counts.get("tour", 0)}')
