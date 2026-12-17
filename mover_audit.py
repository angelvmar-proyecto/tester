import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    # Intrusas claras (3)
    ("Could you speak more slowly, please?", "preguntas_clientes"),
    ("I am sorry, I don't speak Spanish", "preguntas_clientes"),
    ("Do you have a wheelchair available", "asistencia_pmr"),
    # Borderline (3)
    ("Is there a safe in the room", "informacion"),
    ("I forgot the safe combination", "recepcion"),
    ("Can I get a late check-out", "recepcion"),
]

moved = 0
for item in db:
    if item.get('c') != 'auditoria_nocturna':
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
print(f'auditoria_nocturna ahora tiene: {counts.get("auditoria_nocturna", 0)} frases')
print(f'preguntas_clientes: {counts.get("preguntas_clientes", 0)}')
print(f'asistencia_pmr: {counts.get("asistencia_pmr", 0)}')
print(f'informacion: {counts.get("informacion", 0)}')
print(f'recepcion: {counts.get("recepcion", 0)}')
