import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

# 26 frases a informacion (prefijos únicos)
movimientos = [
    "Breakfast is served from 7 to 11",
    "Wifi is free; the password",
    "We have a resort map",
    "The beach is right at the end",
    "The main pool closes at 8",
    "Are you traveling with children",
    "The gym is open 24",
    "Room service is available until 11",
    "If you need anything, dial 0",
    "Parking is free for guests",
    "The room is equipped with a coffee",
    "We inform you that the hotel is under",
    "The pool area is for guests only",
    "The beach bar opens at 10",
    "Dinner is served at the main",
    "We have vegetarian and gluten-free",
    "The room has air conditioning",
    "The elevator is to your right",
    "Breakfast is served until 11:30",
    "The hotel has a doctor available",
    "If you require an ambulance",
    "The nearest pharmacy is 5",
    "The airport shuttle leaves every",
    "The last shuttle leaves at 6",
    "The room safe is digital",
    "If you need anything extra, dial 0",
]

moved = 0
for item in db:
    if item.get('c') != 'recepcion':
        continue
    texto = item['n']
    for prefix in movimientos:
        if texto.lower().startswith(prefix.lower()):
            item['c'] = 'informacion'
            moved += 1
            print(f'✓ {texto[:55]}')
            break

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'informacion ahora tiene: {counts.get("informacion", 0)} frases')
print(f'recepcion ahora tiene: {counts.get("recepcion", 0)} frases')
