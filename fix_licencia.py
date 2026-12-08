js = open('www/js/app.js', encoding='utf-8').read()

# Reemplazar el bloque de licencia con versión que NO bloquea el arranque
old_block = """    // === INICIALIZACIÓN DEL SISTEMA DE LICENCIAS ===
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
    }"""

new_block = """    // === SISTEMA DE LICENCIAS (DIFERIDO para no bloquear el arranque) ===
    // Se ejecuta en segundo plano después de que todo lo demás ya funciona.
    setTimeout(() => {
      if (typeof checkLicenseStatus === 'function') {
        checkLicenseStatus()
          .then(status => {
            console.log('Estado de licencia:', status);
            if (status && status.status === 'EXPIRED') {
              document.getElementById('licenseBlocker').classList.add('active');
            }
          })
          .catch(e => console.error('Error al verificar licencia:', e));
      }
    }, 500);"""

if old_block in js:
    js = js.replace(old_block, new_block, 1)
    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: bloque de licencia diferido (ya no bloquea el arranque)')
else:
    print('WARN: bloque de licencia no encontrado con texto exacto')
    print('Buscando "await checkLicenseStatus" en el archivo:')
    for i, l in enumerate(js.split('\n'), 1):
        if 'await checkLicenseStatus' in l:
            print(f'  Línea {i}: {l.strip()}')
