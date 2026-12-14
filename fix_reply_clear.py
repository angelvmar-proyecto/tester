lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

# 1. Localizar las líneas clave
idx_isq = -1
idx_fallback_start = -1
idx_fallback_end = -1
idx_showreply = -1
idx_label = -1

for i, l in enumerate(lines):
    if "const isQuestion = p.translation.trim().endsWith('?');" in l:
        idx_isq = i
    if "if (isQuestion && !rEn) {" in l:
        idx_fallback_start = i
    if idx_fallback_start != -1 and idx_fallback_end == -1 and l.strip() == '}' and i > idx_fallback_start:
        idx_fallback_end = i
    if "const showReply = isQuestion || hasReply;" in l:
        idx_showreply = i
    if "💡 Respuesta Sugerida:" in l:
        idx_label = i

print(f'isQuestion: línea {idx_isq+1 if idx_isq>=0 else "NO"}')
print(f'fallback: líneas {idx_fallback_start+1} - {idx_fallback_end+1 if idx_fallback_end>=0 else "NO"}')
print(f'showReply: línea {idx_showreply+1 if idx_showreply>=0 else "NO"}')
print(f'label: línea {idx_label+1 if idx_label>=0 else "NO"}')

if idx_showreply == -1 or idx_label == -1:
    print('ERROR: no se encontraron los puntos clave')
    raise SystemExit(1)

# 2. Aplicar cambios en orden inverso (para no afectar índices)

# 2a. Cambiar la etiqueta
lines[idx_label] = lines[idx_label].replace('💡 Respuesta Sugerida:', '💬 Respuesta:')
print('OK: etiqueta cambiada a "💬 Respuesta:"')

# 2b. Cambiar showReply a solo hasReply
lines[idx_showreply] = lines[idx_showreply].replace(
    'const showReply = isQuestion || hasReply;',
    'const showReply = hasReply;'
)
print('OK: showReply ahora solo depende de hasReply')

# 2c. Eliminar el bloque del fallback genérico
if idx_fallback_start != -1 and idx_fallback_end != -1:
    # Eliminar también la línea en blanco antes del if
    del lines[idx_fallback_start:idx_fallback_end + 1]
    print('OK: fallback genérico eliminado')
else:
    print('WARN: bloque del fallback no encontrado (puede tener formato distinto)')

# 2d. Eliminar la línea de isQuestion (ya no se usa)
if idx_isq != -1:
    del lines[idx_isq]
    print('OK: isQuestion eliminado')

open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(lines))
print('\n✅ Archivo guardado')
