js = open('www/js/app.js', encoding='utf-8').read()
if "bartender: { name:" in js:
    print('SKIP')
else:
    anchor = "  ninera: { name: '👶 Niñera', cats: ['ninera', 'animacion', 'housekeeping', 'bienvenida'] },"
    nuevos = anchor + "\n  bartender: { name: '🍹 Bartender', cats: ['bartender', 'bienvenida', 'producto', 'precios'] },\n  mesero_rest: { name: '🍽️ Mesero Restaurante', cats: ['mesero_restaurante', 'room_service', 'producto', 'precios'] },\n  chef: { name: '👨‍🍳 Chef / Cocina', cats: ['chef', 'mesero_restaurante', 'room_service', 'producto'] },\n  guest: { name: '🎩 Guest Relations', cats: ['guest_relations', 'botones', 'recepcion', 'concierge'] },"
    js = js.replace(anchor, nuevos, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: perfiles agregados')
