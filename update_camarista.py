js = open('www/js/app.js', encoding='utf-8').read()

old = "  camarista: { name: '🧹 Camarista', cats: ['camarista', 'areas_publicas', 'lavanderia'] },"
new = "  camarista: { name: '🧹 Camarista', cats: ['camarista', 'housekeeping', 'preguntas_generales'] },"

if old in js:
    js = js.replace(old, new, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: Camarista actualizado con housekeeping + preguntas_generales')
else:
    print('WARN: patrón no encontrado')
