js = open('www/js/app.js', encoding='utf-8').read()
old = "  fotografo: { name: '📸 Fotógrafo', cats: ['fotografo', 'tour', 'cierre'] },"
new = "  fotografo: { name: '📸 Fotógrafo', cats: ['fotografo', 'foto_paquetes', 'foto_sesiones', 'foto_entregas', 'tour', 'cierre'] },"
if old in js:
    js = js.replace(old, new, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: perfil Fotografo actualizado')
else:
    print('SKIP: patrón no encontrado')
