import re
css = open('www/css/style.css', encoding='utf-8').read()

# 1. Subir z-index del .history-modal
def subir_zindex(m):
    texto = m.group(0)
    texto = re.sub(r'z-index:\s*\d+', 'z-index:99999', texto)
    return texto

css_nuevo = re.sub(r'\.history-modal\{[^}]*\}', subir_zindex, css, count=1)

# 2. Asegurar scroll en .history-content
def arreglar_content(m):
    texto = m.group(0)
    if 'overflow-y' not in texto:
        texto = texto[:-1] + ';overflow-y:auto;max-height:85vh;}'
    return texto

css_nuevo = re.sub(r'\.history-content\{[^}]*\}', arreglar_content, css_nuevo, count=1)

if css_nuevo != css:
    open('www/css/style.css', 'w', encoding='utf-8').write(css_nuevo)
    print('OK: CSS actualizado')
else:
    print('WARN: no hubo cambios (revisar manualmente)')
