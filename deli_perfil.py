js = open('www/js/app.js', encoding='utf-8').read()
old = "  deli: { name: '🛒 Deli / Tienda', cats: ['bienvenida', 'producto', 'precios', 'objeciones', 'cierre'] },"
new = "  deli: { name: '🛒 Deli / Tienda', cats: ['deli_comida', 'deli_bebidas', 'deli_snacks', 'bienvenida', 'precios', 'objeciones', 'cierre'] },"
if old in js:
    js = js.replace(old, new, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: perfil Deli actualizado')
else:
    print('SKIP: patrón no encontrado')
