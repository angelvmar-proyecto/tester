js = open('www/js/app.js', encoding='utf-8').read()
if 'butler:' in js:
    print('SKIP: ya registrado')
else:
    # 1. Añadir al CATEGORY_META (después de guest_relations)
    meta_anchor = "  guest_relations: { icon:'🎩', label:'Guest Relations' },"
    meta_new = meta_anchor + "\n  butler: { icon:'🤵', label:'Butler / Mayordomo VIP' },"
    js = js.replace(meta_anchor, meta_new, 1)
    print('OK: meta agregada')

    # 2. Añadir al grupo Hotel (categorías)
    old_cat = "'guest_relations', 'wedding_planner'"
    new_cat = "'guest_relations', 'butler', 'wedding_planner'"
    js = js.replace(old_cat, new_cat, 1)
    print('OK: grupo hotel categorías')

    # 3. Añadir perfil BUTLER en PROFILES (después de guest)
    prof_anchor = "  guest: { name: '🎩 Guest Relations', cats: ['guest_relations', 'botones', 'recepcion', 'concierge'] },"
    prof_new = prof_anchor + "\n  butler: { name: '🤵 Butler / Mayordomo VIP', cats: ['butler', 'concierge', 'guest_relations', 'room_service', 'wedding_planner'] },"
    js = js.replace(prof_anchor, prof_new, 1)
    print('OK: perfil butler creado')

    # 4. Añadir al grupo Hotel (perfiles)
    old_prof = "'chef', 'guest', 'wedding'"
    new_prof = "'chef', 'guest', 'butler', 'wedding'"
    js = js.replace(old_prof, new_prof, 1)
    print('OK: grupo hotel perfiles')

    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: app.js actualizado')
