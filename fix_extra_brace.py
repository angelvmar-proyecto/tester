lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

# Verificar qué hay en las líneas 1135 y 1136
print(f'Línea 1135: {repr(lines[1134])}')
print(f'Línea 1136: {repr(lines[1135])}')

# Eliminar la línea 1136 (índice 1135)
if lines[1135].strip() == '}':
    del lines[1135]
    open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(lines))
    print('OK: línea 1136 eliminada (era un } extra)')
else:
    print(f'WARN: línea 1136 no es }} sino: {repr(lines[1135])}')
    print('Mostrando alrededor:')
    for i in range(1130, 1140):
        print(f'  {i+1}: {repr(lines[i])}')
