lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

# Filtrar líneas que contengan alerts de ALERT
lines_limpias = []
eliminadas = 0
for i, linea in enumerate(lines):
    if 'alert("ALERT' in linea or "alert('ALERT" in linea:
        print(f'Línea {i+1}: eliminada → {linea.strip()[:60]}')
        eliminadas += 1
    else:
        lines_limpias.append(linea)

print(f'\nTotal eliminadas: {eliminadas}')
print(f'Líneas antes: {len(lines)}')
print(f'Líneas después: {len(lines_limpias)}')

open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(lines_limpias))
print('\nOK: archivo guardado')
