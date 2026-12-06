js = open('www/js/app.js', encoding='utf-8').read()

# Reemplazos en los grupos y perfiles
reemplazos = [
    ("'dialogos'", "'preguntas_generales'"),
    ("'informacion'", "'preguntas_generales'"),
    ("'calificacion'", "'postventa'"),
    ("'presentacion'", "'bienvenida'"),
]

for old, new in reemplazos:
    count = js.count(old)
    if count > 0:
        js = js.replace(old, new)
        print(f'OK: {old} -> {new} ({count} ocurrencias)')
    else:
        print(f'SKIP: {old} (sin ocurrencias)')

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: grupos y perfiles actualizados')
