html = open('www/index.html', encoding='utf-8').read()

# Reemplazos exactos
cambios = [
    ('<span>💼 Perfiles de Venta</span>', '<span>👤 Roles de Trabajo</span>', 'Roles de Trabajo'),
    ('<span>📂 Categorías</span>', '<span>📂 Temáticas</span>', 'Temáticas'),
    ('<div class="categories-title" style="margin:0;">Listado</div>', '<div class="categories-title" style="margin:0;">Frases</div>', 'Frases'),
]

for old, new, nombre in cambios:
    if old in html:
        html = html.replace(old, new, 1)
        print(f'OK: "{nombre}" aplicado')
    else:
        print(f'WARN: "{nombre}" no encontrado (puede tener otro formato)')

open('www/index.html', 'w', encoding='utf-8').write(html)
print('\nOK: archivo guardado')
