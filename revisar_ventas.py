import json, re
from collections import Counter, defaultdict

# Cargar DB
db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

# Cargar JS
js = open('www/js/app.js', encoding='utf-8').read()

# Extraer PROFILES
profiles_match = re.search(r"const PROFILES\s*=\s*\{(.*?)\n\};", js, re.DOTALL)
profiles_block = profiles_match.group(1) if profiles_match else ""
profiles = re.findall(r"^\s*(\w+):\s*\{\s*name:\s*'([^']*)',\s*cats:\s*\[([^\]]*)\]", profiles_block, re.MULTILINE)

# Contar frases por categoría
phrases_by_cat = defaultdict(list)
for item in db:
    phrases_by_cat[item.get('c', 'sin')].append(item)

# Perfiles de venta a revisar
SALES_PROFILES = ['deli', 'tequila', 'atencion', 'spa_manager', 'fotografo', 'wedding']

sales_found = [(k, n, c) for k, n, c in profiles if k in SALES_PROFILES]

print("=" * 72)
print("  REVISION DE PERFILES DE VENTA")
print("=" * 72)
print(f"\nPerfiles encontrados: {len(sales_found)}\n")

for key, name, cats_str in sales_found:
    cats = re.findall(r"'(\w+)'", cats_str)
    total = sum(len(phrases_by_cat.get(c, [])) for c in cats)
    
    print(f"+-- {name} (perfil: {key})")
    print(f"|  Total: {total} frases")
    print(f"|  Categorias:")
    for cat in cats:
        count = len(phrases_by_cat.get(cat, []))
        bar = "#" * min(count // 5, 30)
        marker = "  <-- VACIA" if count == 0 else ""
        print(f"|    {cat:25s} {count:4d} frases  {bar}{marker}")
    print(f"|")
    print(f"|  Muestra (1 por categoria):")
    for cat in cats:
        phrases = phrases_by_cat.get(cat, [])
        if phrases:
            p = phrases[0]
            print(f"|   - [{cat}] {p['n'][:55]}")
        else:
            print(f"|   - [{cat}] SIN FRASES")
    print(f"+{'=' * 70}")
    print()

# Solapamiento
print("=" * 72)
print("  ANALISIS DE SOLAPAMIENTO ENTRE PERFILES")
print("=" * 72)
print()

all_cats_in_sales = Counter()
for key, name, cats_str in sales_found:
    cats = re.findall(r"'(\w+)'", cats_str)
    for c in cats:
        all_cats_in_sales[c] += 1

print("Categorias compartidas entre perfiles de venta:")
for cat, times in all_cats_in_sales.most_common():
    if times > 1:
        profiles_using = [k for k, n, c in sales_found if f"'{cat}'" in c]
        print(f"  * {cat:20s} -> {times} perfiles ({', '.join(profiles_using)})")
