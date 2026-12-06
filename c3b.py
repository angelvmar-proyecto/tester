js = open('www/js/app.js', encoding='utf-8').read()
if 'wedding_planner:' in js:
    print('SKIP: ya registradas')
else:
    # 1. Añadir al CATEGORY_META
    meta_anchor = "  guest_relations: { icon:'🎩', label:'Guest Relations' },"
    meta_new = meta_anchor + "\n  wedding_planner: { icon:'💒', label:'Wedding Planner' },\n  ventas_spa: { icon:'💆‍♀️', label:'Ventas de Spa' },"
    js = js.replace(meta_anchor, meta_new, 1)
    # 2. Añadir al grupo hotel (categorías)
    old_cat = "'chef', 'guest_relations'] }"
    new_cat = "'chef', 'guest_relations', 'wedding_planner', 'ventas_spa'] }"
    js = js.replace(old_cat, new_cat, 1)
    # 3. Añadir perfiles
    anchor_prof = "  guest: { name: '🎩 Guest Relations', cats: ['guest_relations', 'botones', 'recepcion', 'concierge'] },"
    nuevos_prof = anchor_prof + "\n  wedding: { name: '💒 Wedding Planner', cats: ['wedding_planner', 'banquetes', 'guest_relations', 'botones'] },\n  ventas_spa: { name: '💆‍♀️ Ventas Spa', cats: ['ventas_spa', 'spa', 'precios', 'cierre'] },"
    js = js.replace(anchor_prof, nuevos_prof, 1)
    # 4. Añadir al grupo hotel (perfiles)
    old_prof = "'chef', 'guest'] }"
    new_prof = "'chef', 'guest', 'wedding', 'ventas_spa'] }"
    js = js.replace(old_prof, new_prof, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: wedding + spa registradas')
