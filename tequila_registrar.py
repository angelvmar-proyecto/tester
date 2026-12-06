js = open('www/js/app.js', encoding='utf-8').read()
if 'tequila_tipos:' in js:
    print('SKIP: ya registradas')
else:
    anchor = "  custom:        { icon:'⭐', label:'Personalizadas' }"
    if anchor not in js:
        anchor = "  custom: { icon:'⭐', label:'Personalizadas' }"
    nuevas = """  tequila_tipos: { icon:'🌵', label:'Tequila - Tipos' },
  tequila_maridaje: { icon:'🍫', label:'Tequila - Maridaje' },
  tequila_cata: { icon:'🥃', label:'Tequila - Cata' },
""" + anchor
    js = js.replace(anchor, nuevas, 1)
    print('OK: 3 categorías añadidas al META')
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
