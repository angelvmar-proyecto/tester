lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

# 1. Localizar el inicio del bloque
inicio_bloque = -1
for i, l in enumerate(lines):
    if "const audioPanelCloseBtn = document.getElementById('audioPanelClose');" in l:
        inicio_bloque = i
        break

if inicio_bloque == -1:
    print('ERROR: inicio no encontrado')
    exit()

# 2. Localizar el fin del bloque: buscar el primer '}' después de inicio que esté en columna 0
fin_bloque = -1
for i in range(inicio_bloque + 1, min(inicio_bloque + 10, len(lines))):
    if lines[i].strip() == '}' and (i == len(lines) - 1 or lines[i+1].strip() == ''):
        fin_bloque = i
        break

if fin_bloque == -1:
    # Alternativa: buscar el primer '}' que esté solo
    for i in range(inicio_bloque + 1, min(inicio_bloque + 10, len(lines))):
        if lines[i].strip() == '}':
            fin_bloque = i
            break

if fin_bloque == -1:
    print('ERROR: fin no encontrado')
    print('Últimas líneas alrededor del bloque:')
    for i in range(inicio_bloque, min(inicio_bloque + 10, len(lines))):
        print(f'  {i+1}: {repr(lines[i])}')
    exit()

print(f'Bloque: líneas {inicio_bloque+1} a {fin_bloque+1}')
for i in range(inicio_bloque, fin_bloque+1):
    print(f'  {i+1}: {lines[i]}')

# 3. Extraer y eliminar
bloque = lines[inicio_bloque:fin_bloque+1]
restantes = lines[:inicio_bloque] + lines[fin_bloque+1:]

# 4. Buscar el cierre de setupEvents: el "}" que está justo antes de "// === LÓGICA DE TRADUCCIÓN SIMULTÁNEA"
cierre_setup = -1
for i, l in enumerate(restantes):
    if '=== LÓGICA DE TRADUCCIÓN SIMULTÁNEA' in l:
        for j in range(i-1, -1, -1):
            if restantes[j].strip() == '}':
                cierre_setup = j
                break
        break

if cierre_setup == -1:
    print('ERROR: cierre de setupEvents no encontrado')
    exit()

print(f'\nInsertar antes de línea {cierre_setup+1}: {restantes[cierre_setup]}')

# 5. Insertar antes del cierre, con indentación
bloque_indentado = ['  ' + l if l and not l.startswith('  ') else l for l in bloque]
nuevas = restantes[:cierre_setup] + [''] + bloque_indentado + restantes[cierre_setup:]

open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(nuevas))
print('\nOK: listener movido dentro de setupEvents')
