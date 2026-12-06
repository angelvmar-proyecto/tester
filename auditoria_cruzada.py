import json
import re
from collections import defaultdict

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

# === PALABRAS CLAVE POR CATEGORÍA ===
# Si una frase está en la categoría X pero contiene muchas palabras clave de Y, es sospechosa
KEYWORDS = {
    'buceo': ['dive', 'diving', 'snorkel', 'underwater', 'reef', 'coral', 'regulator', 'tank', 'wetsuit', 'fins', 'mask', 'oxygen', 'depth', 'bucear', 'buceo', 'arrecife', 'tanque', 'aletas'],
    'yates': ['yacht', 'boat', 'sail', 'anchor', 'deck', 'captain', 'crew', 'sea', 'ocean', 'cruise', 'yate', 'barco', 'cubierta', 'capitán', 'muelle'],
    'tequila': ['tequila', 'agave', 'mezcal', 'shot', 'margarita', 'reposado', 'añejo', 'blanco', 'distillery', 'jalisco', 'limón', 'sal', 'caballito'],
    'spa': ['massage', 'spa', 'facial', 'treatment', 'aromatherapy', 'masaje', 'tratamiento', 'facial', 'aromaterapia', 'relax', 'relajante', 'piedras', 'stone', 'wrap', 'scrub'],
    'wedding': ['wedding', 'bride', 'groom', 'bouquet', 'ceremony', 'boda', 'novia', 'novio', 'ramo', 'ceremonia', 'anillo', 'ring'],
    'foto': ['photo', 'picture', 'camera', 'shoot', 'album', 'foto', 'cámara', 'álbum', 'session', 'sesión'],
    'deli': ['sandwich', 'burger', 'coffee', 'snack', 'chips', 'sándwich', 'hamburguesa', 'café', 'botana', 'jugo', 'juice'],
    'room_service': ['room service', 'tray', 'servicio a la habitación', 'charola', 'bandeja'],
    'aeropuerto': ['flight', 'boarding', 'passport', 'luggage', 'terminal', 'vuelo', 'pasaporte', 'equipaje', 'abordar', 'aerolínea', 'airline'],
    'recepcion': ['check-in', 'check-out', 'reservation', 'lobby', 'reservación', 'recepción'],
    'housekeeping': ['housekeeping', 'towel', 'cleaning', 'linens', 'toalla', 'limpieza', 'sábanas'],
    'spa_tratamientos': ['massage', 'facial', 'treatment', 'masaje', 'tratamiento'],
    'spa_rituales': ['ritual', 'copal', 'chocolate', 'maya'],
    'spa_paquetes': ['package', 'paquete', 'couples package'],
    'foto_paquetes': ['package', 'album', 'print', 'paquete', 'álbum'],
    'foto_sesiones': ['session', 'photo shoot', 'sesión', 'playa', 'beach'],
    'foto_entregas': ['delivery', 'print', 'USB', 'email', 'entrega', 'impresión'],
    'wedding_flores': ['flower', 'bouquet', 'flor', 'ramo', 'orchid', 'rosa', 'rose'],
    'wedding_musica': ['music', 'band', 'DJ', 'song', 'música', 'banda', 'canción'],
    'wedding_catering': ['menu', 'food', 'wine', 'buffet', 'menú', 'comida', 'vino'],
    'wedding_decoracion': ['decor', 'arch', 'table', 'decoración', 'arco', 'mesa'],
    'wedding_pastel': ['cake', 'pastel', 'tier', 'piso'],
    'tequila_tipos': ['blanco', 'reposado', 'añejo', 'agave', 'cristalino'],
    'tequila_maridaje': ['pair', 'maridaje', 'pairing', 'chocolate', 'cheese', 'queso'],
    'tequila_cata': ['tasting', 'cata', 'sip', 'sorbo', 'flight'],
    'deli_comida': ['sandwich', 'burger', 'sándwich', 'hamburguesa', 'comida', 'bread', 'pan'],
    'deli_bebidas': ['drink', 'coffee', 'juice', 'bebida', 'café', 'jugo', 'refresco'],
    'deli_snacks': ['snack', 'chips', 'cookie', 'botana', 'galleta', 'dulce'],
}

# Invertir: para cada categoría, qué palabras clave NO deberían aparecer
# (las de otras categorías)
ALL_KEYWORDS = defaultdict(set)
for cat, words in KEYWORDS.items():
    ALL_KEYWORDS[cat] = set(w.lower() for w in words)

# Detectar intrusas
sospechosas = []

for item in db:
    cat = item.get('c', '')
    frase_en = item['n'].lower()
    frase_es = item['e'].lower()
    texto = frase_en + ' ' + frase_es

    # Contar coincidencias con palabras clave de la propia categoría
    propias = ALL_KEYWORDS.get(cat, set())
    matches_propios = sum(1 for kw in propias if kw in texto)

    # Detectar palabras clave de OTRAS categorías
    otras_matches = defaultdict(list)
    for otra_cat, kws in ALL_KEYWORDS.items():
        if otra_cat == cat:
            continue
        for kw in kws:
            if kw in texto:
                otras_matches[otra_cat].append(kw)

    # Si la frase tiene más coincidencias de otra categoría que de la propia
    if otras_matches and matches_propios == 0:
        # Encontrar la categoría con más coincidencias ajenas
        best_other = max(otras_matches.items(), key=lambda x: len(x[1]))
        otra_cat, matched_kws = best_other
        if len(matched_kws) >= 2:  # Al menos 2 palabras clave de otra categoría
            sospechosas.append({
                'categoria_actual': cat,
                'categoria_sugerida': otra_cat,
                'palabras_clave': matched_kws[:3],
                'en': item['n'],
                'es': item['e']
            })

# Reporte
print("=" * 75)
print("AUDITORÍA CRUZADA - FRASES SOSPECHOSAS")
print("=" * 75)
print(f"\nTotal de frases analizadas: {len(db)}")
print(f"Frases sospechosas detectadas: {len(sospechosas)}\n")

# Agrupar por categoría actual
por_cat = defaultdict(list)
for s in sospechosas:
    por_cat[s['categoria_actual']].append(s)

for cat_actual in sorted(por_cat.keys(), key=lambda x: -len(por_cat[x])):
    items = por_cat[cat_actual]
    print(f"\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
    print(f"📂 Categoría: {cat_actual.upper()} ({len(items)} sospechosas)")
    print(f"━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
    for s in items[:10]:  # Max 10 por categoría
        print(f"\n  Sugerida: {s['categoria_sugerida']}")
        print(f"  Palabras clave ajenas: {', '.join(s['palabras_clave'])}")
        print(f"  EN: {s['en'][:80]}")
        print(f"  ES: {s['es'][:80]}")
    if len(items) > 10:
        print(f"\n  ... y {len(items)-10} más")

print("\n" + "=" * 75)
print("FIN DEL REPORTE")
print("=" * 75)
