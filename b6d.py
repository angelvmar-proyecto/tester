js = open('www/js/app.js', encoding='utf-8').read()
old = "'night', 'ninera'] }"
new = "'night', 'ninera', 'bartender', 'mesero_rest', 'chef', 'guest'] }"
if 'mesero_rest' in js.split('PROFILE_GROUPS')[1] if len(js.split('PROFILE_GROUPS')) > 1 else False:
    print('SKIP')
else:
    js = js.replace(old, new, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: hotel profiles actualizado')
