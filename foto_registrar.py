js = open('www/js/app.js', encoding='utf-8').read()
if 'foto_paquetes:' in js:
    print('SKIP: ya registradas')
else:
    anchor = "  custom:        { icon:'⭐', label:'Personalizadas' }"
    if anchor not in js:
        anchor = "  custom: { icon:'⭐', label:'Personalizadas' }"
    nuevas = """  foto_paquetes: { icon:'📸', label:'Foto - Paquetes' },
  foto_sesiones: { icon:'🌅', label:'Foto - Sesiones' },
  foto_entregas: { icon:'🖼️', label:'Foto - Entregas' },
""" + anchor
    js = js.replace(anchor, nuevas, 1)
    print('OK: 3 categorías añadidas al META')
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
