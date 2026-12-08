lines = open('www/js/app.js', encoding='utf-8').read().split('\n')

# Comentar el bloque de licencia completo (líneas 1140-1157 en base 1)
# Verificar primero qué hay en esas líneas
print('Antes del cambio:')
for i in range(1139, 1158):
    if i < len(lines):
        print(f'  {i+1}: {lines[i][:80]}')

# Comentar las líneas del bloque
for i in range(1139, 1157):
    if i < len(lines):
        if lines[i].strip() and not lines[i].strip().startswith('//'):
            lines[i] = '  // DESACTIVADO: ' + lines[i].strip()

# Ahora, enriquecer los alerts entre cada paso
# Buscar la sección "=== EL RESTO DE TU LÓGICA ==="
for i, l in enumerate(lines):
    if '=== EL RESTO DE TU LÓGICA DE LA APP ===' in l:
        # Reemplazar los pasos con alerts detallados
        # loadAllData
        for j in range(i, min(i+15, len(lines))):
            if 'loadAllData();' in lines[j]:
                lines[j] = '  alert("ALERT-A: antes de loadAllData");\n' + lines[j] + '\n  alert("ALERT-B: despues de loadAllData");'
            if 'renderCategories();' in lines[j]:
                lines[j] = '  alert("ALERT-C: antes de renderCategories");\n' + lines[j] + '\n  alert("ALERT-D: despues de renderCategories");'
            if 'renderPhrases();' in lines[j]:
                lines[j] = '  alert("ALERT-E: antes de renderPhrases");\n' + lines[j] + '\n  alert("ALERT-F: despues de renderPhrases");'
            if 'updateLangUI();' in lines[j]:
                lines[j] = '  alert("ALERT-G: antes de updateLangUI");\n' + lines[j] + '\n  alert("ALERT-H: despues de updateLangUI");'
            if 'updateLiveUI();' in lines[j]:
                lines[j] = '  alert("ALERT-I: antes de updateLiveUI");\n' + lines[j] + '\n  alert("ALERT-J: despues de updateLiveUI");'
            if 'setupEvents();' in lines[j]:
                lines[j] = '  alert("ALERT-K: antes de setupEvents");\n' + lines[j] + '\n  alert("ALERT-L: despues de setupEvents");'
        break

open('www/js/app.js', 'w', encoding='utf-8').write('\n'.join(lines))
print('\nOK: bloque licencia comentado y alerts agregados')
