js = open('www/js/app.js', encoding='utf-8').read()
if 'bartender:' in js:
    print('SKIP')
else:
    meta = "  bartender: { icon:'🍹', label:'Bartender' },\n  mesero_restaurante: { icon:'🍽️', label:'Mesero Restaurante' },\n  chef: { icon:'👨‍🍳', label:'Chef / Cocina' },\n  guest_relations: { icon:'🎩', label:'Guest Relations' },\n  custom:"
    js = js.replace("  custom:", meta, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: meta agregada')
