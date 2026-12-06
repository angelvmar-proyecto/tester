js = open('www/js/app.js', encoding='utf-8').read()
if 'wedding_flores:' in js:
    print('SKIP: ya registradas')
else:
    # Añadir al CATEGORY_META después de wedding_planner
    anchor = "  wedding_planner: { icon:'💒', label:'Wedding Planner' },"
    nuevas = anchor + """
  wedding_flores: { icon:'💐', label:'Wedding - Flores' },
  wedding_musica: { icon:'🎵', label:'Wedding - Música' },
  wedding_catering: { icon:'🍽️', label:'Wedding - Catering' },
  wedding_decoracion: { icon:'🎀', label:'Wedding - Decoración' },
  wedding_pastel: { icon:'🎂', label:'Wedding - Pastel y Detalles' },"""
    js = js.replace(anchor, nuevas, 1)
    print('OK: 5 categorías añadidas al META')
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
