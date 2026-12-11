import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

# Prefijos únicos (primeros 30-40 caracteres) para evitar ambigüedades
movimientos = [
    # A informacion (26)
    ("Our park is open daily", "informacion"),
    ("We have showers and changing rooms", "informacion"),
    ("Your safety is our priority", "informacion"),
    ("All our activities include certified", "informacion"),
    ("Our hours of operation", "informacion"),
    ("The restrooms are located", "informacion"),
    ("There is a convenience store", "informacion"),
    ("We have free Wi-Fi service", "informacion"),
    ("The shuttle passes every 30", "informacion"),
    ("You can leave your luggage at the reception", "informacion"),
    ("If you lose something", "informacion"),
    ("There is no ATM inside", "informacion"),
    ("The beach is public access", "informacion"),
    ("The nearest hospital", "informacion"),
    ("Do you need a map of the area", "informacion"),
    ("Children must be accompanied", "informacion"),
    ("The tap water is potable", "informacion"),
    ("To call a taxi, dial", "informacion"),
    ("The pharmacy is open", "informacion"),
    ("You can rent chairs and umbrellas", "informacion"),
    ("Tipping is optional", "informacion"),
    ("There is free parking", "informacion"),
    ("The main restaurant opens", "informacion"),
    ("You can charge your phone", "informacion"),
    ("Where is the beach", "informacion"),
    ("Is the tap water drinkable", "informacion"),
    # A postventa (4)
    ("Thank you for visiting", "postventa"),
    ("Wishing you an unforgettable", "postventa"),
    ("Follow our social media", "postventa"),
    ("Would you recommend our park", "postventa"),
    # A tour (3)
    ("Wear comfortable clothing", "tour"),
    ("What time does the tour leave", "tour"),
    ("Does the tour include food", "tour"),
    # A preguntas_clientes (10)
    ("Do you have any questions about schedules", "preguntas_clientes"),
    ("Where is the bathroom", "preguntas_clientes"),
    ("What happens if it rains", "preguntas_clientes"),
    ("Do I need to know how to swim", "preguntas_clientes"),
    ("How do I call a taxi", "preguntas_clientes"),
    ("Can you take a picture of me", "preguntas_clientes"),
    ("Is there a doctor nearby", "preguntas_clientes"),
    ("Is it safe to walk at night", "preguntas_clientes"),
    ("Do you ship to my country", "preguntas_clientes"),
    ("Do you have any medical conditions", "preguntas_clientes"),
    # A precios (5)
    ("We accept credit cards", "precios"),
    ("How much does it cost", "precios"),
    ("Do you accept credit cards", "precios"),
    ("Do you have change for 100", "precios"),
    ("Is there a discount for children", "precios"),
    # Específicas (5)
    ("Official photos can be picked", "fotografo"),
    ("Do you have this in another size", "producto"),
    ("Do you have pool towels", "areas_publicas"),
    ("Can I leave my luggage", "recepcion"),
    ("Are the photos included", "fotografo"),
]

moved = 0
no_encontradas = []

for item in db:
    if item.get('c') != 'preguntas_generales':
        continue
    texto = item['n']
    matched = False
    for prefix, nueva_cat in movimientos:
        if texto.lower().startswith(prefix.lower()):
            item['c'] = nueva_cat
            moved += 1
            matched = True
            break
    if not matched:
        no_encontradas.append(texto)

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

print(f'Movidas: {moved}')
if no_encontradas:
    print(f'\nNO ENCONTRADAS ({len(no_encontradas)}):')
    for t in no_encontradas:
        print(f'  - {t[:70]}')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\npreguntas_generales restantes: {counts.get("preguntas_generales", 0)}')
print(f'informacion: {counts.get("informacion", 0)}')
print(f'postventa: {counts.get("postventa", 0)}')
print(f'precios: {counts.get("precios", 0)}')
print(f'preguntas_clientes: {counts.get("preguntas_clientes", 0)}')
print(f'tour: {counts.get("tour", 0)}')
print(f'\nTotal DB: {len(db)}')
