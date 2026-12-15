# ============ PASO 1: HTML — Renombrar acordeones ============
html = open('www/index.html', encoding='utf-8').read()

html_cambios = [
    ('<span>👤 Roles de Trabajo</span>', '<span>👔 Gerencia</span>', 'Gerencia'),
    ('<span>📂 Temáticas</span>', '<span>📂 Categorías</span>', 'Categorías'),
]
for old, new, label in html_cambios:
    if old in html:
        html = html.replace(old, new, 1)
        print(f'OK HTML: "{label}" renombrado')
    else:
        print(f'WARN HTML: "{label}" no encontrado')

open('www/index.html', 'w', encoding='utf-8').write(html)

# ============ PASO 2 y 3: JS — Reemplazar PROFILES y PROFILE_GROUPS ============
js = open('www/js/app.js', encoding='utf-8').read()

if 'dir_housekeeping' in js:
    print('SKIP JS: ya reorganizado')
else:
    new_profiles = """const PROFILES = {
  dir_housekeeping: { name: '🏨 Director Housekeeping', cats: ['housekeeping', 'camarista', 'areas_publicas', 'lavanderia', 'housekeeping_runner', 'housekeeping_supervisor'] },
  gerente_ab: { name: '🍽️ Gerente A&B', cats: ['mesero_restaurante', 'room_service', 'bartender', 'chef', 'banquetes'] },
  gerente_front: { name: '🛎️ Gerente Front Office', cats: ['recepcion', 'botones', 'concierge'] },
  gerente_seguridad: { name: '🛡️ Gerente Seguridad', cats: ['seguridad', 'auditoria_nocturna', 'mantenimiento'] },
  gerente_actividades: { name: '🎉 Gerente Actividades', cats: ['animacion', 'beach_attendant', 'ninera'] },
  gerente_butler: { name: '👔 Gerente de Butler', cats: ['butler', 'guest_relations'] },
  gerente_experiencias_hotel: { name: '✨ Gerente Experiencias Hotel', cats: ['spa', 'spa_tratamientos', 'spa_rituales', 'spa_paquetes', 'wedding_planner', 'wedding_flores', 'wedding_musica', 'wedding_catering', 'wedding_decoracion', 'wedding_pastel'] },
  gerente_transporte: { name: '🚐 Gerente Transporte', cats: ['operador_camioneta', 'asistencia_pmr', 'aeropuerto'] },
  gerente_renta: { name: '🚗 Gerente Renta', cats: ['renta_reserva', 'renta_seguros', 'renta_infracciones', 'renta_percances', 'renta_quejas'] },
  gerente_guias: { name: '🏝️ Gerente Guías', cats: ['tour', 'presentacion_guia'] },
  gerente_aventura: { name: '🪂 Gerente Aventura', cats: ['tirolesa', 'buceo', 'cuatrimotos', 'yates', 'paquetes'] },
  gerente_tienda: { name: '🛒 Gerente Tienda', cats: ['deli_comida', 'deli_bebidas', 'deli_snacks', 'licores', 'perfumes', 'cosmeticos', 'skincare', 'moda', 'calzado', 'tech', 'hogar', 'salud', 'joyeria', 'regalos', 'souvenirs', 'taxfree'] },
  gerente_ventas: { name: '💰 Gerente Ventas', cats: ['cierre', 'objeciones', 'precios', 'upselling', 'producto', 'timeshare_club'] },
  gerente_atencion: { name: '💬 Gerente Atención', cats: ['preguntas_clientes', 'informacion', 'postventa'] },
  gerente_spa: { name: '💆 Gerente Spa', cats: ['spa', 'spa_tratamientos', 'spa_rituales', 'spa_paquetes'] },
  gerente_wedding: { name: '💒 Gerente Wedding', cats: ['wedding_planner', 'wedding_flores', 'wedding_musica', 'wedding_catering', 'wedding_decoracion', 'wedding_pastel'] },
  gerente_tequila: { name: '🥂 Gerente Tequila', cats: ['tequila', 'tequila_tipos', 'tequila_maridaje', 'tequila_cata'] },
  gerente_fotografia: { name: '📸 Gerente Fotografía', cats: ['fotografo', 'foto_paquetes', 'foto_sesiones', 'foto_entregas'] }
};"""

    new_profile_groups = """const PROFILE_GROUPS = {
  hotel: { icon: '🏨', label: 'Hotel y Resort', profiles: ['dir_housekeeping', 'gerente_ab', 'gerente_front', 'gerente_seguridad', 'gerente_actividades', 'gerente_butler', 'gerente_experiencias_hotel'] },
  transporte: { icon: '🚐', label: 'Transporte y Renta', profiles: ['gerente_transporte', 'gerente_renta'] },
  tours: { icon: '🏝️', label: 'Tours y Aventura', profiles: ['gerente_guias', 'gerente_aventura'] },
  ventas: { icon: '🛒', label: 'Ventas y Tienda', profiles: ['gerente_tienda', 'gerente_ventas'] },
  atencion: { icon: '💬', label: 'Atención al Cliente', profiles: ['gerente_atencion'] },
  experiencias: { icon: '💆', label: 'Experiencias', profiles: ['gerente_spa', 'gerente_wedding', 'gerente_tequila', 'gerente_fotografia'] }
};"""

    def replace_obj(source, const_name, replacement):
        marker = f'const {const_name} = '
        start = source.find(marker)
        if start == -1:
            print(f'WARN: {const_name} no encontrado')
            return source
        brace_start = source.find('{', start)
        if brace_start == -1:
            print(f'WARN: no hay "{{" en {const_name}')
            return source
        depth = 0
        i = brace_start
        while i < len(source):
            if source[i] == '{': depth += 1
            elif source[i] == '}':
                depth -= 1
                if depth == 0:
                    end = i + 1
                    if end < len(source) and source[end] == ';':
                        end += 1
                    print(f'OK JS: {const_name} reemplazado')
                    return source[:start] + replacement + source[end:]
            i += 1
        print(f'WARN: no se cerró {const_name}')
        return source

    js = replace_obj(js, 'PROFILES', new_profiles)
    js = replace_obj(js, 'PROFILE_GROUPS', new_profile_groups)

    open('www/js/app.js', 'w', encoding='utf-8').write(js)
    print('OK: app.js guardado')
