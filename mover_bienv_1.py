import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    # producto (9)
    ("Allow me to show you our new arrivals", "producto"),
    ("Do you need help finding a size", "producto"),
    ("Allow me to introduce the available options", "producto"),
    ("Would you like me to show you our best-sellers", "producto"),
    ("Allow me to help you find what you need", "producto"),
    ("Hello, do you have any brand preferences", "producto"),
    ("I am your advisor", "producto"),
    ("Are you looking for something specific or just browsing", "producto"),
    ("Hello, which category can I guide you in", "producto"),
    ("Allow me to guide you through our store", "producto"),
    ("Allow me to be your shopping guide today", "producto"),
    # cierre (2)
    ("Thank you for choosing us, you will not regret", "cierre"),
    ("Are you looking for a gift or something for yourself", "cierre"),
    # upselling (2)
    ("Hello! We have special promotions today", "upselling"),
    ("Hello, are you familiar with our loyalty program", "upselling"),
    # precios (1)
    ("Would you like to know our daily deals", "precios"),
    # botones (1)
    ("Would you like a bag for your belongings", "botones"),
    # tour (1)
    ("Welcome! Would you like a demonstration", "tour"),
    # regalos (1)
    ("Hello, are you looking for something for a special occasion", "regalos"),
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
print(f'producto: {counts.get("producto", 0)}')
print(f'cierre: {counts.get("cierre", 0)}')
print(f'upselling: {counts.get("upselling", 0)}')
print(f'precios: {counts.get("precios", 0)}')
