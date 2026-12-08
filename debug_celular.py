js = open('www/js/app.js', encoding='utf-8').read()

# 1. Alerta al inicio del archivo (confirma que el JS se carga)
if 'ALERT-1-JS-CARGADO' not in js:
    js = 'alert("ALERT-1-JS-CARGADO: el archivo app.js se cargó");\n' + js
    print('OK: alert 1 agregado al inicio del archivo')

# 2. Alerta al inicio del DOMContentLoaded
old_dom = "document.addEventListener('DOMContentLoaded', async () => {"
new_dom = """document.addEventListener('DOMContentLoaded', async () => {
  alert("ALERT-2-DOM-LISTO: DOMContentLoaded se ejecutó");"""
if 'ALERT-2-DOM-LISTO' not in js:
    if old_dom in js:
        js = js.replace(old_dom, new_dom, 1)
        print('OK: alert 2 agregado al inicio del DOMContentLoaded')

# 3. Alerta justo antes de setupEvents()
old_setup = "  setupEvents();\n});"
new_setup = '  alert("ALERT-3-ANTES-SETUP: llegó antes de setupEvents");\n  setupEvents();\n  alert("ALERT-4-DESPUES-SETUP: setupEvents terminó OK");\n});'
if 'ALERT-3-ANTES-SETUP' not in js:
    if old_setup in js:
        js = js.replace(old_setup, new_setup, 1)
        print('OK: alerts 3 y 4 agregados')

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: archivo guardado')
