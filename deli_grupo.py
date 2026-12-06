js = open('www/js/app.js', encoding='utf-8').read()
# Verificar que exista el grupo ventas y añadir las 3 nuevas
if "'deli_comida'" in js:
    print('SKIP: ya están en un grupo')
else:
    # Buscar el cierre del grupo ventas
    import re
    m = re.search(r"(ventas:\s*\{[^}]*cats:\s*\[)([^\]]*)(\])", js)
    if m:
        contenido = m.group(2).rstrip()
        nuevo = m.group(1) + contenido + ", 'deli_comida', 'deli_bebidas', 'deli_snacks'" + m.group(3)
        js = js[:m.start()] + nuevo + js[m.end():]
        open('www/js/app.js', 'w', encoding='utf-8').write(js)
        print('OK: 3 categorias Deli añadidas al grupo Ventas')
    else:
        print('ERROR: grupo ventas no encontrado')
