js = open('www/js/app.js', encoding='utf-8').read()
old = "  tequila: { name: '🥂 Vendedor Tequila', cats: ['tequila', 'precios', 'cierre', 'objeciones'] },"
new = "  tequila: { name: '🥂 Vendedor Tequila', cats: ['tequila', 'tequila_tipos', 'tequila_maridaje', 'tequila_cata', 'precios', 'cierre', 'objeciones'] },"
if old in js:
    js = js.replace(old, new, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: perfil Tequila actualizado')
else:
    print('SKIP: patrón no encontrado')
