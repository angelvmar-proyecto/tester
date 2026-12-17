# ============ FIX 1: CSS GRID 2 COLUMNAS ============
html = open('www/index.html', encoding='utf-8').read()

old_grid = '<div id="learnTopicsGrid" style="display:flex; flex-wrap:wrap; gap:6px;"></div>'
new_grid = '<div id="learnTopicsGrid" style="display:grid; grid-template-columns:1fr 1fr; gap:6px;"></div>'

if old_grid in html:
    html = html.replace(old_grid, new_grid, 1)
    open('www/index.html', 'w', encoding='utf-8').write(html)
    print('OK: CSS grid de 2 columnas aplicado')
else:
    print('WARN: div de topics no encontrado con estilo exacto')
    # Buscar por ID sin importar el estilo
    import re
    m = re.search(r'<div id="learnTopicsGrid"[^>]*>', html)
    if m:
        html = html.replace(m.group(0), '<div id="learnTopicsGrid" style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">', 1)
        open('www/index.html', 'w', encoding='utf-8').write(html)
        print('OK: CSS grid aplicado con regex')

# ============ FIX 2: SCROLL AL INICIO AL SELECCIONAR TEMA ============
js = open('www/js/learn.js', encoding='utf-8').read()

old_set_topic = """window.Learn.setTopic = function(topic) {
  window.Learn.currentTopic = topic;
  window.Learn.renderTopics();
  window.Learn.renderLessonList();
};"""

new_set_topic = """window.Learn.setTopic = function(topic) {
  window.Learn.currentTopic = topic;
  window.Learn.renderTopics();
  window.Learn.renderLessonList();
  // Scroll al inicio para que el usuario vea la nueva lista
  window.scrollTo({ top: 0, behavior: 'smooth' });
};"""

if old_set_topic in js:
    js = js.replace(old_set_topic, new_set_topic, 1)
    open('www/js/learn.js', 'w', encoding='utf-8').write(js)
    print('OK: scroll to top añadido en setTopic')
else:
    print('WARN: setTopic no encontrado con texto exacto')
    # Buscar por regex
    import re
    m = re.search(r'window\.Learn\.setTopic = function\(topic\)\s*\{[^}]*\};', js)
    if m:
        old_block = m.group(0)
        new_block = old_block.replace('window.Learn.renderLessonList();', "window.Learn.renderLessonList();\n  window.scrollTo({ top: 0, behavior: 'smooth' });")
        js = js.replace(old_block, new_block, 1)
        open('www/js/learn.js', 'w', encoding='utf-8').write(js)
        print('OK: scroll to top aplicado con regex')
    else:
        print('ERROR: setTopic no encontrado')
