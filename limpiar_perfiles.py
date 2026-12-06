js = open('www/js/app.js', encoding='utf-8').read()

# 1. Renombrar y arreglar el perfil 'housekeeping' (Ama de Llaves supervisor)
old_hk = "  housekeeping: { name: '🧹 Ama de Llaves', cats: ['areas_publicas', 'recepcion', 'informacion'] },"
new_hk = "  ama_llaves: { name: '🧹 Ama de Llaves', cats: ['camarista', 'areas_publicas', 'recepcion', 'informacion'] },"
if old_hk in js:
    js = js.replace(old_hk, new_hk, 1)
    print('OK: housekeeping -> ama_llaves')
else:
    print('SKIP: housekeeping perfil ya estaba cambiado')

# 2. Renombrar 'ventas_spa' a 'spa_manager'
old_vs = "  ventas_spa: { name: '💆‍♀️ Ventas Spa', cats: ['spa', 'precios', 'cierre'] },"
new_vs = "  spa_manager: { name: '💆‍♀️ Ventas Spa', cats: ['spa', 'precios', 'cierre'] },"
if old_vs in js:
    js = js.replace(old_vs, new_vs, 1)
    print('OK: ventas_spa -> spa_manager')
else:
    print('SKIP: ventas_spa perfil ya estaba cambiado')

# 3. Actualizar PROFILE_GROUPS: cambiar 'housekeeping' y 'ventas_spa' por los nuevos nombres
js = js.replace("'housekeeping', 'botones'", "'ama_llaves', 'botones'")
js = js.replace("'housekeeping'", "'ama_llaves'")
js = js.replace("'ventas_spa'", "'spa_manager'")

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('\nOK: app.js actualizado')
