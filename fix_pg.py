js = open('www/js/app.js', encoding='utf-8').read()

# 1. Arreglar el duplicado en atencion
old_dup = "cats: ['preguntas_clientes', 'preguntas_generales', 'preguntas_generales', 'postventa', 'bienvenida']"
new_dup = "cats: ['preguntas_clientes', 'informacion', 'postventa', 'bienvenida']"
if old_dup in js:
    js = js.replace(old_dup, new_dup, 1)
    print('OK: duplicado de atencion arreglado')

# 2. Reemplazar todas las demás apariciones de preguntas_generales por informacion en roles
# (pero NO en el CATEGORY_META donde dice "preguntas_generales: { icon:")
import re

# Contar apariciones antes
antes = js.count('preguntas_generales')

# Reemplazar solo cuando NO sea la línea del CATEGORY_META
# El CATEGORY_META tiene "preguntas_generales:" seguido de " { icon:"
# Los roles tienen "'preguntas_generales'" con comillas
js = js.replace("'preguntas_generales'", "'informacion'")

despues = js.count('preguntas_generales')
print(f'Reemplazos en roles: {antes - despues}')
print(f'Apariciones restantes (debe ser 1, la del META): {despues}')

# 3. Eliminar la entrada del CATEGORY_META
old_meta = "  preguntas_generales: { icon:'💬', label:'Preguntas Generales' },\n"
if old_meta in js:
    js = js.replace(old_meta, '', 1)
    print('OK: eliminado del CATEGORY_META')

# 4. Verificar si informacion está en CATEGORY_META
if "informacion: { icon:" not in js:
    # Añadir informacion al META antes de custom
    anchor = "  custom:        { icon:'⭐', label:'Personalizadas' }"
    if anchor not in js:
        anchor = "  custom: { icon:'⭐', label:'Personalizadas' }"
    nueva_meta = "  informacion: { icon:'ℹ️', label:'Información' },\n" + anchor
    js = js.replace(anchor, nueva_meta, 1)
    print('OK: informacion añadida al CATEGORY_META')

# 5. Verificar si informacion está en el grupo atencion
if "'informacion'" not in js.split('CATEGORY_GROUPS')[1].split('PROFILE_GROUPS')[0] if 'CATEGORY_GROUPS' in js else False:
    print('WARN: informacion no está en ningún grupo (verificar manualmente)')
else:
    print('OK: informacion ya está en un grupo')

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: archivo guardado')
