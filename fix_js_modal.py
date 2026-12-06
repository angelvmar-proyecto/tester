js = open('www/js/app.js', encoding='utf-8').read()

patron_viejo = """bannerBtn.addEventListener('click', () => {
      if (voiceModal) voiceModal.classList.remove('hidden');
    });"""

patron_nuevo = """bannerBtn.addEventListener('click', () => {
      if (voiceModal) {
        voiceModal.classList.remove('hidden');
        if (audioEl.panel) audioEl.panel.style.display = 'none';
      }
    });"""

if patron_viejo in js:
    js = js.replace(patron_viejo, patron_nuevo, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: panel se oculta al abrir modal')
else:
    print('WARN: patron no encontrado - mostrando actual:')
    import re
    m = re.search(r"bannerBtn\.addEventListener\('click',\s*\(\)\s*=>\s*\{[^}]*voiceModal[^}]*\}\s*\);", js, re.DOTALL)
    if m:
        print(m.group(0))
    else:
        print('No se encontro nada similar')
