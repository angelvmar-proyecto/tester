js = open('www/js/app.js', encoding='utf-8').read()
old = "  spa_manager: { name: '💆‍♀️ Ventas Spa', cats: ['spa', 'precios', 'cierre'] },"
new = "  spa_manager: { name: '💆‍♀️ Ventas Spa', cats: ['spa', 'spa_tratamientos', 'spa_rituales', 'spa_paquetes', 'precios', 'cierre'] },"
if old in js:
    js = js.replace(old, new, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: perfil Spa actualizado')
else:
    print('SKIP: patrón no encontrado')
