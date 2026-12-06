js = open('www/js/app.js', encoding='utf-8').read()
old = "'lavanderia', 'ninera'] }"
new = "'lavanderia', 'ninera', 'bartender', 'mesero_restaurante', 'chef', 'guest_relations'] }"
if 'bartender' in js.split('CATEGORY_GROUPS')[1].split('PROFILE_GROUPS')[0]:
    print('SKIP')
else:
    js = js.replace(old, new, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: hotel cats actualizado')
