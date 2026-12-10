lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

# 1. Localizar el bloque huérfano del listener
inicio_bloque = -1
for i, l in enumerate(lines):
    if "const audioPanelCloseBtn = document.getElementById('audioPanelClose');" in l:
        inicio_bloque = i
        break

if inicio_bloque == -1:
    print('ERROR: bloque del listener no encontrado')
    exit()

# Verificar que el bloque termina con "}" después de un par de líneas
fin_bloque = -1
depth = 0
for i in range(inicio_bloque, len(lines)):
    for ch in lines[i]:
        if ch == '{': depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0 and i > inicio_bloque and 'if (audioPanelCloseBtn)' in lines[inicio_bloque]:
                fin_bloque = i
                break
    if fin_bloque != -1:
        break

if fin_bloque == -1:
    print('ERROR: fin del bloque no encontrado')
    exit()

print(f'Bloque encontrado: líneas {inicio_bloque+1} a {fin_bloque+1}')
print('Contenido:')
for i in range(inicio_bloque, fin_bloque+1):
    print(f'  {i+1}: {lines[i]}')

# 2. Extraer el bloque (para reinsertarlo)
bloque_extraido = lines[inicio_bloque:fin_bloque+1]

# 3. Eliminar el bloque de su posición actual
lines_sin_bloque = lines[:inicio_bloque] + lines[fin_bloque+1:]

# 4. Localizar el cierre de setupEvents (justo antes de "// === LÓGICA DE TRADUCCIÓN SIMULTÁNEA")
punto_insercion = -1
for i, l in enumerate(lines_sin_bloque):
    if '=== LÓGICA DE TRADUCCIÓN SIMULTÁNEA' in l:
        # Buscar hacia arriba el "}" de cierre de setupEvents
        for j in range(i-1, -1, -1):
            if lines_sin_bloque[j].strip() == '}':
                punto_insercion = j
                break
        break

if punto_insercion == -1:
    print('ERROR: no se encontró el cierre de setupEvents')
    exit()

print(f'\nInsertar bloque antes de la línea {punto_insercion+1}: {lines_sin_bloque[punto_insercion]}')

# 5. Insertar el bloque antes del cierre de setupEvents
bloque_con_indentacion = ['  ' + l if not l.startswith('  ') else l for l in bloque_extraido]
nuevas_lines = lines_sin_bloque[:punto_insercion] + [''] + bloque_con_indentacion + lines_sin_bloque[punto_insercion:]

# 6. Guardar
open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(nuevas_lines))
print('\nOK: listener movido dentro de setupEvents')
