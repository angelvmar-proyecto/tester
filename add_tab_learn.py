html = open('www/index.html', encoding='utf-8').read()

if 'id="tabLearn"' in html:
    print('SKIP: la pestaña Aprender ya existe')
    raise SystemExit(0)

# Contenido de la pestaña Aprender
tab_learn_html = '''
  <!-- PESTAÑA 4: APRENDER INGLÉS -->
  <div id="tabLearn" class="tab-content">
    <!-- Vista: Lista de temas y lecciones -->
    <div id="learnListView">
      <div style="text-align:center; margin-bottom:16px; padding:12px; background:#fef3c7; border:1px solid #f59e0b; border-radius:12px;">
        <div style="font-size:13px; font-weight:700; color:#92400e; margin-bottom:6px;">📚 APRENDER INGLÉS</div>
        <div id="learnProgressText" style="font-size:12px; color:#64748b;">0 de 77 lecciones completadas</div>
        <div style="width:100%; background:#e2e8f0; border-radius:8px; height:8px; overflow:hidden; margin-top:8px;">
          <div id="learnProgressBar" style="width:0%; height:100%; background:#d4af37; transition:width 0.3s;"></div>
        </div>
      </div>

      <div style="margin-bottom:12px;">
        <div style="font-size:11px; font-weight:700; color:#92400e; text-transform:uppercase; margin-bottom:8px;">Elige un tema:</div>
        <div id="learnTopicsGrid" style="display:flex; flex-wrap:wrap; gap:6px;"></div>
      </div>

      <div id="learnLessonList"></div>
    </div>

    <!-- Vista: Detalle de una lección -->
    <div id="learnDetailView" style="display:none;">
      <button id="learnBackBtn" style="width:100%; padding:10px; margin-bottom:12px; background:#92400e; color:#fff; border:none; border-radius:10px; font-weight:700; font-size:13px; cursor:pointer;">← Volver a las lecciones</button>
      <div id="learnDetailContent"></div>
    </div>
  </div>

'''

# Insertar antes del cierre de app-container
anchor = '</div> <!-- cierra app-container -->'
if anchor not in html:
    print('ERROR: no se encontró el cierre de app-container')
    raise SystemExit(1)

html = html.replace(anchor, tab_learn_html + anchor, 1)
open('www/index.html', 'w', encoding='utf-8').write(html)
print('OK: pestaña Aprender insertada en el HTML')
