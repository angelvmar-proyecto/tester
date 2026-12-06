js = open('www/js/app.js', encoding='utf-8').read()
if 'spa_tratamientos:' in js:
    print('SKIP: ya registradas')
else:
    anchor = "  custom:        { icon:'⭐', label:'Personalizadas' }"
    if anchor not in js:
        anchor = "  custom: { icon:'⭐', label:'Personalizadas' }"
    nuevas = """  spa_tratamientos: { icon:'💆', label:'Spa - Tratamientos' },
  spa_rituales: { icon:'🌿', label:'Spa - Rituales' },
  spa_paquetes: { icon:'🎁', label:'Spa - Paquetes' },
""" + anchor
    js = js.replace(anchor, nuevas, 1)
    print('OK: 3 categorías añadidas al META')
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
