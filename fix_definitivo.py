lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

# Encontrar dónde empieza la zona rota (la línea con el comentario pegado)
inicio_roto = -1
fin_roto = -1

for i, linea in enumerate(lines):
    if 'DETECCION DE VOCES Y ACCESO A AJUSTES' in linea:
        inicio_roto = i
    if inicio_roto != -1 and "document.addEventListener('DOMContentLoaded'" in linea:
        fin_roto = i
        break

if inicio_roto == -1 or fin_roto == -1:
    print(f'ERROR: no se encontró el bloque. inicio: {inicio_roto}, fin: {fin_roto}')
else:
    print(f'Bloque roto detectado: líneas {inicio_roto+1} a {fin_roto}')
    
    # Bloque limpio que reemplazará todo:
    # 1. Listener del audioPanelCloseBtn (sí lo necesitamos)
    # 2. Cierre de setupEvents con "}"
    bloque_limpio = [
        '  const audioPanelCloseBtn = document.getElementById(\'audioPanelClose\');',
        '  if (audioPanelCloseBtn) {',
        "    audioPanelCloseBtn.addEventListener('click', () => {",
        "      if (audioEl.panel) audioEl.panel.style.display = 'none';",
        "      if (audioEl.toggleBtn) audioEl.toggleBtn.textContent = '🔊 Escuchar';",
        '    });',
        '  }',
        '}',
        ''
    ]
    
    # Reemplazar
    lines = lines[:inicio_roto] + bloque_limpio + lines[fin_roto:]
    
    open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(lines))
    print('OK: zona rota reemplazada con bloque limpio + cierre de setupEvents')
