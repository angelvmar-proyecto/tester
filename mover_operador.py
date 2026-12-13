import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    # timeshare_club (9)
    ("Welcome to the vacation club", "timeshare_club"),
    ("We are just going for a 90-minute tour", "timeshare_club"),
    ("It is a complimentary breakfast", "timeshare_club"),
    ("You don't have to buy anything", "timeshare_club"),
    ("The salesperson will show you the packages", "timeshare_club"),
    ("If you have any doubts, let me know", "timeshare_club"),
    ("I will be waiting outside", "timeshare_club"),
    ("Please return at the agreed time", "timeshare_club"),
    ("The driver will pick you up in 90 minutes", "timeshare_club"),
    # asistencia_pmr (1)
    ("Does anyone need a wheelchair", "asistencia_pmr"),
    # tirolesa (3)
    ("The zip-lining gear is kept separate", "tirolesa"),
    ("Remember to put your belongings in the lockers", "tirolesa"),
    ("Cell phones are not allowed during the zip line", "tirolesa"),
]

moved = 0
for item in db:
    if item.get('c') != 'operador_camioneta':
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
print(f'operador_camioneta ahora tiene: {counts.get("operador_camioneta", 0)} frases')
print(f'timeshare_club: {counts.get("timeshare_club", 0)}')
print(f'asistencia_pmr: {counts.get("asistencia_pmr", 0)}')
print(f'tirolesa: {counts.get("tirolesa", 0)}')
