js = open('www/js/app.js', encoding='utf-8').read()

if 'runner_roperia' in js:
    print('SKIP: ya existen')
else:
    anchor = "  camarista: { name: '🧹 Camarista', cats: ['camarista', 'housekeeping', 'preguntas_generales'] },"
    nuevos = anchor + """
  runner_roperia: { name: '🛒 Runner / Ropería', cats: ['housekeeping_runner', 'housekeeping', 'camarista'] },
  areas_publicas_hk: { name: '🏊 Áreas Públicas', cats: ['areas_publicas', 'housekeeping', 'preguntas_generales'] },
  lavanderia_hk: { name: '👕 Lavandería', cats: ['lavanderia', 'housekeeping', 'camarista'] },"""
    
    if anchor in js:
        js = js.replace(anchor, nuevos, 1)
        print('OK: 3 roles nuevos añadidos')
    else:
        print('WARN: ancla no encontrada')
    
    # Añadir al grupo Hotel de perfiles
    old_profiles = "'camarista', 'seguridad'"
    new_profiles = "'camarista', 'runner_roperia', 'areas_publicas_hk', 'lavanderia_hk', 'seguridad'"
    if old_profiles in js:
        js = js.replace(old_profiles, new_profiles, 1)
        print('OK: añadidos al grupo Hotel de perfiles')
    
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: archivo guardado')
