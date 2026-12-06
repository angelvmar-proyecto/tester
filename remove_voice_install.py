import re

# ============================================
# 1. ELIMINAR DEL HTML
# ============================================
html = open('www/index.html', encoding='utf-8').read()

# Quitar el banner de voces
html = re.sub(
    r'<div id="voiceBanner".*?</div>\s*</div>\s*</div>',
    '',
    html,
    flags=re.DOTALL
)

# Quitar el modal de voces completo
html = re.sub(
    r'<div class="history-modal hidden" id="voiceModal">.*?</div>\s*</div>\s*</div>',
    '',
    html,
    flags=re.DOTALL
)

open('www/index.html', 'w', encoding='utf-8').write(html)
print('OK: banner y modal de voces eliminados del HTML')

# ============================================
# 2. ELIMINAR DEL JS
# ============================================
js = open('www/js/app.js', encoding='utf-8').read()

# Quitar funciones de detección y actualización de banner
js = re.sub(
    r'  async function checkAvailableVoices\(\) \{.*?\n  \}\n',
    '',
    js,
    flags=re.DOTALL
)
js = re.sub(
    r'  async function updateVoiceBanner\(\) \{.*?\n  \}\n',
    '',
    js,
    flags=re.DOTALL
)

# Quitar listeners del banner y del modal
js = re.sub(
    r'  if \(bannerBtn\) \{\s*bannerBtn\.addEventListener\([^)]+\);\s*\}\n',
    '',
    js,
    flags=re.DOTALL
)
js = re.sub(
    r'  if \(voiceModalClose\) \{\s*voiceModalClose\.addEventListener\([^)]+\);\s*\}\n',
    '',
    js,
    flags=re.DOTALL
)

# Quitar variables asociadas
js = re.sub(r'\s*const bannerBtn = document\.getElementById\(\'openVoiceSettingsBtn\'\);\n', '', js)
js = re.sub(r'\s*const voiceModal = document\.getElementById\(\'voiceModal\'\);\n', '', js)
js = re.sub(r'\s*const voiceModalClose = document\.getElementById\(\'voiceModalClose\'\);\n', '', js)

# Quitar cualquier llamada residual a updateVoiceBanner
js = re.sub(r'\s*updateVoiceBanner\(\);', '', js)
js = re.sub(r'\s*setTimeout\(updateVoiceBanner, \d+\);', '', js)
js = re.sub(r'\s*if \(!isVisible\) await updateVoiceBanner\(\);', '', js)

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: lógica de voces eliminada del JS')

# ============================================
# 3. ELIMINAR DEL CSS (opcional, por limpieza)
# ============================================
css = open('www/css/style.css', encoding='utf-8').read()
# No es estrictamente necesario, pero quitamos el estilo del banner si existe
css = re.sub(r'#voiceBanner\s*\{[^}]*\}', '', css)
open('www/css/style.css', 'w', encoding='utf-8').write(css)
print('OK: estilos del banner eliminados del CSS (opcional)')
