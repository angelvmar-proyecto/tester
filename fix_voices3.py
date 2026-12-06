import re

js = open('www/js/app.js', encoding='utf-8').read()

# 1. Reemplazar checkAvailableVoices: usar plugin nativo + fallback web
old_check = re.search(r'  function checkAvailableVoices\(\) \{.*?\n  \}', js, re.DOTALL)
if old_check:
    new_check = """  async function checkAvailableVoices() {
    try {
      if (hasCap && Plugins.TextToSpeech && Plugins.TextToSpeech.getSupportedVoices) {
        const voices = await Plugins.TextToSpeech.getSupportedVoices();
        if (Array.isArray(voices) && voices.length > 0) {
          const en = voices.filter(v => ((v.lang || v.language || '')).toLowerCase().startsWith('en')).length;
          const es = voices.filter(v => ((v.lang || v.language || '')).toLowerCase().startsWith('es')).length;
          console.log('[Voces] Nativo:', voices.length, 'total,', en, 'EN,', es, 'ES');
          return { total: voices.length, en, es, source: 'native' };
        }
      }
    } catch (e) { console.warn('[Voces] Native fail:', e); }
    if ('speechSynthesis' in window) {
      const voices = window.speechSynthesis.getVoices();
      const en = voices.filter(v => v.lang.toLowerCase().startsWith('en')).length;
      const es = voices.filter(v => v.lang.toLowerCase().startsWith('es')).length;
      console.log('[Voces] Web:', voices.length, 'total,', en, 'EN,', es, 'ES');
      return { total: voices.length, en, es, source: 'web' };
    }
    return { total: 0, en: 0, es: 0, source: 'none' };
  }"""
    js = js[:old_check.start()] + new_check + js[old_check.end():]
    print('OK: checkAvailableVoices reemplazada (nativo + fallback)')
else:
    print('ERROR: checkAvailableVoices no encontrada')

# 2. Reemplazar updateVoiceBanner: mostrar banner cuando total===0
old_update = re.search(r'  function updateVoiceBanner\(\) \{.*?\n  \}', js, re.DOTALL)
if old_update:
    new_update = """  async function updateVoiceBanner() {
    const banner = document.getElementById('voiceBanner');
    if (!banner) return;
    const v = await checkAvailableVoices();
    // Si NO detectamos voces, asumir que hay pocas (comun en Android) y mostrar banner
    if (v.source === 'none' || v.total === 0) {
      banner.style.display = 'block';
      return;
    }
    if (v.en < 2 || v.es < 2) {
      banner.style.display = 'block';
    } else {
      banner.style.display = 'none';
    }
  }"""
    js = js[:old_update.start()] + new_update + js[old_update.end():]
    print('OK: updateVoiceBanner reemplazada (muestra banner si total===0)')
else:
    print('ERROR: updateVoiceBanner no encontrada')

# 3. Reemplazar setTimeout por llamada async en el toggle del panel
old_toggle = """    audioEl.toggleBtn.addEventListener('click', () => {
      const isVisible = audioEl.panel.style.display !== 'none';
      audioEl.panel.style.display = isVisible ? 'none' : 'block';
      audioEl.toggleBtn.textContent = isVisible ? '🔊 Escuchar' : '🔊 Ocultar';
    });"""
new_toggle = """    audioEl.toggleBtn.addEventListener('click', async () => {
      const isVisible = audioEl.panel.style.display !== 'none';
      audioEl.panel.style.display = isVisible ? 'none' : 'block';
      audioEl.toggleBtn.textContent = isVisible ? '🔊 Escuchar' : '🔊 Ocultar';
      if (!isVisible) await updateVoiceBanner();
    });"""
if old_toggle in js:
    js = js.replace(old_toggle, new_toggle, 1)
    print('OK: toggle del panel llama a updateVoiceBanner')
else:
    print('WARN: toggle no encontrado (puede tener formato distinto)')

# 4. Reemplazar setTimeout iniciales por llamada async
old_settimeout = """    setTimeout(updateVoiceBanner, 1000);
    setTimeout(updateVoiceBanner, 3000);"""
new_settimeout = """    updateVoiceBanner();
    setTimeout(updateVoiceBanner, 2000);"""
if old_settimeout in js:
    js = js.replace(old_settimeout, new_settimeout, 1)
    print('OK: setTimeout iniciales reemplazados')
else:
    print('WARN: setTimeout no encontrados')

open('www/js/app.js', 'w', encoding='utf-8').write(js)
print('OK: archivo guardado')
