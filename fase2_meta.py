import re
js = open('www/js/app.js', encoding='utf-8').read()

# 1. Eliminar las 4 categorías huérfanas del meta
eliminar = ['dialogos', 'informacion', 'calificacion', 'presentacion']
for cat in eliminar:
    patron = r"^\s*" + cat + r":\s*\{[^}]*\},\s*$"
    nuevo = re.sub(patron, "", js, count=1, flags=re.MULTILINE)
    if nuevo != js:
        print('OK eliminado:', cat)
        js = nuevo
    else:
        print('SKIP (no encontrado):', cat)

# 2. Añadir preguntas_generales al meta (después de dialogos que ya no existe, lo pongo antes de 'custom')
if 'preguntas_generales:' not in js:
    anchor = "  custom:        { icon:'⭐', label:'Personalizadas' }"
    if anchor not in js:
        anchor = "  custom: { icon:'⭐', label:'Personalizadas' }"
    nueva_linea = "  preguntas_generales: { icon:'💬', label:'Preguntas Generales' },\n" + anchor
    js = js.replace(anchor, nueva_linea, 1)
    print('OK agregado: preguntas_generales')

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: CATEGORY_META actualizado')
