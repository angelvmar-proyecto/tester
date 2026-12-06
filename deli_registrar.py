js = open('www/js/app.js', encoding='utf-8').read()
if 'deli_comida:' in js:
    print('SKIP: ya registradas')
else:
    anchor = "  custom:        { icon:'⭐', label:'Personalizadas' }"
    if anchor not in js:
        anchor = "  custom: { icon:'⭐', label:'Personalizadas' }"
    nuevas = """  deli_comida: { icon:'🥪', label:'Deli - Comida' },
  deli_bebidas: { icon:'🥤', label:'Deli - Bebidas' },
  deli_snacks: { icon:'🍪', label:'Deli - Snacks' },
""" + anchor
    js = js.replace(anchor, nuevas, 1)
    print('OK: 3 categorías añadidas al META')
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
