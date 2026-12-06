html = open('www/index.html', encoding='utf-8').read()

def eliminar_bloque(texto, marcador_inicio):
    inicio = texto.find(marcador_inicio)
    if inicio == -1:
        return texto, 0
    i = inicio
    depth = 0
    while i < len(texto):
        if texto[i:i+5] == '<div ' or texto[i:i+5] == '<div>':
            depth += 1
            i += 5
        elif texto[i:i+6] == '</div>':
            depth -= 1
            if depth == 0:
                cierre = i + 6
                return texto[:inicio] + texto[cierre:], cierre - inicio
            i += 6
        else:
            i += 1
    return texto, 0

# Eliminar modal de voces
html, size1 = eliminar_bloque(html, '<div class="history-modal hidden" id="voiceModal">')
if size1:
    print(f'OK: modal eliminado ({size1} caracteres)')
else:
    print('WARN: modal no encontrado')

# Eliminar banner de voces
html, size2 = eliminar_bloque(html, '<div id="voiceBanner"')
if size2:
    print(f'OK: banner eliminado ({size2} caracteres)')
else:
    print('WARN: banner no encontrado')

open('www/index.html', 'w', encoding='utf-8').write(html)
print('OK: archivo guardado')
