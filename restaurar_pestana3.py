html = open('www/index.html', encoding='utf-8').read()

# La Pestaña 3 completa
pestana3 = """
    </div> <!-- cierra tabPhrases -->

    <!-- PESTAÑA 3: TRADUCCIÓN SIMULTÁNEA -->
    <div id="tabLive" class="tab-content" style="padding-top:10px;">
      <h3 style="color:#1f2937; margin-bottom:8px; text-align:center;">Modo Conversación</h3>

      <div style="display:flex; gap:8px; margin-bottom:16px; align-items:center;">
        <select id="liveMyLang" class="lang-box" style="flex:1; padding:8px; font-size:13px;">
          <option value="es-MX">🇪🇸 Yo hablo: Español</option>
          <option value="en-US">🇺🇸 Yo hablo: Inglés</option>
        </select>
        <select id="liveTouristLang" class="lang-box" style="flex:1; padding:8px; font-size:13px;">
          <option value="en-US">🇺🇸 Turista: Inglés</option>
          <option value="fr-FR">🇫🇷 Turista: Francés</option>
          <option value="de-DE">🇩🇪 Turista: Alemán</option>
          <option value="pt-BR">🇧🇷 Turista: Portugués</option>
          <option value="ru-RU">🇷🇺 Turista: Ruso</option>
          <option value="it-IT">🇮🇹 Turista: Italiano</option>
          <option value="el-GR">🇬🇷 Turista: Griego</option>
        </select>
        <button id="btnTestVoice" style="background:#f1f5f9; border:1px solid #e2e8f0; border-radius:10px; padding:10px; font-size:16px; cursor:pointer;" title="Probar voz">🔊</button>
      </div>

      <div style="display:flex; gap:10px; margin-bottom:16px;">
        <button id="btnListenTourist" class="live-action-btn" style="flex:1; padding:20px 10px; border-radius:16px; background:#2563eb; color:#fff; font-size:15px; font-weight:bold; border:none; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 6px 16px rgba(37,99,235,0.3); transition:all 0.2s;">
          <span style="font-size:32px; margin-bottom:8px;">🎙️</span>
          <span id="btnTouristLabel">Turista habla</span>
        </button>
        <button id="btnListenMe" class="live-action-btn" style="flex:1; padding:20px 10px; border-radius:16px; background:#ea580c; color:#fff; font-size:15px; font-weight:bold; border:none; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 6px 16px rgba(234,88,12,0.3); transition:all 0.2s;">
          <span style="font-size:32px; margin-bottom:8px;">🎙️</span>
          <span id="btnMeLabel">Yo hablo</span>
        </button>
      </div>

      <div id="liveStatus" style="font-weight:600; color:#64748b; margin-bottom:16px; font-size:14px; text-align:center; min-height:20px;">Listo para escuchar</div>

      <div class="textarea-box" style="text-align:left; background:#f8fafc; padding:12px; margin-bottom:12px;">
        <small id="liveSrcLabel" style="color:#94a3b8; font-weight:700; font-size:10px; text-transform:uppercase; letter-spacing:0.5px;">Escuchado:</small>
        <div id="liveSourceText" style="font-size:16px; color:#334155; margin-top:4px; min-height:20px;">...</div>
      </div>

      <div class="textarea-box" style="text-align:left; background:#f0fdf4; border:1px solid #bbf7d0; padding:12px;">
        <small id="liveTgtLabel" style="color:#059669; font-weight:700; font-size:10px; text-transform:uppercase; letter-spacing:0.5px;">Traducción:</small>
        <div id="liveTargetText" style="font-size:18px; color:#065f46; font-weight:600; margin-top:4px; min-height:20px;">...</div>
      </div>
    </div>

  </div> <!-- cierra app-container -->

"""

# Insertar antes del history-modal
anchor = '<div class="history-modal hidden" id="historyModal">'
if 'id="tabLive"' not in html:
    if anchor in html:
        html = html.replace(anchor, pestana3 + anchor, 1)
        open('www/index.html', 'w', encoding='utf-8').write(html)
        print('OK: Pestaña 3 restaurada')
    else:
        print('ERROR: anchor history-modal no encontrado')
else:
    print('SKIP: Pestaña 3 ya existe')

# Verificar
html = open('www/index.html', encoding='utf-8').read()
print('\n=== VERIFICACIÓN ===')
print('liveMyLang:', 'id="liveMyLang"' in html)
print('liveTouristLang:', 'id="liveTouristLang"' in html)
print('btnListenTourist:', 'id="btnListenTourist"' in html)
print('tabLive:', 'id="tabLive"' in html)
