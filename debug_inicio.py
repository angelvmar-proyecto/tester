js = open('www/js/app.js', encoding='utf-8').read()

# Reemplazar el bloque final del DOMContentLoaded con versiones blindadas
old_block = """    // === EL RESTO DE TU LÓGICA DE LA APP ===
    el.audioStatus.textContent = hasCap ? '✅ Capacitor nativo' : '✅ Modo web';
    loadAllData();
    try { state.history = JSON.parse(localStorage.getItem('tvp_history') || '[]'); } catch(e){ state.history = []; }
    renderCategories();
    renderPhrases();
    updateLangUI();
    updateLiveUI();
    setupEvents();
  });"""

new_block = """    // === EL RESTO DE TU LÓGICA DE LA APP (con debug) ===
    try {
      el.audioStatus.textContent = hasCap ? '✅ Capacitor nativo' : '✅ Modo web';
    } catch(e) { alert('ERROR 1 (audioStatus): ' + e.message); }

    try {
      loadAllData();
    } catch(e) { alert('ERROR 2 (loadAllData): ' + e.message); }

    try {
      state.history = JSON.parse(localStorage.getItem('tvp_history') || '[]');
    } catch(e) { state.history = []; }

    try {
      renderCategories();
    } catch(e) { alert('ERROR 3 (renderCategories): ' + e.message); }

    try {
      renderPhrases();
    } catch(e) { alert('ERROR 4 (renderPhrases): ' + e.message); }

    try {
      updateLangUI();
    } catch(e) { alert('ERROR 5 (updateLangUI): ' + e.message); }

    try {
      updateLiveUI();
    } catch(e) { alert('ERROR 6 (updateLiveUI): ' + e.message); }

    try {
      setupEvents();
      alert('✅ setupEvents OK - los listeners deberían funcionar');
    } catch(e) { alert('ERROR 7 (setupEvents): ' + e.message); }
  });"""

if old_block in js:
    js = js.replace(old_block, new_block, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: bloque de DOMContentLoaded blindado con try/catch')
else:
    print('WARN: bloque exacto no encontrado. Mostrando líneas cercanas:')
    lines = js.split('\n')
    for i, l in enumerate(lines):
        if 'setupEvents();' in l:
            for j in range(max(0, i-10), min(i+5, len(lines))):
                print(f'  {j+1}: {lines[j]}')
            break
