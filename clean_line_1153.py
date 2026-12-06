import re

js = open('www/js/app.js', encoding='utf-8').read()

# Eliminar el bloque completo del settingsBtn listener
patrones = [
    # Bloque completo con settingsBtn
    r'\s*if \(settingsBtn\) \{\s*settingsBtn\.addEventListener\([^;]+?\);\s*\}\s*\n',
    # Solo el bloque de click async
    r'\s*settingsBtn\.addEventListener\(\'click\', async \(\) => \{.*?\n\s*\}\);\s*\n',
    # Solo la línea que contiene openTTSSettings
    r'\s*const opened = await openTTSSettings\(\);\s*\n',
    # Y la línea del if que le sigue
    r'\s*if \(!opened\) \{.*?\n\s*\}\s*\n',
]

cambios = 0
for patron in patrones:
    nuevo = re.sub(patron, '\n', js, flags=re.DOTALL)
    if nuevo != js:
        js = nuevo
        cambios += 1
        print(f'OK: patrón eliminado')

# Verificar que ya no quedan referencias
if 'openTTSSettings' in js:
    print('WARN: aún quedan referencias. Mostrando contexto:')
    idx = js.find('openTTSSettings')
    print(js[max(0, idx-200):idx+200])
else:
    print('OK: no quedan referencias a openTTSSettings')

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: archivo guardado')
