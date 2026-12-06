lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

# Buscar desde dónde empieza setupEvents
inicio = -1
for i, linea in enumerate(lines):
    if 'function setupEvents' in linea:
        inicio = i
        print(f'setupEvents empieza en línea {i+1}')
        break

if inicio == -1:
    print('ERROR: no se encontró setupEvents')
else:
    # Contar llaves desde el inicio de setupEvents
    depth = 0
    for i in range(inicio, min(inicio + 700, len(lines))):
        linea = lines[i]
        # Quitar strings y comentarios para no contar llaves dentro de strings
        # (aproximación simple)
        for char in linea:
            if char == '{':
                depth += 1
            elif char == '}':
                depth -= 1
        
        # Solo mostrar cuando depth llega a 0 (fin de setupEvents)
        if depth == 0 and i > inicio:
            print(f'setupEvents cierra en línea {i+1}')
            print(f'Contexto:')
            for j in range(max(0, i-2), min(i+3, len(lines))):
                print(f'  {j+1}: {lines[j]}')
            break
