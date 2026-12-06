// === GRUPOS DE CATEGORÍAS Y PERFILES ===
const CATEGORY_GROUPS = {
  hotel: { icon: '🏨', label: 'Hotel y Resort', cats: ['camarista', 'areas_publicas', 'recepcion', 'botones', 'concierge', 'room_service', 'banquetes', 'animacion', 'spa', 'mantenimiento', 'seguridad', 'auditoria_nocturna', 'lavanderia', 'ninera', 'bartender', 'mesero_restaurante', 'chef', 'guest_relations', 'butler', 'wedding_planner', 'fotografo', 'beach_attendant', 'wedding_flores', 'wedding_musica', 'wedding_catering', 'wedding_decoracion', 'wedding_pastel', 'spa_tratamientos', 'spa_rituales', 'spa_paquetes'] },
  transporte: { icon: '🚐', label: 'Transporte y Renta', cats: ['aeropuerto', 'operador_camioneta', 'asistencia_pmr', 'renta_reserva', 'renta_seguros', 'renta_infracciones', 'renta_percances', 'renta_quejas'] },
  tours: { icon: '🏝️', label: 'Tours y Aventura', cats: ['tour', 'tirolesa', 'buceo', 'cuatrimotos', 'yates', 'paquetes'] },
  ventas: { icon: '🛒', label: 'Ventas y Tienda', cats: ['bienvenida', 'cierre', 'objeciones', 'postventa', 'upselling', 'precios', 'producto', 'regalos', 'souvenirs', 'taxfree', 'licores', 'perfumes', 'cosmeticos', 'skincare', 'moda', 'calzado', 'tech', 'hogar', 'salud', 'joyeria', 'deli_comida', 'deli_bebidas', 'deli_snacks', 'tequila_tipos', 'tequila_maridaje', 'tequila_cata', 'foto_paquetes', 'foto_sesiones', 'foto_entregas'] },
  atencion: { icon: '💬', label: 'Atención al Cliente', cats: ['preguntas_clientes', 'preguntas_generales', 'preguntas_generales', 'postventa', 'bienvenida'] },
  experiencias: { icon: '🥂', label: 'Experiencias', cats: ['tequila'] }
};

const PROFILE_GROUPS = {
  hotel: { icon: '🏨', label: 'Hotel y Resort', profiles: ['botones', 'roomservice', 'banquetes', 'spa', 'mesero', 'camarista', 'seguridad', 'mantenimiento', 'night', 'ninera', 'bartender', 'mesero_rest', 'chef', 'guest', 'butler', 'wedding', 'fotografo', 'beach'] },
  transporte: { icon: '🚐', label: 'Transporte', profiles: ['driver', 'pmr', 'renta'] },
  tours: { icon: '🏝️', label: 'Tours', profiles: ['tours'] },
  ventas: { icon: '🛒', label: 'Ventas', profiles: ['deli', 'tequila', 'atencion'] }
};


const PROFILES = {
  deli: { name: '🛒 Deli / Tienda', cats: ['deli_comida', 'deli_bebidas', 'deli_snacks', 'bienvenida', 'precios', 'objeciones', 'cierre'] },
  ama_llaves: { name: '🧹 Ama de Llaves', cats: ['camarista', 'areas_publicas', 'recepcion', 'preguntas_generales'] },
  botones: { name: '🧳 Botones/Concierge', cats: ['botones', 'recepcion', 'tour', 'preguntas_generales', 'taxfree'] },
  roomservice: { name: '🛎️ Room Service', cats: ['room_service', 'producto', 'precios', 'cierre'] },
  banquetes: { name: '🍽️ Banquetes', cats: ['banquetes', 'recepcion', 'areas_publicas'] },
  tours: { name: '🏝️ Guía de Tours', cats: ['tour', 'bienvenida', 'preguntas_generales', 'tirolesa', 'buceo', 'cuatrimotos', 'yates'] },
  spa: { name: '💆 Vendedor de Spa', cats: ['spa', 'bienvenida', 'precios', 'objeciones', 'cierre'] },
  renta: { name: '🚗 Agente de Renta', cats: ['renta_seguros', 'renta_infracciones', 'renta_percances', 'renta_quejas', 'recepcion'] },
  mesero: { name: '🍽️ Mesero / Rest.', cats: ['room_service', 'producto', 'bienvenida', 'cierre'] },
  tequila: { name: '🥂 Vendedor Tequila', cats: ['tequila', 'tequila_tipos', 'tequila_maridaje', 'tequila_cata', 'precios', 'cierre', 'objeciones'] },
  atencion: { name: '🙋‍♂️ Atención al Cliente', cats: ['preguntas_clientes', 'objeciones', 'preguntas_generales', 'postventa', 'cierre'] },
  pmr: { name: '♿ Asistente PMR', cats: ['asistencia_pmr', 'aeropuerto', 'preguntas_generales', 'preguntas_clientes'] },
  camarista: { name: '🧹 Camarista', cats: ['camarista', 'areas_publicas', 'lavanderia'] },
  seguridad: { name: '🛡️ Seguridad', cats: ['seguridad', 'areas_publicas', 'mantenimiento', 'auditoria_nocturna'] },
  mantenimiento: { name: '🔧 Mantenimiento', cats: ['mantenimiento', 'seguridad', 'areas_publicas'] },
  night: { name: '🌙 Turno Nocturno', cats: ['auditoria_nocturna', 'recepcion', 'seguridad', 'preguntas_generales'] },
  ninera: { name: '👶 Niñera', cats: ['ninera', 'animacion', 'bienvenida'] },
  bartender: { name: '🍹 Bartender', cats: ['bartender', 'bienvenida', 'producto', 'precios'] },
  mesero_rest: { name: '🍽️ Mesero Restaurante', cats: ['mesero_restaurante', 'room_service', 'producto', 'precios'] },
  chef: { name: '👨‍🍳 Chef / Cocina', cats: ['chef', 'mesero_restaurante', 'room_service', 'producto'] },
  guest: { name: '🎩 Guest Relations', cats: ['guest_relations', 'botones', 'recepcion', 'concierge'] },
  butler: { name: '🤵 Butler / Mayordomo VIP', cats: ['butler', 'concierge', 'guest_relations', 'room_service', 'wedding_planner'] },
  wedding: { name: '💒 Wedding Planner', cats: ['wedding_planner', 'wedding_flores', 'wedding_musica', 'wedding_catering', 'wedding_decoracion', 'wedding_pastel', 'banquetes', 'guest_relations'] },
  spa_manager: { name: '💆‍♀️ Ventas Spa', cats: ['spa', 'spa_tratamientos', 'spa_rituales', 'spa_paquetes', 'precios', 'cierre'] },
  fotografo: { name: '📸 Fotógrafo', cats: ['fotografo', 'foto_paquetes', 'foto_sesiones', 'foto_entregas', 'tour', 'cierre'] },
  beach: { name: '🏖️ Beach Attendant', cats: ['beach_attendant', 'areas_publicas', 'seguridad'] },
  driver: { name: '🚐 Operador Camioneta', cats: ['operador_camioneta', 'aeropuerto', 'bienvenida', 'preguntas_generales'] }
};

const CATEGORY_META = {
  licores:       { icon:'🥃', label:'Licores' },
  skincare:      { icon:'💆', label:'Skincare' },
  tech:          { icon:'📱', label:'Tech' },
  salud:         { icon:'💊', label:'Salud' },
  cierre:        { icon:'💳', label:'Cierre' },
  aeropuerto:    { icon:'✈️', label:'Aeropuerto' },
  regalos:       { icon:'🎁', label:'Regalos' },
  bienvenida:    { icon:'👋', label:'Bienvenida' },
  tirolesa:      { icon:'🪂', label:'Tirolesa' },
  buceo:         { icon:'🤿', label:'Buceo' },
  cuatrimotos:   { icon:'🏍️', label:'Cuatrimotos' },
  yates:         { icon:'⛵', label:'Yates' },
  tequila:       { icon:'🥂', label:'Tequila' },
  paquetes:      { icon:'📦', label:'Paquetes' },

  concierge:     { icon:'🎩', label:'Concierge' },
  renta_reserva: { icon:'🚗', label:'Renta/Reserva' },
  areas_publicas:{ icon:'🏊', label:'Áreas Públicas' },
  banquetes:     { icon:'🍽️', label:'Banquetes' },
  room_service:  { icon:'🛎️', label:'Room Service' },
  botones:       { icon:'🧳', label:'Botones' },
  recepcion:     { icon:'🛎️', label:'Recepción' },
  animacion:     { icon:'🎉', label:'Animación' },
  spa:           { icon:'💆', label:'Spa' },
  preguntas_clientes: { icon:'🙋‍♂️', label:'Preguntas del Cliente' },
  camarista: { icon:'🧹', label:'Camarista' },
  auditoria_nocturna: { icon:'🌙', label:'Auditoría Nocturna' },
  seguridad: { icon:'🛡️', label:'Seguridad' },
  mantenimiento: { icon:'🔧', label:'Mantenimiento' },
  lavanderia: { icon:'👕', label:'Lavandería' },
  ninera: { icon:'👶', label:'Niñera' },
  asistencia_pmr: { icon:'♿', label:'Asistencia PMR' },
  operador_camioneta: { icon:'🚐', label:'Operador de Camioneta' },

  bartender: { icon:'🍹', label:'Bartender' },
  mesero_restaurante: { icon:'🍽️', label:'Mesero Restaurante' },
  chef: { icon:'👨‍🍳', label:'Chef / Cocina' },
  guest_relations: { icon:'🎩', label:'Guest Relations' },
  butler: { icon:'🤵', label:'Butler / Mayordomo VIP' },
  wedding_planner: { icon:'💒', label:'Wedding Planner' },
  wedding_flores: { icon:'💐', label:'Wedding - Flores' },
  wedding_musica: { icon:'🎵', label:'Wedding - Música' },
  wedding_catering: { icon:'🍽️', label:'Wedding - Catering' },
  wedding_decoracion: { icon:'🎀', label:'Wedding - Decoración' },
  wedding_pastel: { icon:'🎂', label:'Wedding - Pastel y Detalles' },
  fotografo: { icon:'📸', label:'Fotógrafo' },
  beach_attendant: { icon:'🏖️', label:'Beach Attendant' },
  preguntas_generales: { icon:'💬', label:'Preguntas Generales' },
  calzado: { icon:'👟', label:'Calzado' },
  cosmeticos: { icon:'💄', label:'Cosmeticos' },
  hogar: { icon:'🏠', label:'Hogar' },
  joyeria: { icon:'💍', label:'Joyeria' },
  moda: { icon:'👗', label:'Moda' },
  objeciones: { icon:'🤔', label:'Objeciones' },
  perfumes: { icon:'🌸', label:'Perfumes' },
  postventa: { icon:'⭐', label:'Postventa' },
  precios: { icon:'💰', label:'Precios' },
  producto: { icon:'📱', label:'Producto' },
  renta_infracciones: { icon:'⚠️', label:'Renta Infracciones' },
  renta_percances: { icon:'🚨', label:'Renta Percances' },
  renta_quejas: { icon:'💬', label:'Renta Quejas' },
  renta_seguros: { icon:'🛡️', label:'Renta Seguros' },
  souvenirs: { icon:'🏷️', label:'Souvenirs' },
  taxfree: { icon:'🧾', label:'Taxfree' },
  tour: { icon:'🏝️', label:'Tour' },
  upselling: { icon:'📈', label:'Upselling' },
  deli_comida: { icon:'🥪', label:'Deli - Comida' },
  deli_bebidas: { icon:'🥤', label:'Deli - Bebidas' },
  deli_snacks: { icon:'🍪', label:'Deli - Snacks' },
  tequila_tipos: { icon:'🌵', label:'Tequila - Tipos' },
  tequila_maridaje: { icon:'🍫', label:'Tequila - Maridaje' },
  tequila_cata: { icon:'🥃', label:'Tequila - Cata' },
  spa_tratamientos: { icon:'💆', label:'Spa - Tratamientos' },
  spa_rituales: { icon:'🌿', label:'Spa - Rituales' },
  spa_paquetes: { icon:'🎁', label:'Spa - Paquetes' },
  foto_paquetes: { icon:'📸', label:'Foto - Paquetes' },
  foto_sesiones: { icon:'🌅', label:'Foto - Sesiones' },
  foto_entregas: { icon:'🖼️', label:'Foto - Entregas' },
  custom:        { icon:'⭐', label:'Personalizadas' }
};
function catMeta(c){
  if(CATEGORY_META[c]) return CATEGORY_META[c];
  return { icon:'📁', label: String(c||'otras').replace(/_/g,' ').replace(/\b\w/g, l=>l.toUpperCase()) };
}

const state = { inputLang:'es', outputLang:'en', currentCategory:'todas', activeProfile:null, phrases:[], searchQuery:'', history:[], collapsed:{} };
const el = {
  audioStatus:document.getElementById('audioStatus'),
  inputText:document.getElementById('inputText'),
  outputText:document.getElementById('outputText'),
  speakBtn:document.getElementById('speakBtn'),
  autoLangBtn:document.getElementById('autoLangBtn'),
  translateBtn:document.getElementById('translateBtn'),
  listenBtn:document.getElementById('listenBtn'),
  copyBtn:document.getElementById('copyBtn'),
  shareBtn:document.getElementById('shareBtn'),
  historyBtn:document.getElementById('historyBtn'),
  playAllBtn:document.getElementById('playAllBtn'),
  searchInput:document.getElementById('searchInput'),
  categoriesGrid:document.getElementById('categoriesGrid'),
  profilesGrid:document.getElementById('profilesGrid'),
  savedList:document.getElementById('savedList'),
  addPhraseBtn:document.getElementById('addPhraseBtn'),
  swapLangs:document.getElementById('swapLangs'),
  historyModal:document.getElementById('historyModal'),
  historyList:document.getElementById('historyList'),
  historyClose:document.getElementById('historyClose'),
  historyClear:document.getElementById('historyClear'),
  selIn:document.getElementById('selIn'),
  selOut:document.getElementById('selOut')
};

const hasCap = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const Plugins = (window.Capacitor && window.Capacitor.Plugins) || {};
function safe(name){ try { return typeof eval(name) !== 'undefined' ? eval(name) : null; } catch(e){ return null; } }

function loadAllData(){
  const sources = [['db_master', safe('db_master')]];
  const collected = [];
  const seen = new Set();
  let activeSources = 0;

  sources.forEach(([name, arr]) => {
    if(!Array.isArray(arr) || arr.length === 0) return;
    activeSources++;
    arr.forEach(item => {
      if(!item || typeof item !== 'object') return;
      const text = (item.e || item.es || item.spanish || item.fraseEs || item.espanol || '').toString().trim();
      const translation = (item.n || item.en || item.english || item.traduccionEn || item.ingles || '').toString().trim();
      const category = (item.c || item.categoria || item.category || 'todas').toString().toLowerCase().trim();
      const reply_es = (item.re || '').toString().trim();
      const reply_en = (item.rn || '').toString().trim();
      
      if(text) {
        const dedupKey = text.toLowerCase() + '|' + translation.toLowerCase();
        if (!seen.has(dedupKey)) {
          seen.add(dedupKey);
          collected.push({ text, translation, category, reply_es, reply_en, src: name });
        }
      }
    });
  });
  state.phrases = collected.map((p, idx) => ({ id: idx + 1, ...p }));
  
  // Cargar frases guardadas por el usuario (localStorage)
  try {
    const saved = JSON.parse(localStorage.getItem('tvp_custom_phrases') || '[]');
    if (saved.length > 0) {
      state.phrases = [...saved, ...state.phrases];
    }
  } catch(e) { console.warn('Error cargando frases personalizadas', e); }

  el.audioStatus.textContent = '✅ ' + state.phrases.length + ' frases · 1 Fuente Maestra';
}

function allCategories(){
  const map = {};
  state.phrases.forEach(p => { map[p.category] = (map[p.category] || 0) + 1; });
  return map;
}

function renderCategories(){
  const counts = allCategories();
  const total = state.phrases.length;
  const groupedSet = new Set();
  Object.values(CATEGORY_GROUPS).forEach(g => g.cats.forEach(c => groupedSet.add(c)));
  
  let html = '';
  const todasActive = (state.currentCategory === 'todas' && !state.activeProfile) ? ' active' : '';
  html += '<div style="margin-bottom:10px;"><span class="category-tag' + todasActive + '" data-category="todas">'
    + '<span>📚</span><span>Todas</span><span class="cat-count">' + total + '</span></span></div>';
  
  Object.keys(CATEGORY_GROUPS).forEach(gk => {
    const g = CATEGORY_GROUPS[gk];
    const visible = g.cats.filter(c => counts[c] > 0);
    if (visible.length === 0) return;
    html += '<div class="sub-group"><div class="sub-group-title">' + g.icon + ' ' + g.label + '</div><div class="sub-group-content">';
    visible.sort((a,b) => counts[b] - counts[a]).forEach(cat => {
      const active = (cat === state.currentCategory && !state.activeProfile) ? ' active' : '';
      const meta = catMeta(cat);
      html += '<span class="category-tag' + active + '" data-category="' + cat + '">'
        + '<span>' + meta.icon + '</span><span>' + meta.label + '</span>'
        + '<span class="cat-count">' + counts[cat] + '</span></span>';
    });
    html += '</div></div>';
  });
  
  const ungrouped = Object.keys(counts).filter(c => !groupedSet.has(c));
  if (ungrouped.length > 0) {
    html += '<div class="sub-group"><div class="sub-group-title">📁 Otros</div><div class="sub-group-content">';
    ungrouped.sort((a,b) => counts[b] - counts[a]).forEach(cat => {
      const active = (cat === state.currentCategory && !state.activeProfile) ? ' active' : '';
      const meta = catMeta(cat);
      html += '<span class="category-tag' + active + '" data-category="' + cat + '">'
        + '<span>' + meta.icon + '</span><span>' + meta.label + '</span>'
        + '<span class="cat-count">' + counts[cat] + '</span></span>';
    });
    html += '</div></div>';
  }
  el.categoriesGrid.innerHTML = html;
}

function renderProfiles(){
  let html = '';
  Object.keys(PROFILE_GROUPS).forEach(gk => {
    const g = PROFILE_GROUPS[gk];
    const visible = g.profiles.filter(p => PROFILES[p]);
    if (visible.length === 0) return;
    html += '<div class="sub-group"><div class="sub-group-title">' + g.icon + ' ' + g.label + '</div><div class="sub-group-content">';
    visible.forEach(pk => {
      const p = PROFILES[pk];
      const active = (state.activeProfile === pk) ? ' active' : '';
      html += '<span class="category-tag' + active + '" data-profile="' + pk + '" style="background:#fff7ed;border:1px solid #ea580c;color:#ea580c;font-weight:600;">' + p.name + '</span>';
    });
    html += '</div></div>';
  });
  
  const groupedProfiles = new Set();
  Object.values(PROFILE_GROUPS).forEach(g => g.profiles.forEach(p => groupedProfiles.add(p)));
  const ungrouped = Object.keys(PROFILES).filter(p => !groupedProfiles.has(p));
  if (ungrouped.length > 0) {
    html += '<div class="sub-group"><div class="sub-group-title">📁 Otros</div><div class="sub-group-content">';
    ungrouped.forEach(pk => {
      const p = PROFILES[pk];
      const active = (state.activeProfile === pk) ? ' active' : '';
      html += '<span class="category-tag' + active + '" data-profile="' + pk + '" style="background:#fff7ed;border:1px solid #ea580c;color:#ea580c;font-weight:600;">' + p.name + '</span>';
    });
    html += '</div></div>';
  }
  el.profilesGrid.innerHTML = html;
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
}

function phraseItemHTML(p){
  let replyHtml = '';
  const isQuestion = p.translation.trim().endsWith('?');
  
  // Si tiene respuesta específica, la usamos. Si es pregunta pero no tiene, usamos una genérica.
  let rEn = p.reply_en;
  let rEs = p.reply_es;
  
  if (isQuestion && !rEn) {
    rEn = "Let me check that for you. / I can help you with that.";
    rEs = "Permítame revisar eso por usted. / Puedo ayudarle con eso.";
  }

  if (isQuestion) {
    replyHtml = '<div style="margin-top:10px; padding:10px; background:#fdfbf7; border:1px solid #d4af37; border-radius:8px;">'
      + '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">'
      + '<span style="font-size:10px; font-weight:700; color:#b8860b; text-transform:uppercase;">💡 Respuesta Sugerida:</span>'
      + '<button class="saved-btn" data-act="say-reply" data-reply="' + escapeHtml(rEn) + '" style="background:#d4af37; color:#fff; padding:2px 6px; font-size:10px; border-radius:4px;">🔊 Escuchar</button>'
      + '</div>'
      + '<div style="font-size:14px; color:#1e293b; font-weight:600;">' + escapeHtml(rEn) + '</div>'
      + '<div style="font-size:12px; color:#64748b; margin-top:2px;">' + escapeHtml(rEs) + '</div>'
      + '</div>';
  }

  return '<div class="saved-item" data-id="' + p.id + '">'
    + '<div class="saved-text">'
    + '<span class="en">' + escapeHtml(p.translation) + '</span>'
    + '<span class="es">' + escapeHtml(p.text) + '</span>'
    + replyHtml
    + '</div>'
    + '<div class="saved-actions">'
    + '<button class="saved-btn btn-en" data-act="say-en" title="Escuchar inglés">🇺🇸 EN</button>'
    + '<button class="saved-btn btn-es" data-act="say-es" title="Escuchar español">🇪🇸 ES</button>'
    + '<button class="saved-btn" data-act="use" title="Llevar arriba">⬆️</button>'
    + '<button class="saved-btn" data-act="del" title="Eliminar">🗑️</button>'
    + '</div></div>';
}

function getVisiblePhrases(){
  let visible = state.phrases;
  if (state.activeProfile && PROFILES[state.activeProfile]) {
    visible = visible.filter(p => PROFILES[state.activeProfile].cats.includes(p.category));
  } else if (state.currentCategory !== 'todas'){
    visible = visible.filter(p => p.category === state.currentCategory);
  }
  const q = state.searchQuery.trim().toLowerCase();
  if(q){
    visible = visible.filter(p => p.text.toLowerCase().includes(q) || p.translation.toLowerCase().includes(q));
  }
  return visible;
}

function renderPhrases(){
  let visible = getVisiblePhrases();
  const backBtn = document.getElementById("backToCategoriesBtn");
  if (backBtn) backBtn.style.display = (state.activeProfile || state.currentCategory !== "todas") ? "block" : "none";
  if(visible.length === 0){
    el.savedList.innerHTML = '<p class="empty-state">No hay frases en esta selección</p>';
    return;
  }
  let html = '';
  if (state.activeProfile && PROFILES[state.activeProfile]) {
    html += '<div class="group-header" style="cursor:default;"><span class="group-icon">💼</span><span class="group-name">' + PROFILES[state.activeProfile].name + '</span><span class="group-count">' + visible.length + '</span></div>';
  } else if(state.currentCategory !== 'todas'){
    const meta = catMeta(state.currentCategory);
    html += '<div class="group-header" style="cursor:default;"><span class="group-icon">' + meta.icon + '</span><span class="group-name">' + meta.label + '</span><span class="group-count">' + visible.length + '</span></div>';
  } else if(state.searchQuery){
    html += '<div class="group-header" style="cursor:default;"><span class="group-icon">🔍</span><span class="group-name">Resultados</span><span class="group-count">' + visible.length + '</span></div>';
  }
  
  if (!state.activeProfile && state.currentCategory === 'todas' && !state.searchQuery) {
    const groups = {};
    visible.forEach(p => { (groups[p.category] = groups[p.category] || []).push(p); });
    const order = Object.keys(groups).sort((a,b) => groups[b].length - groups[a].length);
    html += order.map(cat => {
      const meta = catMeta(cat);
      return '<div class="phrase-group"><div class="group-header"><span class="group-icon">' + meta.icon + '</span><span class="group-name">' + meta.label + '</span><span class="group-count">' + groups[cat].length + '</span></div>' + groups[cat].map(phraseItemHTML).join('') + '</div>';
    }).join('');
  } else {
    html += visible.map(phraseItemHTML).join('');
  }
  el.savedList.innerHTML = html;
}

async function ttsSpeak(text, lang){
  if(!text) return;
  try {
    if(hasCap && Plugins.TextToSpeech){
      await Plugins.TextToSpeech.speak({ text, lang: lang === 'en' ? 'en-US' : 'es-ES', rate: 0.95, category: 'playback' });
      return;
    }
  } catch(e){}
  if('speechSynthesis' in window){
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'en' ? 'en-US' : 'es-ES';
      u.onend = resolve;
      speechSynthesis.speak(u);
    });
  }
}

async function clipCopy(text){
  try { if(hasCap && Plugins.Clipboard){ await Plugins.Clipboard.write({ string: text }); return true; } } catch(e){}
  try { await navigator.clipboard.writeText(text); return true; } catch(e){ return false; }
}
async function haptic(){
  try { if(hasCap && Plugins.Haptics) await Plugins.Haptics.impact({ style: 'MEDIUM' }); } catch(e){}
}

function translateText(text){
  const q = text.toLowerCase().trim();
  if(!q) return null;
  const isEsToEn = state.inputLang === 'es';
  const from = p => isEsToEn ? p.text : p.translation;
  const to   = p => isEsToEn ? p.translation : p.text;
  let match = state.phrases.find(p => from(p).toLowerCase().trim() === q);
  if(match) return to(match);
  match = state.phrases.find(p => { const ft = from(p).toLowerCase(); return ft.includes(q) || q.includes(ft); });
  if(match) return to(match);
  const reverse = state.phrases.find(p => p.translation.toLowerCase().trim() === q || p.text.toLowerCase().trim() === q);
  if(reverse) return isEsToEn ? (reverse.translation.toLowerCase().trim() === q ? reverse.text : reverse.translation) : reverse.text;
  return null;
}

function updateLangUI(){
  if(el.selIn) el.selIn.value = state.inputLang;
  if(el.selOut) el.selOut.value = state.outputLang;
}

let continuousTimer = null;
let isPlayingAll = false;
let currentPlayIndex = 0;
let currentPlayList = [];

function stopContinuous() {
  isPlayingAll = false;
  if (continuousTimer) { clearTimeout(continuousTimer); continuousTimer = null; }
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (hasCap && Plugins.TextToSpeech) { try { Plugins.TextToSpeech.stop(); } catch(e){} }
  if (el.playAllBtn) {
    el.playAllBtn.innerHTML = '🔊 Escuchar Todo';
    el.playAllBtn.style.background = '#059669';
  }
}

function playNextPhrase() {
  if (!isPlayingAll || currentPlayIndex >= currentPlayList.length) {
    stopContinuous();
    return;
  }
  const p = currentPlayList[currentPlayIndex];
  const itemEl = document.querySelector('.saved-item[data-id="' + p.id + '"]');
  if (itemEl) itemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(p.translation);
    u.lang = 'en-US';
    u.rate = 0.95;
    u.onend = () => { if (!isPlayingAll) return; currentPlayIndex++; continuousTimer = setTimeout(playNextPhrase, 3000); };
    u.onerror = () => { if (!isPlayingAll) return; currentPlayIndex++; continuousTimer = setTimeout(playNextPhrase, 3000); };
    window.speechSynthesis.speak(u);
  } else {
    ttsSpeak(p.translation, 'en').then(() => {
      if (!isPlayingAll) return; currentPlayIndex++; continuousTimer = setTimeout(playNextPhrase, 3000);
    });
  }
}

function closeAccordions() {
    const cats = document.getElementById('categoriesGrid');
    const profs = document.getElementById('profilesGrid');
    const hCats = document.getElementById('accCategoriasHeader');
    const hProfs = document.getElementById('accPerfilesHeader');
    if (cats) cats.classList.remove('active');
    if (profs) profs.classList.remove('active');
    if (hCats) hCats.querySelector('span:last-child').textContent = '▼';
    if (hProfs) hProfs.querySelector('span:last-child').textContent = '▼';
  }

  function setupEvents(){
  // Lógica de Pestañas
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      
      e.target.classList.add('active');
      document.getElementById(e.target.dataset.tab).classList.add('active');
      haptic();
    });
  });

  // Lógica de Acordeones
  const toggleAccordion = (headerId, contentId) => {
    const header = document.getElementById(headerId);
    const content = document.getElementById(contentId);
    if(header && content) {
      header.addEventListener('click', () => {
        content.classList.toggle('active');
        header.querySelector('span:last-child').textContent = content.classList.contains('active') ? '▲' : '▼';
      });
    }
  };
  toggleAccordion('accPerfilesHeader', 'profilesGrid');
  toggleAccordion('accCategoriasHeader', 'categoriesGrid');


  if (el.profilesGrid) {
    renderProfiles();

    el.profilesGrid.addEventListener('click', e => {
      const tag = e.target.closest('.category-tag');
      if(!tag) return;
      if (state.activeProfile === tag.dataset.profile) {
        state.activeProfile = null;
      } else {
        state.activeProfile = tag.dataset.profile;
        state.currentCategory = 'todas';
        state.searchQuery = '';
        el.searchInput.value = '';
      }
      el.categoriesGrid.querySelectorAll('.category-tag').forEach(t => t.classList.remove('active'));
      el.profilesGrid.querySelectorAll('.category-tag').forEach(t => t.classList.toggle('active', t.dataset.profile === state.activeProfile));
      renderCategories();
      renderPhrases();
      closeAccordions(); // Cierra el menú de perfiles
      haptic();
    });
  }

  el.categoriesGrid.addEventListener('click', e => {
    const tag = e.target.closest('.category-tag');
    if(!tag) return;
    state.currentCategory = tag.dataset.category;
    state.activeProfile = null;
    if (el.profilesGrid) el.profilesGrid.querySelectorAll('.category-tag').forEach(t => t.classList.remove('active'));
    renderCategories();
    renderPhrases();
    closeAccordions(); // Cierra el menú de categorías
    haptic();
  });

  el.searchInput.addEventListener('input', e => {
    state.searchQuery = e.target.value;
    renderPhrases();
  });

  el.addPhraseBtn.addEventListener('click', () => {
    const t = prompt('Frase en español:');
    if(!t) return;
    const tr = prompt('Traducción al inglés:');
    if(!tr) return;
    const c = (prompt('Categoría (ej: buceo, custom...):') || 'custom').toLowerCase().trim();
    state.phrases.unshift({ id: Date.now(), text: t, translation: tr, category: c, src: 'user' });
    saveCustomPhrases(state.phrases);
    renderCategories();
    renderPhrases();
    haptic();
  });

  el.translateBtn.addEventListener('click', async () => {
    const t = el.inputText.value.trim();
    if(!t){ el.outputText.value = 'Escribe algo primero...'; return; }
    haptic();
    el.outputText.value = '🔄 Buscando en base de datos...';
    if ((state.inputLang === 'es' || state.inputLang === 'en') && (state.outputLang === 'es' || state.outputLang === 'en')) {
      const found = translateText(t);
      if(found){
        el.outputText.value = found;
        return;
      }
    }
    el.outputText.value = '🌐 Traduciendo con Google...';
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${state.inputLang}&tl=${state.outputLang}&dt=t&q=${encodeURIComponent(t)}`;
      const response = await fetch(url);
      const data = await response.json();
      let translatedText = '';
      if (data && data[0]) { data[0].forEach(item => { if (item[0]) translatedText += item[0]; }); }
      el.outputText.value = translatedText || '⚠️ No se pudo traducir.';
    } catch (e) {
      el.outputText.value = '❌ Error de red. Revisa tu conexión.';
    }
  });

  el.listenBtn.addEventListener('click', () => {
    const t = el.outputText.value;
    if(t && !t.startsWith('⚠️')) ttsSpeak(t, state.outputLang);
  });

  el.copyBtn.addEventListener('click', async () => {
    const t = el.outputText.value;
    if(!t || t.startsWith('⚠️')) return;
    const ok = await clipCopy(t);
    if(ok) haptic();
    alert(ok ? '✅ Copiado' : '❌ No se pudo copiar');
  });

  el.shareBtn.addEventListener('click', async () => {
    const t = el.outputText.value;
    if(!t || t.startsWith('⚠️')) return;
    if(navigator.share){ try { await navigator.share({ text: t }); } catch(e){} }
    else alert('Compartir no disponible');
  });

  el.swapLangs.addEventListener('click', () => {
    [el.inputText.value, el.outputText.value] = [el.outputText.value, el.inputText.value];
    [state.inputLang, state.outputLang] = [state.outputLang, state.inputLang];
    updateLangUI();
    haptic();
  });

  if (el.selIn) el.selIn.addEventListener('change', e => { state.inputLang = e.target.value; haptic(); });
  if (el.selOut) el.selOut.addEventListener('change', e => { state.outputLang = e.target.value; haptic(); });

  el.speakBtn.addEventListener('click', () => {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!Rec) return alert('⚠️ Este WebView no soporta reconocimiento de voz');
    const R = new Rec();
    R.lang = state.inputLang === 'es' ? 'es-MX' : 'en-US';
    R.interimResults = false;
    el.speakBtn.style.opacity = '0.5';
    el.inputText.placeholder = '🎤 Escuchando...';
    R.onresult = e => { el.inputText.value = e.results[0][0].transcript; };
    R.onerror = () => {};
    R.onend = () => { el.speakBtn.style.opacity = '1'; el.inputText.placeholder = 'Escribe o toca el micrófono...'; };
    try { R.start(); } catch(e){ alert('No se pudo iniciar micrófono'); }
  });

  el.savedList.addEventListener('click', e => {
    const btn = e.target.closest('.saved-btn');
    const item = e.target.closest('.saved-item');
    if(!item) return;
    const id = parseInt(item.dataset.id, 10);
    const p = state.phrases.find(x => x.id === id);
    if(!p) return;
    const act = btn ? btn.dataset.act : 'use';
    if(act === 'use'){
      el.inputText.value = p.text;
      el.outputText.value = p.translation;
      haptic();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if(act === 'say-es'){
      ttsSpeak(p.text, 'es'); haptic();
    } else if(act === 'say-en'){
      ttsSpeak(p.translation, 'en'); haptic();
    } else if(act === 'say-reply'){
      ttsSpeak(btn.dataset.reply, 'en'); haptic();
    } else if(act === 'del'){
      if(confirm('¿Eliminar "' + p.text + '"?')){
        state.phrases = state.phrases.filter(x => x.id !== id);
        saveCustomPhrases(state.phrases);
        renderCategories();
        renderPhrases();
      }
    }
  });

  if (el.playAllBtn) {
    el.playAllBtn.addEventListener('click', () => {
      try {
        if (isPlayingAll) { stopContinuous(); return; }
        const visible = getVisiblePhrases();
        if (visible.length === 0) return alert('No hay frases para reproducir.');
        currentPlayList = visible;
        currentPlayIndex = 0;
        isPlayingAll = true;
        el.playAllBtn.innerHTML = '⏹️ Detener';
        el.playAllBtn.style.background = '#ef4444';
        haptic();
        playNextPhrase();
      } catch (err) {
        alert('Error en Escuchar Todo: ' + err.message);
        stopContinuous();
      }
    });
  }

  const backBtn = document.getElementById('backToCategoriesBtn');
  if (backBtn) backBtn.addEventListener('click', () => {
    state.currentCategory = 'todas';
    state.activeProfile = null;
    state.searchQuery = '';
    if (el.searchInput) el.searchInput.value = '';
    renderCategories();
    if (el.profilesGrid) renderProfiles();
    renderPhrases();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    haptic();
  });

  el.historyBtn.addEventListener('click', () => { 
    el.historyList.innerHTML = state.history.length
      ? state.history.map(h => '<div class="history-item"><strong>' + escapeHtml(h.input) + '</strong><br>↳ ' + escapeHtml(h.output) + '<small>' + new Date(h.ts).toLocaleString() + '</small></div>').join('')
      : '<p class="empty-state">Sin historial</p>';
    el.historyModal.classList.remove('hidden'); 
  });
  el.historyClose.addEventListener('click', () => el.historyModal.classList.add('hidden'));
  el.historyClear.addEventListener('click', () => {
    if(confirm('¿Borrar todo el historial?')){ state.history = []; try{localStorage.setItem('tvp_history','[]')}catch(e){}; el.historyList.innerHTML = '<p class="empty-state">Sin historial</p>'; }
  });
  el.historyModal.addEventListener('click', e => { if(e.target === el.historyModal) el.historyModal.classList.add('hidden'); });


  // ============================================
  // === SISTEMA DE AUDIO POR CATEGORÍA/PERFIL ===
  // ============================================
  
  // ============================================
  // === SISTEMA DE VOCES DIFERENCIADAS ===
  // ============================================
  let cachedVoices = [];
  
  function refreshVoices() {
    if (window.speechSynthesis) {
      cachedVoices = window.speechSynthesis.getVoices();
    }
  }
  
  if (window.speechSynthesis) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  async function ttsSpeakWithStyle(text, lang, style) {
    if (!text) return;
    
    // Intentar con Capacitor nativo primero (sin diferenciación)
    try {
      if (hasCap && Plugins.TextToSpeech) {
        await Plugins.TextToSpeech.speak({ text, lang: lang === 'en' ? 'en-US' : 'es-ES', rate: 0.95, category: 'playback' });
        return;
      }
    } catch(e) {}
    
    // Fallback a Web Speech API con diferenciación de voces
    if (!('speechSynthesis' in window)) return;
    
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      const targetLang = lang === 'en' ? 'en-US' : 'es-ES';
      u.lang = targetLang;
      
      // Buscar voces del idioma correspondiente
      const langCode = targetLang.split('-')[0];
      const langVoices = cachedVoices.filter(v => v.lang.toLowerCase().startsWith(langCode));
      
      if (style === 'answer') {
        // Voz de respuesta: más grave y pausada
        u.pitch = 0.85;
        u.rate = 0.9;
        // Si hay más de una voz instalada, usar la segunda para la respuesta
        if (langVoices.length > 1) {
          u.voice = langVoices[1];
        } else if (langVoices.length === 1) {
          u.voice = langVoices[0];
        }
      } else {
        // Voz de pregunta/frase: normal
        u.pitch = 1.1;
        u.rate = 0.95;
        if (langVoices.length > 0) {
          u.voice = langVoices[0];
        }
      }
      
      u.onend = resolve;
      u.onerror = resolve;
      window.speechSynthesis.speak(u);
    });
  }

  const audioPlayer = {
    isPlaying: false,
    isPaused: false,
    currentIndex: 0,
    playlist: [],
    mode: 'en', // 'en' o 'both'
    timer: null
  };

  const audioEl = {
    toggleBtn: document.getElementById('audioToggleBtn'),
    panel: document.getElementById('audioPlayerPanel'),
    modeEn: document.getElementById('modeEn'),
    modeBoth: document.getElementById('modeBoth'),
    btnPlay: document.getElementById('btnPlayAudio'),
    btnPause: document.getElementById('btnPauseAudio'),
    btnStop: document.getElementById('btnStopAudio'),
    progress: document.getElementById('audioProgress')
  };

  function updateModeButtons() {
    if (!audioEl.modeEn || !audioEl.modeBoth) return;
    if (audioPlayer.mode === 'en') {
      audioEl.modeEn.style.background = '#059669';
      audioEl.modeEn.style.color = '#fff';
      audioEl.modeBoth.style.background = '#fff';
      audioEl.modeBoth.style.color = '#92400e';
    } else {
      audioEl.modeBoth.style.background = '#059669';
      audioEl.modeBoth.style.color = '#fff';
      audioEl.modeEn.style.background = '#fff';
      audioEl.modeEn.style.color = '#92400e';
    }
  }

  function updateProgress() {
    if (!audioEl.progress) return;
    if (!audioPlayer.isPlaying && !audioPlayer.isPaused) {
      audioEl.progress.textContent = '';
      return;
    }
    const current = audioPlayer.currentIndex + 1;
    const total = audioPlayer.playlist.length;
    const status = audioPlayer.isPaused ? '⏸️ Pausado' : '▶️ Reproduciendo';
    audioEl.progress.textContent = status + ' — ' + current + ' / ' + total;
  }

  async function speakPhrase(p) {
    if (audioPlayer.mode === 'both') {
      // Pregunta en inglés
      await ttsSpeakWithStyle(p.translation, 'en', 'question');
      await new Promise(r => setTimeout(r, 500));
      
      // Pregunta en español
      await ttsSpeakWithStyle(p.text, 'es', 'question');
      await new Promise(r => setTimeout(r, 600));
      
      // Respuesta en inglés (si existe)
      if (p.reply_en) {
        await ttsSpeakWithStyle(p.reply_en, 'en', 'answer');
        await new Promise(r => setTimeout(r, 500));
      }
      
      // Respuesta en español (si existe)
      if (p.reply_es) {
        await ttsSpeakWithStyle(p.reply_es, 'es', 'answer');
      }
    } else {
      // Modo solo inglés: pregunta + respuesta
      await ttsSpeakWithStyle(p.translation, 'en', 'question');
      await new Promise(r => setTimeout(r, 500));
      
      if (p.reply_en) {
        await ttsSpeakWithStyle(p.reply_en, 'en', 'answer');
      }
    }
  }

  function playCurrentPhrase() {
    if (!audioPlayer.isPlaying || audioPlayer.isPaused) return;
    if (audioPlayer.currentIndex >= audioPlayer.playlist.length) {
      stopAudioPlayback();
      return;
    }

    const p = audioPlayer.playlist[audioPlayer.currentIndex];
    const itemEl = document.querySelector('.saved-item[data-id="' + p.id + '"]');
    if (itemEl) itemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

    updateProgress();

    speakPhrase(p).then(() => {
      if (!audioPlayer.isPlaying || audioPlayer.isPaused) return;
      audioPlayer.currentIndex++;
      audioPlayer.timer = setTimeout(playCurrentPhrase, 3000);
    });
  }

  function startAudioPlayback() {
    const playlist = getVisiblePhrases();
    if (playlist.length === 0) {
      alert('Por favor, selecciona una categoría o perfil primero.');
      return;
    }
    if (state.currentCategory === 'todas' && !state.activeProfile) {
      alert('Selecciona una categoría o perfil específico para practicar.');
      return;
    }

    audioPlayer.playlist = playlist;
    audioPlayer.currentIndex = 0;
    audioPlayer.isPlaying = true;
    audioPlayer.isPaused = false;

    audioEl.btnPlay.style.display = 'none';
    audioEl.btnPause.style.display = 'block';
    audioEl.btnStop.style.display = 'block';

    playCurrentPhrase();
  }

  function pauseAudioPlayback() {
    audioPlayer.isPaused = true;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (audioPlayer.timer) {
      clearTimeout(audioPlayer.timer);
      audioPlayer.timer = null;
    }
    audioEl.btnPause.style.display = 'none';
    audioEl.btnPlay.style.display = 'block';
    audioEl.btnPlay.textContent = '▶️ Reanudar';
    updateProgress();
  }

  function stopAudioPlayback() {
    audioPlayer.isPlaying = false;
    audioPlayer.isPaused = false;
    audioPlayer.currentIndex = 0;
    if (audioPlayer.timer) {
      clearTimeout(audioPlayer.timer);
      audioPlayer.timer = null;
    }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (audioEl.btnPlay) {
      audioEl.btnPlay.style.display = 'block';
      audioEl.btnPlay.textContent = '▶️ Iniciar';
    }
    if (audioEl.btnPause) audioEl.btnPause.style.display = 'none';
    if (audioEl.btnStop) audioEl.btnStop.style.display = 'none';
    if (audioEl.progress) audioEl.progress.textContent = '';
  }

  if (audioEl.toggleBtn) {
    audioEl.toggleBtn.addEventListener('click', async () => {
      const isVisible = audioEl.panel.style.display !== 'none';
      audioEl.panel.style.display = isVisible ? 'none' : 'block';
      audioEl.toggleBtn.textContent = isVisible ? '🔊 Escuchar' : '🔊 Ocultar';
      if (!isVisible) await updateVoiceBanner();
    });
  }

  if (audioEl.modeEn) {
    audioEl.modeEn.addEventListener('click', () => {
      audioPlayer.mode = 'en';
      updateModeButtons();
      if (audioPlayer.isPlaying && !audioPlayer.isPaused) {
        // Reiniciar para aplicar el nuevo modo
        pauseAudioPlayback();
        audioEl.btnPlay.textContent = '▶️ Reanudar';
      }
    });
  }

  if (audioEl.modeBoth) {
    audioEl.modeBoth.addEventListener('click', () => {
      audioPlayer.mode = 'both';
      updateModeButtons();
      if (audioPlayer.isPlaying && !audioPlayer.isPaused) {
        pauseAudioPlayback();
        audioEl.btnPlay.textContent = '▶️ Reanudar';
      }
    });
  }

  if (audioEl.btnPlay) {
    audioEl.btnPlay.addEventListener('click', () => {
      if (audioPlayer.isPaused) {
        audioPlayer.isPaused = false;
        audioEl.btnPause.style.display = 'block';
        audioEl.btnPlay.style.display = 'none';
        playCurrentPhrase();
      } else {
        startAudioPlayback();
      }
    });
  }

  if (audioEl.btnPause) {
    audioEl.btnPause.addEventListener('click', pauseAudioPlayback);
  }

  if (audioEl.btnStop) {
    audioEl.btnStop.addEventListener('click', stopAudioPlayback);
  }

  // Inicializar
  updateModeButtons();


}

  // === LÓGICA DE TRADUCCIÓN SIMULTÁNEA (TURNOS ESTRICTOS) ===
  let liveRecognition = null;
  let isLiveBusy = false;

  const getLangName = (code) => {
    if(code.startsWith('es')) return 'Español';
    if(code.startsWith('en')) return 'Inglés';
    if(code.startsWith('fr')) return 'Francés';
    if(code.startsWith('de')) return 'Alemán';
    if(code.startsWith('pt')) return 'Portugués';
    if(code.startsWith('it')) return 'Italiano';
    if(code.startsWith('ru')) return 'Ruso';
    if(code.startsWith('el')) return 'Griego';
    return code;
  };

  function updateLiveUI() {
    const myLang = document.getElementById('liveMyLang').value;
    const tourLang = document.getElementById('liveTouristLang').value;
    
    document.getElementById('btnTouristLabel').textContent = 'Habla ' + getLangName(tourLang);
    document.getElementById('btnMeLabel').textContent = 'Hablo ' + getLangName(myLang);
    document.getElementById('liveSrcLabel').textContent = 'Escuchando en ' + getLangName(tourLang);
  }

  document.getElementById('liveMyLang').addEventListener('change', updateLiveUI);
  document.getElementById('liveTouristLang').addEventListener('change', updateLiveUI);

  function setButtonsState(enabled) {
    isLiveBusy = !enabled;
    const btnT = document.getElementById('btnListenTourist');
    const btnM = document.getElementById('btnListenMe');
    btnT.style.opacity = enabled ? '1' : '0.4';
    btnM.style.opacity = enabled ? '1' : '0.4';
    btnT.style.pointerEvents = enabled ? 'auto' : 'none';
    btnM.style.pointerEvents = enabled ? 'auto' : 'none';
  }

  async function translateLiveText(text, srcLang, tgtLang) {
    if ((srcLang.startsWith('es') && tgtLang.startsWith('en')) || (srcLang.startsWith('en') && tgtLang.startsWith('es'))) {
      const isEsToEn = srcLang.startsWith('es');
      const exactMatch = state.phrases.find(p => {
        const textToCompare = isEsToEn ? p.text : p.translation;
        return textToCompare.toLowerCase().trim() === text.toLowerCase().trim();
      });
      if (exactMatch) return isEsToEn ? exactMatch.translation : exactMatch.text;
    }
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${srcLang.split('-')[0]}&tl=${tgtLang.split('-')[0]}&dt=t&q=${encodeURIComponent(text)}`;
      const response = await fetch(url);
      const data = await response.json();
      if (data && data[0] && data[0][0] && data[0][0][0]) return data[0][0][0];
    } catch(e) { console.warn('Error API:', e); }
    return "(Error de traducción)";
  }


  async function liveSpeak(text, langCode) {
    if (!text) return;
    try {
      if (hasCap && Plugins.TextToSpeech) {
        await Plugins.TextToSpeech.speak({ text, lang: langCode, rate: 0.9, category: 'playback' });
        return;
      }
    } catch(e) { console.warn('Native TTS failed', e); }
    
    if ('speechSynthesis' in window) {
      return new Promise((resolve) => {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = langCode;
        u.rate = 0.9;
        u.onend = resolve;
        u.onerror = resolve;
        window.speechSynthesis.speak(u);
      });
    }
  }

  function startListening(mode) {

    if (isLiveBusy) return; // Evitar toques dobles mientras trabaja

    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!Rec) return alert('⚠️ Este dispositivo no soporta reconocimiento de voz.');

    if (liveRecognition) { try { liveRecognition.abort(); } catch(e){} }
    if (window.speechSynthesis) window.speechSynthesis.cancel();

    const myLang = document.getElementById('liveMyLang').value;
    const tourLang = document.getElementById('liveTouristLang').value;
    
    const srcLang = mode === 'tourist' ? tourLang : myLang;
    const tgtLang = mode === 'tourist' ? myLang : tourLang;
    const statusEl = document.getElementById('liveStatus');

    setButtonsState(false);
    
    document.getElementById('liveSrcLabel').textContent = 'Escuchando en ' + getLangName(srcLang);
    document.getElementById('liveTgtLabel').textContent = 'Traducción a ' + getLangName(tgtLang);
    document.getElementById('liveSourceText').textContent = '...';
    document.getElementById('liveTargetText').textContent = '...';
    
    statusEl.textContent = '🎤 Escuchando... (habla ahora)';
    statusEl.style.color = '#2563eb';

    liveRecognition = new Rec();
    liveRecognition.lang = srcLang;
    liveRecognition.interimResults = false;
    liveRecognition.continuous = false;

    // Cuando termina de grabar la frase
    liveRecognition.onresult = async (e) => {
      const text = e.results[0][0].transcript;
      document.getElementById('liveSourceText').textContent = text;
      statusEl.textContent = '🌐 Traduciendo...';
      statusEl.style.color = '#ea580c';

      const translation = await translateLiveText(text, srcLang, tgtLang);
      document.getElementById('liveTargetText').textContent = translation;
      
      statusEl.textContent = '🔊 Reproduciendo...';
      statusEl.style.color = '#059669';
      
      // Reproducir usando el motor nativo y esperar a que termine
      await liveSpeak(translation, tgtLang);
      
      statusEl.textContent = 'Listo para el siguiente turno';
      statusEl.style.color = '#64748b';
      setButtonsState(true);
    };

    // Si no se escuchó nada (silencio) o hay error
    liveRecognition.onerror = (e) => {
      if (e.error === 'no-speech') {
        statusEl.textContent = 'No se escuchó nada. Intenta de nuevo.';
      } else {
        statusEl.textContent = 'Error de micrófono.';
      }
      statusEl.style.color = '#ef4444';
      setButtonsState(true);
    };

    liveRecognition.start();
  }

  document.getElementById('btnListenTourist').addEventListener('click', () => startListening('tourist'));
  document.getElementById('btnListenMe').addEventListener('click', () => startListening('me'));

  // Botón para probar cómo suena la voz del idioma
  document.getElementById('btnTestVoice').addEventListener('click', () => {
    const lang = document.getElementById('liveTouristLang').value;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance('Hello, this is a test of the voice in ' + getLangName(lang));
      u.lang = lang;
      window.speechSynthesis.speak(u);
    }
  });


  // === DETECCION DE VOCES Y ACCESO A AJUSTES ===
  async function checkAvailableVoices() {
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
  }

  async function updateVoiceBanner() {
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
      if (voiceModal) {
        voiceModal.classList.remove('hidden');
        if (audioEl.panel) audioEl.panel.style.display = 'none';
      }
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
    updateVoiceBanner();
    setTimeout(updateVoiceBanner, 2000);
  }

document.addEventListener('DOMContentLoaded', async () => {
  // === INICIALIZACIÓN DEL SISTEMA DE LICENCIAS ===
  if (typeof checkLicenseStatus === 'function') {
    try {
      const status = await checkLicenseStatus();
      console.log('Estado de licencia:', status);
      
      if (status === 'EXPIRED') {
        document.getElementById('licenseBlocker').classList.add('active');
      } else if (status === 'TRIAL') {
        // Opcional: Mostrar un pequeño banner o alerta con los días restantes
        // alert('Estás en período de prueba. Quedan X días.');
      }
      // Si es 'LICENSED', no hace nada y deja pasar.
      
    } catch (e) {
      console.error('Error al verificar licencia:', e);
    }
  }

  // Botón de activación
  const activateBtn = document.getElementById('activateLicenseBtn');
  if (activateBtn) {
    activateBtn.addEventListener('click', async () => {
      const jwt = document.getElementById('licenseInput').value.trim();
      const errorDiv = document.getElementById('licenseError');
      
      if (!jwt) {
        errorDiv.textContent = 'Por favor, ingresa un código.';
        errorDiv.style.display = 'block';
        return;
      }

      errorDiv.style.display = 'none';
      activateBtn.textContent = 'Validando...';
      
      try {
        // Asumimos que license-manager.js expone una función 'activateLicense' o 'saveLicense'
        // Si tu función se llama distinto, cámbiala aquí:
        if (typeof activateLicense === 'function') {
          const isValid = await activateLicense(jwt);
          if (isValid) {
            document.getElementById('licenseBlocker').classList.remove('active');
            alert('¡Licencia activada con éxito!');
          } else {
            errorDiv.textContent = 'Código inválido o expirado.';
            errorDiv.style.display = 'block';
          }
        } else {
          // Plan B si la función tiene otro nombre
          localStorage.setItem('license_jwt', jwt);
          const isValid = await validateLicense(jwt);
          if (isValid) {
             document.getElementById('licenseBlocker').classList.remove('active');
          } else {
             errorDiv.textContent = 'Código inválido.';
             errorDiv.style.display = 'block';
          }
        }
      } catch (err) {
        errorDiv.textContent = 'Error de validación. Revisa el código.';
        errorDiv.style.display = 'block';
      }
      activateBtn.textContent = 'Activar Licencia';
    });
  }

  // === EL RESTO DE TU LÓGICA DE LA APP ===
  el.audioStatus.textContent = hasCap ? '✅ Capacitor nativo' : '✅ Modo web';
  el.audioStatus.textContent = hasCap ? '✅ Capacitor nativo' : '✅ Modo web';
  loadAllData();
  try { state.history = JSON.parse(localStorage.getItem('tvp_history') || '[]'); } catch(e){ state.history = []; }
  renderCategories();
  renderPhrases();
  updateLangUI();
  updateLiveUI();
  setupEvents();
});
