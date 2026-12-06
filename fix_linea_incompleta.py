lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

eliminadas = 0
nuevas_lines = []
for i, linea in enumerate(lines):
    stripped = linea.strip()
    # Eliminar la línea incompleta
    if stripped == 'if (!isVisible) await' or stripped == 'if (!isVisible) await ':
        print(f'Línea {i+1}: eliminada → "{stripped}"')
        eliminadas += 1
        continue
    nuevas_lines.append(linea)

if eliminadas > 0:
    open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(nuevas_lines))
    print(f'OK: {eliminadas} línea(s) eliminadas')
else:
    print('WARN: no se encontró la línea incompleta')
    # Mostrar posibles candidatos
    for i, linea in enumerate(lines):
        if 'await' in linea and ('isVisible' in linea or 'Voice' in linea):
            print(f'  Línea {i+1}: {linea.strip()}')
