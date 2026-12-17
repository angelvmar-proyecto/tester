// Learn module
window.Learn = window.Learn || {};

window.Learn.LEARN_KEY = 'tvp_learn_progress';
window.Learn.TOPICS = {
  verbos: { icon: '🧠', label: 'Verbos difíciles' },
  sufijos: { icon: '📝', label: 'Sufijos y prefijos' },
  falsos_amigos: { icon: '⚠️', label: 'Falsos amigos' },
  preposiciones: { icon: '🔗', label: 'Preposiciones' },
  phrasal_verbs: { icon: '📚', label: 'Phrasal verbs' },
  tiempos: { icon: '⏰', label: 'Tiempos verbales' },
  estructura: { icon: '🏗️', label: 'Estructura' },
  pronunciacion: { icon: '🗣️', label: 'Pronunciación' },
  plurales: { icon: '🔢', label: 'Plurales' },
  pronunciacion_ed: { icon: '📢', label: 'Pronunciación -ED' },
  sonidos_parecidos: { icon: '👂', label: 'Sonidos parecidos' },
  modales: { icon: '🔧', label: 'Verbos modales' },
  cuantificadores: { icon: '📊', label: 'Cuantificadores' },
  adverbios_tiempo: { icon: '⏱️', label: 'Adverbios de tiempo' },
  gerundio_infinitivo: { icon: '🔀', label: 'Gerundio vs infinitivo' },
  tag_questions: { icon: '❓', label: 'Tag questions' },
  reported_speech: { icon: '💬', label: 'Reported speech' },
  voz_pasiva: { icon: '🔄', label: 'Voz pasiva' },
  verbos_comunicacion: { icon: '🗣️', label: 'Verbos de comunicación' },
  used_to: { icon: '📅', label: 'Used to / Be used to' },
  must_have_to: { icon: '⚖️', label: 'Must vs Have to' },
  preposiciones_verbos: { icon: '🔗', label: 'Preposiciones con verbos' },
  make_do: { icon: '⚙️', label: 'Make vs Do' }
};
window.Learn.currentTopic = 'all';
window.Learn.currentLesson = null;

window.Learn.getProgress = function() {
  try { return JSON.parse(localStorage.getItem(window.Learn.LEARN_KEY) || '{}'); } catch(e) { return {}; }
};

window.Learn.saveProgress = function(p) {
  try { localStorage.setItem(window.Learn.LEARN_KEY, JSON.stringify(p)); } catch(e) {}
};

window.Learn.escapeHtml = function(s) {
  return String(s).replace(/[&<>"']/g, function(c) {
    return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
  });
};

window.Learn.renderTopics = function() {
  var grid = document.getElementById('learnTopicsGrid');
  if (!grid) return;
  var lessons = window.db_learn || [];
  var counts = {};
  lessons.forEach(function(l) { counts[l.tema] = (counts[l.tema] || 0) + 1; });
  var html = '<span class="learn-topic-tag' + (window.Learn.currentTopic === 'all' ? ' active' : '') + '" data-topic="all">📚 Todos (' + lessons.length + ')</span>';
  Object.keys(window.Learn.TOPICS).forEach(function(t) {
    if (!counts[t]) return;
    var meta = window.Learn.TOPICS[t];
    var active = window.Learn.currentTopic === t ? ' active' : '';
    html += '<span class="learn-topic-tag' + active + '" data-topic="' + t + '">' + meta.icon + ' ' + meta.label + ' (' + counts[t] + ')</span>';
  });
  grid.innerHTML = html;
};

window.Learn.renderLessonCard = function(l, progress) {
  var done = !!progress[l.id];
  var check = done ? '✅' : '📖';
  var borderColor = done ? '#10b981' : '#d4af37';
  var opacity = done ? '0.7' : '1';
  return '<div class="learn-lesson-card" data-lesson-id="' + window.Learn.escapeHtml(l.id) + '" style="background:#fff; border:1px solid #e2e8f0; border-left:3px solid ' + borderColor + '; border-radius:10px; padding:12px; margin-bottom:8px; cursor:pointer; opacity:' + opacity + ';">'
    + '<div style="display:flex; justify-content:space-between; align-items:center;">'
    + '<div style="flex:1;">'
    + '<div style="font-size:14px; font-weight:700; color:#1f2937;">' + check + ' ' + window.Learn.escapeHtml(l.titulo) + '</div>'
    + '<div style="font-size:12px; color:#64748b; margin-top:2px;">' + window.Learn.escapeHtml(l.subtitulo) + '</div>'
    + '</div>'
    + '<div style="font-size:18px; color:#d4af37;">›</div>'
    + '</div>'
    + '</div>';
};

window.Learn.renderLessonList = function() {
  var listEl = document.getElementById('learnLessonList');
  if (!listEl) return;
  var lessons = window.db_learn || [];
  var progress = window.Learn.getProgress();
  var filtered = window.Learn.currentTopic === 'all' ? lessons : lessons.filter(function(l) { return l.tema === window.Learn.currentTopic; });
  if (filtered.length === 0) {
    listEl.innerHTML = '<p style="text-align:center; color:#9ca3af; padding:20px;">No hay lecciones en este tema</p>';
    return;
  }
  var html = '';
  if (window.Learn.currentTopic === 'all') {
    var byTopic = {};
    filtered.forEach(function(l) { (byTopic[l.tema] = byTopic[l.tema] || []).push(l); });
    Object.keys(window.Learn.TOPICS).forEach(function(t) {
      if (!byTopic[t]) return;
      var meta = window.Learn.TOPICS[t];
      html += '<div style="margin-bottom:12px;"><div style="font-size:11px; font-weight:700; color:#92400e; text-transform:uppercase; margin-bottom:6px; padding-left:4px;">' + meta.icon + ' ' + meta.label + '</div>';
      byTopic[t].forEach(function(l) { html += window.Learn.renderLessonCard(l, progress); });
      html += '</div>';
    });
  } else {
    html = filtered.map(function(l) { return window.Learn.renderLessonCard(l, progress); }).join('');
  }
  listEl.innerHTML = html;
};

window.Learn.updateProgressUI = function() {
  var lessons = window.db_learn || [];
  var progress = window.Learn.getProgress();
  var done = lessons.filter(function(l) { return progress[l.id]; }).length;
  var total = lessons.length;
  var pct = total > 0 ? Math.round((done / total) * 100) : 0;
  var textEl = document.getElementById('learnProgressText');
  var barEl = document.getElementById('learnProgressBar');
  if (textEl) textEl.textContent = done + ' de ' + total + ' lecciones completadas';
  if (barEl) barEl.style.width = pct + '%';
};

// ============ DETALLE DE LECCIÓN ============
window.Learn.renderLessonDetail = function(lessonId) {
  var lessons = window.db_learn || [];
  var lesson = lessons.find(function(l) { return l.id === lessonId; });
  if (!lesson) return;
  window.Learn.currentLesson = lesson;
  
  var listView = document.getElementById('learnListView');
  var detailView = document.getElementById('learnDetailView');
  var content = document.getElementById('learnDetailContent');
  if (listView) listView.style.display = 'none';
  if (detailView) detailView.style.display = 'block';
  
  var html = '';
  
  // Título
  html += '<div style="background:#fff; border:1px solid #e2e8f0; border-top:3px solid #d4af37; border-radius:10px; padding:16px; margin-bottom:12px;">';
  html += '<div style="font-size:11px; font-weight:700; color:#92400e; text-transform:uppercase; margin-bottom:4px;">' + window.Learn.TOPICS[lesson.tema].icon + ' ' + window.Learn.TOPICS[lesson.tema].label + '</div>';
  html += '<h2 style="font-size:20px; color:#1f2937; margin-bottom:6px;">' + window.Learn.escapeHtml(lesson.titulo) + '</h2>';
  html += '<div style="font-size:13px; color:#64748b; font-style:italic;">' + window.Learn.escapeHtml(lesson.subtitulo) + '</div>';
  html += '</div>';
  
  // Explicación
  html += '<div style="background:#fffbeb; border-left:3px solid #f59e0b; border-radius:8px; padding:12px; margin-bottom:12px;">';
  html += '<div style="font-size:11px; font-weight:700; color:#92400e; text-transform:uppercase; margin-bottom:4px;">📖 Explicación</div>';
  html += '<div style="font-size:14px; color:#1f2937; line-height:1.5;">' + window.Learn.escapeHtml(lesson.explicacion) + '</div>';
  html += '</div>';
  
  // Ejemplos
  html += '<div style="background:#fff; border:1px solid #e2e8f0; border-radius:8px; padding:12px; margin-bottom:12px;">';
  html += '<div style="font-size:11px; font-weight:700; color:#92400e; text-transform:uppercase; margin-bottom:8px;">📌 Ejemplos</div>';
  lesson.ejemplos.forEach(function(ej) {
    html += '<div style="padding:8px; background:#f9fafb; border-radius:6px; margin-bottom:6px; display:flex; justify-content:space-between; align-items:center; gap:8px;">';
    html += '<div style="flex:1;">';
    html += '<div style="font-size:14px; font-weight:600; color:#1f2937;">' + window.Learn.escapeHtml(ej.en) + '</div>';
    html += '<div style="font-size:12px; color:#64748b; margin-top:2px;">' + window.Learn.escapeHtml(ej.es) + '</div>';
    html += '</div>';
    html += '<button class="learn-speak-btn" data-speak="' + window.Learn.escapeHtml(ej.en) + '" data-lang="en" style="background:#d4af37; color:#fff; border:none; padding:8px 10px; border-radius:6px; font-size:14px; cursor:pointer; flex-shrink:0;">🔊</button>';
    html += '</div>';
  });
  html += '</div>';
  
  // Errores
  if (lesson.errores && lesson.errores.length) {
    html += '<div style="background:#fef2f2; border:1px solid #fecaca; border-radius:8px; padding:12px; margin-bottom:12px;">';
    html += '<div style="font-size:11px; font-weight:700; color:#991b1b; text-transform:uppercase; margin-bottom:8px;">⚠️ Errores comunes</div>';
    lesson.errores.forEach(function(err) {
      html += '<div style="margin-bottom:8px; font-size:13px;">';
      html += '<div style="color:#dc2626;"><strong>❌ Mal:</strong> ' + window.Learn.escapeHtml(err.mal) + '</div>';
      html += '<div style="color:#16a34a;"><strong>✅ Bien:</strong> ' + window.Learn.escapeHtml(err.bien) + '</div>';
      html += '<div style="color:#64748b; font-size:12px; margin-top:2px;">' + window.Learn.escapeHtml(err.razon) + '</div>';
      html += '</div>';
    });
    html += '</div>';
  }
  
  // Regla
  html += '<div style="background:#ecfdf5; border-left:3px solid #10b981; border-radius:8px; padding:12px; margin-bottom:12px;">';
  html += '<div style="font-size:11px; font-weight:700; color:#065f46; text-transform:uppercase; margin-bottom:4px;">💡 Regla práctica</div>';
  html += '<div style="font-size:13px; color:#1f2937; line-height:1.5;">' + window.Learn.escapeHtml(lesson.regla) + '</div>';
  html += '</div>';
  
  // Relacionados
  if (lesson.relacionados && lesson.relacionados.length) {
    html += '<div style="background:#fff; border:1px solid #e2e8f0; border-radius:8px; padding:12px; margin-bottom:12px;">';
    html += '<div style="font-size:11px; font-weight:700; color:#92400e; text-transform:uppercase; margin-bottom:8px;">🔗 Relacionados</div>';
    lesson.relacionados.forEach(function(rel) {
      html += '<div style="font-size:13px; margin-bottom:4px;"><strong style="color:#7c3aed;">' + window.Learn.escapeHtml(rel.palabra) + '</strong> <span style="color:#64748b;">— ' + window.Learn.escapeHtml(rel.nota) + '</span></div>';
    });
    html += '</div>';
  }
  
  // Quiz
  html += window.Learn.renderQuiz(lesson);
  
  // Botón marcar como aprendida
  var progress = window.Learn.getProgress();
  var done = !!progress[lesson.id];
  html += '<button id="learnMarkDoneBtn" data-lesson-id="' + window.Learn.escapeHtml(lesson.id) + '" style="width:100%; padding:14px; background:' + (done ? '#10b981' : '#d4af37') + '; color:#fff; border:none; border-radius:10px; font-weight:700; font-size:14px; cursor:pointer; margin-top:12px; margin-bottom:20px;">' + (done ? '✅ Ya aprendida' : '⭐ Marcar como aprendida') + '</button>';
  
  content.innerHTML = html;
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.Learn.renderQuiz = function(lesson) {
  if (!lesson.quiz || !lesson.quiz.length) return '';
  var html = '<div style="background:#fff; border:1px solid #e2e8f0; border-top:3px solid #7c3aed; border-radius:10px; padding:12px; margin-bottom:12px;">';
  html += '<div style="font-size:11px; font-weight:700; color:#7c3aed; text-transform:uppercase; margin-bottom:8px;">🎯 Mini-quiz</div>';
  lesson.quiz.forEach(function(q, qIdx) {
    html += '<div class="quiz-question" data-lesson="' + window.Learn.escapeHtml(lesson.id) + '" data-q="' + qIdx + '" style="margin-bottom:12px; padding-bottom:12px; border-bottom:1px dashed #e2e8f0;">';
    html += '<div style="font-size:14px; font-weight:600; color:#1f2937; margin-bottom:8px;">' + (qIdx + 1) + '. ' + window.Learn.escapeHtml(q.q) + '</div>';
    q.opciones.forEach(function(op, oIdx) {
      html += '<button class="quiz-option" data-lesson="' + window.Learn.escapeHtml(lesson.id) + '" data-q="' + qIdx + '" data-o="' + oIdx + '" style="display:block; width:100%; text-align:left; padding:10px; margin-bottom:6px; background:#f9fafb; border:1px solid #e2e8f0; border-radius:6px; font-size:13px; color:#1f2937; cursor:pointer;">' + window.Learn.escapeHtml(op) + '</button>';
    });
    html += '<div class="quiz-feedback" data-lesson="' + window.Learn.escapeHtml(lesson.id) + '" data-q="' + qIdx + '" style="display:none; padding:8px; border-radius:6px; font-size:12px; margin-top:6px;"></div>';
    html += '</div>';
  });
  html += '</div>';
  return html;
};

window.Learn.speak = function(text, lang) {
  if (typeof ttsSpeak === 'function') {
    try { ttsSpeak(text, lang || 'en'); } catch(e) {}
  } else if ('speechSynthesis' in window) {
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = (lang === 'es') ? 'es-ES' : 'en-US';
      window.speechSynthesis.speak(u);
    } catch(e) {}
  }
};

window.Learn.answerQuiz = function(lessonId, qIdx, optionIdx) {
  var lessons = window.db_learn || [];
  var lesson = lessons.find(function(l) { return l.id === lessonId; });
  if (!lesson) return;
  var q = lesson.quiz[qIdx];
  if (!q) return;
  var correct = q.correcta;
  var isRight = optionIdx === correct;
  
  var qContainer = document.querySelector('.quiz-question[data-lesson="' + lessonId + '"][data-q="' + qIdx + '"]');
  if (!qContainer) return;
  var opts = qContainer.querySelectorAll('.quiz-option');
  opts.forEach(function(opt, idx) {
    opt.disabled = true;
    if (idx === correct) opt.style.background = '#d1fae5';
    if (idx === optionIdx && !isRight) opt.style.background = '#fee2e2';
    opt.style.cursor = 'default';
  });
  
  var fb = qContainer.querySelector('.quiz-feedback');
  if (fb) {
    fb.style.display = 'block';
    fb.style.background = isRight ? '#d1fae5' : '#fee2e2';
    fb.style.color = isRight ? '#065f46' : '#991b1b';
    fb.innerHTML = (isRight ? '✅ ¡Correcto! ' : '❌ Incorrecto. ') + window.Learn.escapeHtml(q.exp);
  }
};

window.Learn.markDone = function(lessonId) {
  var progress = window.Learn.getProgress();
  progress[lessonId] = { done: true, ts: Date.now() };
  window.Learn.saveProgress(progress);
  window.Learn.updateProgressUI();
  var btn = document.getElementById('learnMarkDoneBtn');
  if (btn) {
    btn.style.background = '#10b981';
    btn.textContent = '✅ Ya aprendida';
  }
};

window.Learn.goBack = function() {
  document.getElementById('learnDetailView').style.display = 'none';
  document.getElementById('learnListView').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.Learn.setTopic = function(topic) {
  window.Learn.currentTopic = topic;
  window.Learn.renderTopics();
  window.Learn.renderLessonList();
  // Scroll hacia abajo hasta el inicio de la lista de lecciones
  setTimeout(function() {
    var listEl = document.getElementById('learnLessonList');
    if (listEl) listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
};

window.Learn.attachEvents = function() {
  var grid = document.getElementById('learnTopicsGrid');
  if (grid && !grid.dataset.listenersAttached) {
    grid.dataset.listenersAttached = '1';
    grid.addEventListener('click', function(e) {
      var tag = e.target.closest('.learn-topic-tag');
      if (tag) window.Learn.setTopic(tag.dataset.topic);
    });
  }
  
  var listEl = document.getElementById('learnLessonList');
  if (listEl && !listEl.dataset.listenersAttached) {
    listEl.dataset.listenersAttached = '1';
    listEl.addEventListener('click', function(e) {
      var card = e.target.closest('.learn-lesson-card');
      if (card) window.Learn.renderLessonDetail(card.dataset.lessonId);
    });
  }
  
  var content = document.getElementById('learnDetailContent');
  if (content && !content.dataset.listenersAttached) {
    content.dataset.listenersAttached = '1';
    content.addEventListener('click', function(e) {
      var speakBtn = e.target.closest('.learn-speak-btn');
      if (speakBtn) {
        window.Learn.speak(speakBtn.dataset.speak, speakBtn.dataset.lang);
        return;
      }
      if (e.target.id === 'learnMarkDoneBtn') {
        window.Learn.markDone(e.target.dataset.lessonId);
        return;
      }
      var opt = e.target.closest('.quiz-option');
      if (opt && !opt.disabled) {
        window.Learn.answerQuiz(opt.dataset.lesson, parseInt(opt.dataset.q, 10), parseInt(opt.dataset.o, 10));
        return;
      }
    });
  }
  
  var backBtn = document.getElementById('learnBackBtn');
  if (backBtn && !backBtn.dataset.listenersAttached) {
    backBtn.dataset.listenersAttached = '1';
    backBtn.addEventListener('click', window.Learn.goBack);
  }
};

window.Learn.init = function() {
  if (!window.db_learn || window.db_learn.length === 0) {
    console.warn('[Learn] db_learn no cargado');
    return;
  }
  window.Learn.renderTopics();
  window.Learn.renderLessonList();
  window.Learn.updateProgressUI();
  window.Learn.attachEvents();
};

document.addEventListener('DOMContentLoaded', function() {
  if (window.db_learn && window.db_learn.length) {
    window.Learn.init();
  } else {
    var attempts = 0;
    var t = setInterval(function() {
      if (window.db_learn && window.db_learn.length) {
        window.Learn.init();
        clearInterval(t);
      }
      if (++attempts > 50) clearInterval(t);
    }, 100);
  }
});
