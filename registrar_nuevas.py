js = open('www/js/app.js', encoding='utf-8').read()

if 'timeshare_club:' in js:
    print('SKIP: ya registradas')
else:
    # 1. Añadir al CATEGORY_META
    anchor = "  custom:        { icon:'⭐', label:'Personalizadas' }"
    if anchor not in js:
        anchor = "  custom: { icon:'⭐', label:'Personalizadas' }"
    nuevas_meta = """  timeshare_club: { icon:'🏖️', label:'Timeshare / Club Vacacional' },
  presentacion_guia: { icon:'🎤', label:'Presentación del Guía' },
""" + anchor
    js = js.replace(anchor, nuevas_meta, 1)
    print('OK: 2 categorías añadidas al CATEGORY_META')

    # 2. Añadir timeshare_club al grupo Ventas
    old_ventas = "'precios', 'producto'"
    new_ventas = "'precios', 'producto', 'timeshare_club'"
    if old_ventas in js:
        js = js.replace(old_ventas, new_ventas, 1)
        print('OK: timeshare_club añadido al grupo Ventas')

    # 3. Añadir presentacion_guia al grupo Tours
    old_tours = "cats: ['tour', 'tirolesa'"
    new_tours = "cats: ['tour', 'presentacion_guia', 'tirolesa'"
    if old_tours in js:
        js = js.replace(old_tours, new_tours, 1)
        print('OK: presentacion_guia añadido al grupo Tours')

    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: archivo guardado')
