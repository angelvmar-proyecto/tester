import json, re
from collections import Counter, defaultdict

# 1. Cargar la BD
db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))
cats_db = Counter(d.get('c') for d in db)

# 2. Cargar app.js y extraer categorías referenciadas
js = open('www/js/app.js', encoding='utf-8').read()

# Categorías en CATEGORY_META
meta_cats = set(re.findall(r"^\s*(\w+):\s*\{ icon:", js, re.MULTILINE))

# Categorías en CATEGORY_GROUPS
cat_groups_block = re.search(r"CATEGORY_GROUPS\s*=\s*\{(.*?)\n\};", js, re.DOTALL)
cat_groups_refs = set(re.findall(r"'(\w+)'", cat_groups_block.group(1))) if cat_groups_block else set()

# Categorías en PROFILES
profiles_block = re.search(r"const PROFILES\s*=\s*\{(.*?)\n\};", js, re.DOTALL)
profile_cats_refs = set(re.findall(r"'(\w+)'", profiles_block.group(1))) if profiles_block else set()

# Perfiles
profile_keys = set(re.findall(r"^\s*(\w+):\s*\{ name:", profiles_block.group(1), re.MULTILINE)) if profiles_block else set()

# 3. ANÁLISIS
print("=" * 70)
print("AUDITORÍA DE INTEGRIDAD")
print("=" * 70)
print(f"Total frases: {len(db)}")
print(f"Total categorías en BD: {len(cats_db)}")
print(f"Total categorías en META: {len(meta_cats)}")
print(f"Total perfiles: {len(profile_keys)}")
print()

# 3.1 Categorías en BD que NO están en el META
print("━" * 70)
print("1. CATEGORÍAS EN BD SIN META (no aparecerán en la app):")
print("━" * 70)
huerfanas_meta = set(cats_db.keys()) - meta_cats
if huerfanas_meta:
    for c in sorted(huerfanas_meta):
        print(f"   ⚠️  {c} ({cats_db[c]} frases)")
else:
    print("   ✅ Todas las categorías en BD tienen meta")
print()

# 3.2 Categorías en META que NO están en la BD (meta huérfana)
print("━" * 70)
print("2. CATEGORÍAS EN META SIN FRASES EN BD:")
print("━" * 70)
meta_sin_db = meta_cats - set(cats_db.keys()) - {'custom'}
if meta_sin_db:
    for c in sorted(meta_sin_db):
        print(f"   ⚠️  {c} (0 frases)")
else:
    print("   ✅ Todas las categorías del meta tienen frases")
print()

# 3.3 Categorías en PROFILES que no existen en la BD
print("━" * 70)
print("3. CATEGORÍAS EN PERFILES QUE NO EXISTEN EN BD:")
print("━" * 70)
profile_sin_db = profile_cats_refs - set(cats_db.keys())
if profile_sin_db:
    for c in sorted(profile_sin_db):
        print(f"   ⚠️  {c} (referenciada en un perfil, pero no hay frases)")
else:
    print("   ✅ Todos los perfiles apuntan a categorías válidas")
print()

# 3.4 Categorías en GROUPS que no existen en la BD
print("━" * 70)
print("4. CATEGORÍAS EN GRUPOS QUE NO EXISTEN EN BD:")
print("━" * 70)
groups_sin_db = cat_groups_refs - set(cats_db.keys())
if groups_sin_db:
    for c in sorted(groups_sin_db):
        print(f"   ⚠️  {c} (en un grupo, pero no hay frases)")
else:
    print("   ✅ Todos los grupos apuntan a categorías válidas")
print()

# 3.5 Frases duplicadas entre categorías
print("━" * 70)
print("5. FRASES DUPLICADAS (misma frase en 2+ categorías):")
print("━" * 70)
by_english = defaultdict(list)
for d in db:
    key = d['n'].lower().strip()
    by_english[key].append(d)
duplicadas = {k: v for k, v in by_english.items() if len(v) > 1}
if duplicadas:
    print(f"   ⚠️  {len(duplicadas)} frases aparecen en múltiples categorías:")
    for k, v in list(duplicadas.items())[:20]:
        cats_list = [item['c'] for item in v]
        print(f"      • {v[0]['n'][:60]}")
        print(f"        → Categorías: {cats_list}")
    if len(duplicadas) > 20:
        print(f"   ... y {len(duplicadas)-20} más")
else:
    print("   ✅ No hay frases duplicadas entre categorías")
print()

# 3.6 Perfiles vacíos
print("━" * 70)
print("6. PERFILES QUE APUNTAN A CATEGORÍAS VACÍAS:")
print("━" * 70)
# Extraer los cats de cada perfil
profile_cats = re.findall(r"^\s*(\w+):\s*\{\s*name:\s*'[^']*',\s*cats:\s*\[([^\]]*)\]", profiles_block.group(1), re.MULTILINE) if profiles_block else []
problemas = []
for pkey, cats_str in profile_cats:
    cats_list = re.findall(r"'(\w+)'", cats_str)
    valid_cats = [c for c in cats_list if c in cats_db]
    if len(valid_cats) == 0:
        problemas.append((pkey, cats_list))
if problemas:
    for pkey, cats in problemas:
        print(f"   ⚠️  Perfil '{pkey}' apunta a categorías vacías: {cats}")
else:
    print("   ✅ Todos los perfiles tienen al menos 1 categoría con frases")
print()

# 3.7 Top 10 categorías más grandes y top 10 más pequeñas
print("━" * 70)
print("7. DISTRIBUCIÓN DE FRASES POR CATEGORÍA:")
print("━" * 70)
print("   TOP 10 MÁS GRANDES:")
for cat, count in cats_db.most_common(10):
    print(f"      {count:4d}  {cat}")
print()
print("   TOP 10 MÁS PEQUEÑAS (posibles candidatas a fusión):")
for cat, count in cats_db.most_common()[-10:]:
    print(f"      {count:4d}  {cat}")
print()

# 3.8 Resumen final
print("=" * 70)
print("RESUMEN")
print("=" * 70)
problemas_total = len(huerfanas_meta) + len(meta_sin_db) + len(profile_sin_db) + len(groups_sin_db) + len(duplicadas) + len(problemas)
if problemas_total == 0:
    print("   🎉 INTEGRIDAD PERFECTA: no se encontraron problemas")
else:
    print(f"   ⚠️  Total de problemas detectados: {problemas_total}")
print("=" * 70)
