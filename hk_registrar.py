js = open('www/js/app.js', encoding='utf-8').read()

if 'housekeeping_runner:' in js:
    print('SKIP: ya registradas')
else:
    # 1. Añadir al CATEGORY_META (después de camarista)
    anchor = "  camarista: { icon:'🧹', label:'Camarista' },"
    nuevas_meta = anchor + """
  housekeeping: { icon:'🛏️', label:'Housekeeping (Depto)' },
  housekeeping_runner: { icon:'🛒', label:'Housekeeping - Runner' },
  housekeeping_supervisor: { icon:'🧑‍💼', label:'Housekeeping - Supervisor' },"""
    if anchor in js:
        js = js.replace(anchor, nuevas_meta, 1)
        print('OK: 3 categorías añadidas al CATEGORY_META')
    else:
        print('WARN: ancla camarista no encontrada')

    # 2. Añadir al grupo Hotel (categorías)
    old_cat = "'camarista', 'areas_publicas'"
    new_cat = "'camarista', 'housekeeping', 'housekeeping_runner', 'housekeeping_supervisor', 'areas_publicas'"
    if old_cat in js:
        js = js.replace(old_cat, new_cat, 1)
        print('OK: añadidas al grupo Hotel (categorías)')

    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: archivo guardado')
