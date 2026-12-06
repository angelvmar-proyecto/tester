js = open('www/js/app.js', encoding='utf-8').read()

# Categorías nuevas con sus iconos y labels
nuevas = {
    "calzado": "👟",
    "cosmeticos": "💄",
    "hogar": "🏠",
    "joyeria": "💍",
    "moda": "👗",
    "objeciones": "🤔",
    "perfumes": "🌸",
    "postventa": "⭐",
    "precios": "💰",
    "producto": "📱",
    "renta_infracciones": "⚠️",
    "renta_percances": "🚨",
    "renta_quejas": "💬",
    "renta_seguros": "🛡️",
    "souvenirs": "🏷️",
    "taxfree": "🧾",
    "tour": "🏝️",
    "upselling": "📈",
}

# Buscar el ancla: el primer icon de custom
anchor = "  custom:        { icon:'⭐', label:'Personalizadas' }"
if anchor not in js:
    anchor = "  custom: { icon:'⭐', label:'Personalizadas' }"
    if anchor not in js:
        # Intentar sin espacio
        import re
        m = re.search(r"\s+custom:\s*\{\s*icon:\s*'⭐'", js)
        if m:
            anchor = js[m.start():m.end()]
            anchor = "  custom:        { icon:'⭐', label:'Personalizadas' }"

# Filtrar solo las que NO están en el js
faltantes = [(k, v) for k, v in nuevas.items() if f"{k}:" not in js]

if not faltantes:
    print("SKIP: todas las categorías ya existen")
else:
    lines = []
    for key, icon in faltantes:
        label = key.replace('_', ' ').title()
        lines.append(f"  {key}: {{ icon:'{icon}', label:'{label}' }},")
    insert = "\n".join(lines) + "\n"
    
    if anchor in js:
        js = js.replace(anchor, insert + anchor, 1)
        open('www/js/app.js', 'w', encoding='utf-8').write(js)
        print(f"OK: {len(faltantes)} categorías añadidas al META:")
        for k, v in faltantes:
            print(f"   {v} {k}")
    else:
        print("ERROR: no encontré ancla 'custom'")
