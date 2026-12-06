js = open('www/js/app.js', encoding='utf-8').read()
if 'fotografo:' in js:
    print('SKIP: ya registradas')
else:
    # 1. Metas
    meta_anchor = "  ventas_spa: { icon:'💆‍♀️', label:'Ventas de Spa' },"
    meta_new = meta_anchor + "\n  fotografo: { icon:'📸', label:'Fotógrafo' },\n  beach_attendant: { icon:'🏖️', label:'Beach Attendant' },"
    js = js.replace(meta_anchor, meta_new, 1)
    # 2. Grupo hotel (categorías)
    old_cat = "'wedding_planner', 'ventas_spa'] }"
    new_cat = "'wedding_planner', 'ventas_spa', 'fotografo', 'beach_attendant'] }"
    js = js.replace(old_cat, new_cat, 1)
    # 3. Perfiles nuevos
    anchor_prof = "  ventas_spa: { name: '💆‍♀️ Ventas Spa', cats: ['ventas_spa', 'spa', 'precios', 'cierre'] },"
    nuevos_prof = anchor_prof + "\n  fotografo: { name: '📸 Fotógrafo', cats: ['fotografo', 'tour', 'bienvenida', 'cierre'] },\n  beach: { name: '🏖️ Beach Attendant', cats: ['beach_attendant', 'areas_publicas', 'seguridad', 'ventas_spa'] },"
    js = js.replace(anchor_prof, nuevos_prof, 1)
    # 4. Grupo hotel (perfiles)
    old_prof = "'wedding', 'ventas_spa'] }"
    new_prof = "'wedding', 'ventas_spa', 'fotografo', 'beach'] }"
    js = js.replace(old_prof, new_prof, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: fotografo + beach registradas')
