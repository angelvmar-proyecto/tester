js = open('www/js/app.js', encoding='utf-8').read()

if 'checkAvailableVoices' in js:
    print('SKIP: ya existe')
else:
    nuevo_codigo = """
  // === DETECCION DE VOCES Y ACCESO A AJUSTES ===
  function checkAvailableVoices() {
    if (!('speechSynthesis' in window)) return { total: 0, en: 0, es: 0 };
    const voices = window.speechSynthesis.getVoices();
    const en = voices.filter(v => v.lang.toLowerCase().startsWith('en')).length;
    const es = voices.filter(v => v.lang.toLowerCase().startsWith('es')).length;
    return { total: voices.length, en, es };
  }

  function updateVoiceBanner() {
    const banner = document.getElementById('voiceBanner');
    if (!banner) return;
    const v = checkAvailableVoices();
    if (v.total === 0) {
      banner.style.display = 'none';
      return;
    }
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

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      updateVoiceBanner();
    };
    setTimeout(updateVoiceBanner, 1000);
    setTimeout(updateVoiceBanner, 3000);
  }
"""
    # Intentar 2 anclas diferentes
    anchors = [
        "  // Renderizar Perfiles",
        "  function setupEvents() {",
        "document.addEventListener('DOMContentLoaded'"
    ]
    
    inserted = False
    for anchor in anchors:
        if anchor in js:
            js = js.replace(anchor, nuevo_codigo + '\n' + anchor, 1)
            inserted = True
            print('OK: insertado antes de:', anchor[:50])
            break
    
    if not inserted:
        print('ERROR: no se encontro ancla')
    else:
        open('www/js/app.js', 'w', encoding='utf-8').write(js)
        print('OK: archivo guardado')
