import json
files = ['batch_butler1.txt', 'batch_butler2.txt']
nuevas = []
for fn in files:
    with open(fn, encoding='utf-8') as f:
        for line in f:
            p = line.strip().split('|')
            if len(p) == 5:
                nuevas.append({'c': p[0], 'n': p[1], 'e': p[2], 'rn': p[3], 're': p[4]})
print('Frases leidas:', len(nuevas))
db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))
added = 0
for item in nuevas:
    if not any(d['n'].lower().strip() == item['n'].lower().strip() for d in db):
        db.append(item)
        added += 1
open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')
total_butler = sum(1 for d in db if d.get('c') == 'butler')
print('Agregadas:', added)
print('Total BUTLER:', total_butler)
print('Total DB:', len(db))
