import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

# Las frases exactas a eliminar
frases_a_eliminar = [
    "Good evening, room service. How can I help you?",
    "Your order will arrive in about 30 minutes.",
    "Would you like to charge this to your room?",
    "Would you like me to bring cutlery for two people?",
]

db_nuevo = []
eliminadas = 0

for item in db:
    if item.get('c') == 'room_service' and item.get('n') in frases_a_eliminar:
        eliminadas += 1
        print(f'🗑️ Eliminada: "{item.get("n")[:60]}..."')
        continue
    db_nuevo.append(item)

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db_nuevo, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db_nuevo)
print(f'\nTotal eliminadas: {eliminadas}')
print(f'room_service ahora tiene: {counts.get("room_service", 0)} frases')
print(f'Total DB: {len(db_nuevo)}')
