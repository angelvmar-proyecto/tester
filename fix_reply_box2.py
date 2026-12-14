lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

# Buscar la línea "if (isQuestion) {" dentro de phraseItemHTML
for i, l in enumerate(lines):
    if l.strip() == 'if (isQuestion) {':
        print(f'Encontrada en línea {i+1}')
        # Reemplazar esta línea con la condición ampliada
        lines[i] = '  const hasReply = !!(p.reply_en && p.reply_en.trim());'
        lines.insert(i + 1, '  const showReply = isQuestion || hasReply;')
        lines.insert(i + 2, '  if (showReply) {')
        open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(lines))
        print('OK: condición actualizada')
        break
else:
    print('ERROR: no se encontró "if (isQuestion) {"')
