js = open('www/js/app.js', encoding='utf-8').read()
old = "  wedding: { name: '💒 Wedding Planner', cats: ['wedding_planner', 'banquetes', 'guest_relations', 'botones'] },"
new = "  wedding: { name: '💒 Wedding Planner', cats: ['wedding_planner', 'wedding_flores', 'wedding_musica', 'wedding_catering', 'wedding_decoracion', 'wedding_pastel', 'banquetes', 'guest_relations'] },"
if old in js:
    js = js.replace(old, new, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: perfil wedding actualizado')
else:
    print('SKIP: patrón no encontrado')
