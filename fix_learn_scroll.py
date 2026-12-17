js = open('www/js/learn.js', encoding='utf-8').read()

old_block = """window.Learn.setTopic = function(topic) {
  window.Learn.currentTopic = topic;
  window.Learn.renderTopics();
  window.Learn.renderLessonList();
  // Scroll al inicio para que el usuario vea la nueva lista
  window.scrollTo({ top: 0, behavior: 'smooth' });
};"""

new_block = """window.Learn.setTopic = function(topic) {
  window.Learn.currentTopic = topic;
  window.Learn.renderTopics();
  window.Learn.renderLessonList();
  // Scroll hacia abajo hasta el inicio de la lista de lecciones
  setTimeout(function() {
    var listEl = document.getElementById('learnLessonList');
    if (listEl) listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
};"""

if old_block in js:
    js = js.replace(old_block, new_block, 1)
    open('www/js/learn.js', 'w', encoding='utf-8').write(js)
    print('OK: scroll corregido hacia la lista de lecciones')
else:
    print('ERROR: bloque setTopic no encontrado')
