html = open('www/index.html', encoding='utf-8').read()

# Bloque que falta (después del cierre del panel de audio)
bloque_faltante = """
  <button id="backToCategoriesBtn" style="display:none; position:sticky; top:0; z-index:50; width:100%; padding:10px; margin-bottom:12px; background:#92400e; color:#fff; border:none; border-radius:10px; font-weight:700; font-size:13px; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,0.15);">← Volver a categorías</button>

  <div class="saved-list-section" id="savedListSection">
    <div id="savedList"></div>
  </div>

  <button class="add-btn" id="addPhraseBtn">➕ Añadir frase</button>

"""

# Encontrar la línea exacta del cierre de tabPhrases
lineas = html.split('\n')
for i, l in enumerate(lineas):
    if 'cierra tabPhrases' in l:
        # Insertar el bloque justo ANTES de esta línea
        lineas.insert(i, bloque_faltante)
        html = '\n'.join(lineas)
        open('www/index.html', 'w', encoding='utf-8').write(html)
        print(f'OK: bloque insertado antes de la línea {i+1} (cierre tabPhrases)')
        break
else:
    print('ERROR: no se encontró "cierra tabPhrases"')

# Verificar
html = open('www/index.html', encoding='utf-8').read()
print('\n=== VERIFICACIÓN ===')
print('savedList:', 'id="savedList"' in html)
print('savedListSection:', 'id="savedListSection"' in html)
print('addPhraseBtn:', 'id="addPhraseBtn"' in html)
print('backToCategoriesBtn:', 'id="backToCategoriesBtn"' in html)
