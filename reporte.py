import json
from collections import Counter

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

# Agrupar por categoría
por_cat = {}
for item in db:
    cat = item.get('c', 'sin_categoria')
    por_cat.setdefault(cat, []).append(item)

# Generar reporte
with open('reporte_categorias.txt', 'w', encoding='utf-8') as f:
    f.write(f"TOTAL DE FRASES: {len(db)}\n")
    f.write(f"TOTAL DE CATEGORÍAS: {len(por_cat)}\n")
    f.write("=" * 60 + "\n\n")
    
    for cat in sorted(por_cat.keys(), key=lambda x: -len(por_cat[x])):
        items = por_cat[cat]
        f.write(f"\n📂 {cat.upper()} ({len(items)} frases)\n")
        f.write("-" * 60 + "\n")
        for item in items[:3]:
            f.write(f"  EN: {item['n'][:70]}\n")
            f.write(f"  ES: {item['e'][:70]}\n")
        if len(items) > 3:
            f.write(f"  ... (+{len(items)-3} más)\n")
        f.write("\n")

print(f"✅ Reporte generado: reporte_categorias.txt")
print(f"   {len(db)} frases en {len(por_cat)} categorías")
