js = open('www/js/app.js', encoding='utf-8').read()

old = "  ama_llaves: { name: '🧹 Ama de Llaves', cats: ['camarista', 'areas_publicas', 'recepcion', 'preguntas_generales'] },"
new = "  ama_llaves: { name: '🧑‍💼 Supervisor Housekeeping', cats: ['housekeeping_supervisor', 'housekeeping', 'camarista', 'areas_publicas'] },"

if old in js:
    js = js.replace(old, new, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: Ama de Llaves → Supervisor Housekeeping con nuevas categorías')
else:
    print('WARN: patrón no encontrado')
    print('Buscando "ama_llaves:" en el archivo:')
    for i, l in enumerate(js.split('\n'), 1):
        if 'ama_llaves:' in l:
            print(f'  Línea {i}: {l}')
