import re

js = open('www/js/app.js', encoding='utf-8').read()
lines = js.split('\n')

def strip_strings_y_comentarios(linea):
    # Quitar strings con comillas simples, dobles y backticks
    linea = re.sub(r"'(?:[^'\\]|\\.)*'", "''", linea)
    linea = re.sub(r'"(?:[^"\\]|\\.)*"', '""', linea)
    linea = re.sub(r'`(?:[^`\\]|\\.)*`', '``', linea)
    # Quitar comentarios de línea
    if '//' in linea:
        idx = linea.find('//')
        # Solo si no está dentro de un string (ya quitamos strings)
        linea = linea[:idx]
    return linea

# Encontrar inicio de setupEvents
inicio = -1
for i, linea in enumerate(lines):
    if 'function setupEvents' in linea:
        inicio = i
        print(f'setupEvents empieza en línea {i+1}')
        break

if inicio == -1:
    print('ERROR: setupEvents no encontrado')
else:
    depth = 0
    cierres_a_nivel_cero = []
    
    for i in range(inicio, len(lines)):
        linea_limpia = strip_strings_y_comentarios(lines[i])
        for char in linea_limpia:
            if char == '{':
                depth += 1
            elif char == '}':
                depth -= 1
                if depth == 0:
                    cierres_a_nivel_cero.append(i + 1)
    
    print(f'Cierres a nivel cero (posibles finales de setupEvents):')
    for c in cierres_a_nivel_cero[:5]:
        print(f'  Línea {c}: {lines[c-1].strip()}')
    if len(cierres_a_nivel_cero) > 5:
        print(f'  ... y {len(cierres_a_nivel_cero)-5} más')
