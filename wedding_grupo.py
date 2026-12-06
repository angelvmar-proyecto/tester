js = open('www/js/app.js', encoding='utf-8').read()

# 1. Añadir al CATEGORY_GROUPS en el grupo 'hotel'
old_hotel = "'guest_relations', 'butler', 'wedding_planner'] }"
new_hotel = "'guest_relations', 'butler', 'wedding_planner', 'wedding_flores', 'wedding_musica', 'wedding_catering', 'wedding_decoracion', 'wedding_pastel'] }"
if old_hotel in js:
    js = js.replace(old_hotel, new_hotel, 1)
    print('OK: wedding_flores etc añadidas al grupo hotel')
else:
    print('SKIP: patrón de grupo hotel no encontrado')

# 2. Añadir el perfil wedding al PROFILE_GROUPS si no está
# (ya estaba en el grupo hotel, no se toca)

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: app.js actualizado')
