lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

cambios = 0
for i, linea in enumerate(lines):
    # Respuesta: pitch 0.9 → 0.7
    if 'u.pitch = 0.9;' in linea:
        lines[i] = linea.replace('u.pitch = 0.9;', 'u.pitch = 0.7;')
        print(f'Línea {i+1}: pitch respuesta → 0.7')
        cambios += 1
    # Pregunta: pitch 1.0 → 1.3
    elif 'u.pitch = 1.0;' in linea:
        lines[i] = linea.replace('u.pitch = 1.0;', 'u.pitch = 1.3;')
        print(f'Línea {i+1}: pitch pregunta → 1.3')
        cambios += 1
    # Pregunta: rate 0.95 → 1.05 (solo dentro de ttsSpeakWithStyle, línea cercana)
    elif 'u.rate = 0.95;' in linea and i > 700 and i < 760:
        lines[i] = linea.replace('u.rate = 0.95;', 'u.rate = 1.05;')
        print(f'Línea {i+1}: rate pregunta → 1.05')
        cambios += 1
    # Limpiar comentario del rate 0.75
    elif 'u.rate = 0.75; // 25% más lenta para respuesta' in linea:
        lines[i] = linea.replace(' // 25% más lenta para respuesta', '')
        print(f'Línea {i+1}: comentario limpiado')
        cambios += 1

if cambios > 0:
    open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(lines))
    print(f'\nOK: {cambios} cambios aplicados')
else:
    print('ERROR: no se encontraron las líneas exactas')
