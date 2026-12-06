import json

# Definir qué frase se queda en qué categoría (eliminar la otra)
# Regla: mantener en la categoría más específica, eliminar de la genérica
eliminaciones = [
    ("The color does not fade with washing.", "producto"),       # queda en moda
    ("We are here to make your life easier.", "postventa"),       # queda en bienvenida
    ("Would you like me to include the free accessory?", "cierre"),   # queda en upselling
    ("Would you like me to include the sample product?", "cierre"),  # queda en upselling
    ("Do you accept credit cards?", "precios"),                    # queda en preguntas_generales
    ("Children must be accompanied by an adult.", "tirolesa"),    # queda en preguntas_generales
]

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))
eliminadas = 0
for frase, cat_a_eliminar in eliminaciones:
    nuevas = []
    for item in db:
        if item['n'].lower().strip() == frase.lower().strip() and item.get('c') == cat_a_eliminar:
            eliminadas += 1
            print(f"   Eliminada: '{frase[:50]}...' de '{cat_a_eliminar}'")
            continue
        nuevas.append(item)
    db = nuevas

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')
print(f'Total eliminadas: {eliminadas}')
print(f'Nuevo total DB: {len(db)}')
