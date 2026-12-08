html = open('www/index.html', encoding='utf-8').read()

# Bloque que falta
bloque_faltante = """  </div>

  <button id="backToCategoriesBtn" style="display:none; position:sticky; top:0; z-index:50; width:100%; padding:10px; margin-bottom:12px; background:#92400e; color:#fff; border:none; border-radius:10px; font-weight:700; font-size:13px; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,0.15);">← Volver a categorías</button>

  <div class="saved-list-section" id="savedListSection">
    <div id="savedList"></div>
  </div>

  <button class="add-btn" id="addPhraseBtn">➕ Añadir frase</button>

  </div> <!-- cierra tabPhrases -->"""

# Buscar el patrón actual: "  </div>\n\n\n\n\n      </div> <!-- cierra tabPhrases -->"
# Reemplazar con el bloque completo
anchor = "      </div> <!-- cierra tabPhrases -->"

if anchor not in html:
    print('ERROR: no se encontró el cierre de tabPhrases')
else:
    # Verificar si ya tiene savedList
    if 'id="savedList"' in html:
        print('SKIP: savedList ya existe')
    else:
        # Insertar el bloque antes del cierre
        html = html.replace(anchor, bloque_faltante, 1)
        open('www/index.html', 'w', encoding='utf-8').write(html)
        print('OK: bloque de lista de frases restaurado')

# Verificar
html = open('www/index.html', encoding='utf-8').read()
print('\n=== VERIFICACIÓN ===')
print('savedList:', 'id="savedList"' in html)
print('savedListSection:', 'id="savedListSection"' in html)
print('addPhraseBtn:', 'id="addPhraseBtn"' in html)
print('backToCategoriesBtn:', 'id="backToCategoriesBtn"' in html)
