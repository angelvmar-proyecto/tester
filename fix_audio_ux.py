import re

# ============================================
# 1. QUITAR el botón "Abrir ajustes de voz" del HTML
# ============================================
html = open('www/index.html', encoding='utf-8').read()

# Quitar el botón HTML
html_limpio = re.sub(
    r'<button id="openAndroidSettings"[^>]*>.*?</button>\s*',
    '',
    html,
    flags=re.DOTALL
)

if html_limpio != html:
    html = html_limpio
    print('OK: botón "Abrir ajustes de voz" eliminado del HTML')
else:
    print('WARN: botón "Abrir ajustes" no encontrado en HTML')

# Añadir botón ✕ al panel del reproductor (arriba a la derecha)
anchor = '<div id="audioPlayerPanel"'
if 'audioPanelClose' not in html:
    # Insertar el botón dentro del panel, al principio
    boton_cerrar = '''<button id="audioPanelClose" style="position:absolute; top:6px; right:6px; width:32px; height:32px; background:#fcd34d; color:#92400e; border:none; border-radius:50%; font-size:18px; font-weight:bold; cursor:pointer; display:flex; align-items:center; justify-content:center; z-index:10;" title="Cerrar">✕</button>

  '''
    # Insertar dentro del panel, justo después de la etiqueta de apertura con sus atributos
    patron = r'(<div id="audioPlayerPanel"[^>]*>)(\s*)'
    html = re.sub(patron, r'\1\2' + boton_cerrar, html, count=1)
    print('OK: botón ✕ agregado al panel del reproductor')

open('www/index.html', 'w', encoding='utf-8').write(html)

# ============================================
# 2. QUITAR la lógica del botón "Abrir ajustes" del JS
# ============================================
js = open('www/js/app.js', encoding='utf-8').read()

# Quitar la función openTTSSettings y su uso
js_limpio = re.sub(
    r'  async function openTTSSettings\(\) \{.*?\n  \}\n',
    '',
    js,
    flags=re.DOTALL
)

# Quitar el listener del settingsBtn
js_limpio = re.sub(
    r'  if \(settingsBtn\) \{\s*settingsBtn\.addEventListener\([^)]+\);\s*\}\n',
    '',
    js_limpio,
    flags=re.DOTALL
)

# Quitar la referencia a openAndroidSettings en el HTML del modal
js_limpio = re.sub(
    r"\s*const settingsBtn = document\.getElementById\('openAndroidSettings'\);\n",
    '',
    js_limpio
)

if js_limpio != js:
    js = js_limpio
    print('OK: lógica de openTTSSettings eliminada del JS')
else:
    print('WARN: no se encontró lógica de openTTSSettings')

# ============================================
# 3. Añadir listener del botón ✕ (cerrar panel)
# ============================================
if 'audioPanelClose' not in js:
    anchor_listener = "  if (bannerBtn) {"
    listener_cerrar = """  const audioPanelCloseBtn = document.getElementById('audioPanelClose');
  if (audioPanelCloseBtn) {
    audioPanelCloseBtn.addEventListener('click', () => {
      if (audioEl.panel) audioEl.panel.style.display = 'none';
      if (audioEl.toggleBtn) audioEl.toggleBtn.textContent = '🔊 Escuchar';
    });
  }

  if (bannerBtn) {"""
    if anchor_listener in js:
        js = js.replace(anchor_listener, listener_cerrar, 1)
        print('OK: listener del botón ✕ agregado')

# ============================================
# 4. CAMBIAR diferenciación: velocidad en lugar de voces
# ============================================
# Buscar la función ttsSpeakWithStyle y reemplazar el bloque de pitch/rate
old_style_block = """      if (style === 'answer') {
        // Voz de respuesta: más grave y pausada
        u.pitch = 0.85;
        u.rate = 0.9;
        // Si hay más de una voz instalada, usar la segunda para la respuesta
        if (langVoices.length > 1) {
          u.voice = langVoices[1];
        } else if (langVoices.length === 1) {
          u.voice = langVoices[0];
        }
      } else {
        // Voz de pregunta/frase: normal
        u.pitch = 1.1;
        u.rate = 0.95;
        if (langVoices.length > 0) {
          u.voice = langVoices[0];
        }
      }"""

new_style_block = """      // Diferenciar por VELOCIDAD: pregunta normal, respuesta más lenta
      if (style === 'answer') {
        // Respuesta: más lenta y un poco más grave
        u.pitch = 0.9;
        u.rate = 0.75; // 25% más lenta para respuesta
        if (langVoices.length > 0) {
          u.voice = langVoices[0];
        }
      } else {
        // Pregunta: velocidad normal
        u.pitch = 1.0;
        u.rate = 0.95;
        if (langVoices.length > 0) {
          u.voice = langVoices[0];
        }
      }"""

if old_style_block in js:
    js = js.replace(old_style_block, new_style_block, 1)
    print('OK: diferenciación por velocidad aplicada')
else:
    print('WARN: bloque de estilo no encontrado, intentando variante...')
    # Variante si no coincide exactamente
    if "u.rate = 0.9;" in js and "u.rate = 0.95;" in js:
        js = js.replace("u.rate = 0.9;", "u.rate = 0.75;", 1)
        print('OK: rate de respuesta ajustado a 0.75 (variante)')

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: archivo app.js guardado')
