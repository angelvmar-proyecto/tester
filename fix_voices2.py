js = open('www/js/app.js', encoding='utf-8').read()

if 'countAvailableVoices' in js:
    print('SKIP: ya existe')
else:
    nuevo_codigo = """
  // === DETECCION DE VOCES (nativo + fallback web) ===
  async function countAvailableVoices() {
    // 1. Intentar con el plugin nativo de Capacitor (el que usa la app)
    try {
      if (hasCap && Plugins.TextToSpeech && Plugins.TextToSpeech.getSupportedVoices) {
        const voices = await Plugins.TextToSpeech.getSupportedVoices();
        if (Array.isArray(voices) && voices.length > 0) {
          const en = voices.filter(v => ((v.lang || v.language || '').toLowerCase()).startsWith('en')).length;
          const es = voices.filter(v => ((v.lang || v.language || '').toLowerCase()).startsWith('es')).length;
          console.log('[Voces] Nativo:', voices.length, 'total,', en, 'EN,', es, 'ES');
          return { total: voices.length, en, es, source: 'native' };
        }
      }
    } catch (e) { console.warn('[Voces] Native fail:', e); }
    
    // 2. Fallback a Web Speech API
    if ('speechSynthesis' in window) {
      let voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) {
        // Forzar carga con una utterance vacía
        try {
          window.speechSynthesis.speak(new SpeechSynthesisUtterance(''));
        } catch (e) {}
        await new Promise(r => setTimeout(r, 200));
        voices = window.speechSynthesis.getVoices();
      }
      if (voices.length > 0) {
        const en = voices.filter(v => v.lang.toLowerCase().startsWith('en')).length;
        const es = voices.filter(v => v.lang.toLowerCase().startsWith('es')).length;
        console.log('[Voces] Web:', voices.length, 'total,', en, 'EN,', es, 'ES');
        return { total: voices.length, en, es, source: 'web' };
      }
    }
    
    console.log('[Voces] No detectadas');
    return { total: 0, en: 0, es: 0, source: 'none' };
  }

  async function updateVoiceBanner() {
    const banner = document.getElementById('voiceBanner');
    if (!banner) return;
    const v = await countAvailableVoices();
    
    // Si no detectamos voces, asumimos que solo hay 1 (el caso común en Android)
    if (v.source === 'none') {
      banner.style.display = 'block';
      return;
    }
    
    // Mostrar banner si tiene menos de 2 voces en inglés O menos de 2 en español
    if (v.en < 2 || v.es < 2) {
      banner.style.display = 'block';
    } else {
      banner.style.display = 'none';
    }
  }

  async function openTTSSettings() {
    try {
      const NS = (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.NativeSettings);
      if (NS && NS.openAndroid) {
        await NS.openAndroid({ option: 'com.android.settings.TTS_SETTINGS' });
        return true;
      }
    } catch (e) { console.warn('NativeSettings fallo', e); }
    return false;
  }

  const bannerBtn = document.getElementById('openVoiceSettingsBtn');
  const voiceModal = document.getElementById('voiceModal');
  const voiceModalClose = document.getElementById('voiceModalClose');
  const settingsBtn = document.getElementById('openAndroidSettings');

  if (bannerBtn) {
    bannerBtn.addEventListener('click', () => {
      if (voiceModal) voiceModal.classList.remove('hidden');
    });
  }
  if (voiceModalClose) {
    voiceModalClose.addEventListener('click', () => voiceModal.classList.add('hidden'));
  }
  if (settingsBtn) {
    settingsBtn.addEventListener('click', async () => {
      const opened = await openTTSSettings();
      if (!opened) {
        alert('No se pudo abrir automaticamente. Abre manualmente: Ajustes > Sistema > Idiomas > Texto a voz > Instalar datos de voz');
      }
    });
  }

  // Detectar cuando se instalan voces nuevas
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => updateVoiceBanner();
  }
"""
    
    # Insertar antes de "// Renderizar Perfiles" o "function setupEvents"
    anchors = [
        "  // Renderizar Perfiles",
        "  function setupEvents() {",
    ]
    inserted = False
    for anchor in anchors:
        if anchor in js:
            js = js.replace(anchor, nuevo_codigo + '\n' + anchor, 1)
            inserted = True
            print('OK insertado antes de:', anchor[:40])
            break
    
    if not inserted:
        print('ERROR: ancla no encontrada')
    else:
        # Ahora re-evaluar el banner cuando se abre el panel
        js = js.replace(
            """    audioEl.toggleBtn.addEventListener('click', () => {
      const isVisible = audioEl.panel.style.display !== 'none';
      audioEl.panel.style.display = isVisible ? 'none' : 'block';
      audioEl.toggleBtn.textContent = isVisible ? '🔊 Escuchar' : '🔊 Ocultar';
    });""",
            """    audioEl.toggleBtn.addEventListener('click', async () => {
      const isVisible = audioEl.panel.style.display !== 'none';
      audioEl.panel.style.display = isVisible ? 'none' : 'block';
      audioEl.toggleBtn.textContent = isVisible ? '🔊 Escuchar' : '🔊 Ocultar';
      if (!isVisible) {
        await updateVoiceBanner();
      }
    });""",
            1
        )
        print('OK: re-evaluacion al abrir el panel')
        
        open('www/js/app.js', 'w', encoding='utf-8').write(js)
        print('OK: archivo guardado')
