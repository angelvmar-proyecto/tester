import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    "Welcome to our resort! How are you today?",
    "We greatly appreciate your preference",
    "We wish you an excellent stay",
    "Do not hesitate to contact us",
    "Our team is here to serve you",
    "Would you like a welcome drink",
    "Enjoy your stay in paradise",
]

moved = 0
for item in db:
    if item.get('c') != 'recepcion':
        continue
    texto = item['n']
    for prefix in movimientos:
        if texto.lower().startswith(prefix.lower()):
            item['c'] = 'bienvenida'
            moved += 1
            print(f'✓ {texto[:55]}')
            break

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'bienvenida ahora tiene: {counts.get("bienvenida", 0)} frases')
print(f'recepcion ahora tiene: {counts.get("recepcion", 0)} frases')
