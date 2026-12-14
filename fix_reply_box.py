import re

js = open('www/js/app.js', encoding='utf-8').read()

old_block = """  // Si tiene respuesta específica, la usamos. Si es pregunta pero no tiene, usamos una genérica.
  let rEn = p.reply_en;
  let rEs = p.reply_es;

  if (isQuestion && !rEn) {
    rEn = "Let me check that for you. / I can help you with that.";
    rEs = "Permítame revisar eso por usted. / Puedo ayudarle con eso.";
  }

  if (isQuestion) {"""

new_block = """  // Si tiene respuesta específica, la usamos. Si es pregunta pero no tiene, usamos una genérica.
  let rEn = p.reply_en;
  let rEs = p.reply_es;

  if (isQuestion && !rEn) {
    rEn = "Let me check that for you. / I can help you with that.";
    rEs = "Permítame revisar eso por usted. / Puedo ayudarle con eso.";
  }

  // Mostrar la caja de respuesta si termina en ? O si tiene respuesta específica
  const hasReply = !!(p.reply_en && p.reply_en.trim());
  const showReply = isQuestion || hasReply;

  if (showReply) {"""

if old_block in js:
    js = js.replace(old_block, new_block, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: condición de visualización actualizada')
else:
    print('ERROR: bloque no encontrado')
