js = open('www/js/app.js', encoding='utf-8').read()

# Quitar las 4 categorías del CATEGORY_META
eliminar = [
    "  housekeeping: { icon:'🧹', label:'Ama de Llaves' },\n",
    "  ventas_spa: { icon:'💆‍♀️', label:'Ventas de Spa' },\n",
    "  precio: { icon:'💰', label:'Precio' },\n",
    "  hostes: { icon:'🛎️', label:'Hostes' },\n",
]

for line in eliminar:
    if line in js:
        js = js.replace(line, '', 1)
        print('OK eliminado del meta:', line.strip()[:50])
    else:
        print('SKIP (no encontrado):', line.strip()[:50])

# Quitar de los CATEGORY_GROUPS
for cat in ["'housekeeping'", "'ventas_spa'", "'precio'", "'hostes'"]:
    # Buscar y quitar del array de cats
    js = js.replace(", " + cat, "").replace(cat + ", ", "")

# Renombrar ventas_spa en PROFILE_GROUPS
js = js.replace("'ventas_spa'", "'spa'")

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: app.js actualizado')
