-- =====================================================
-- UNICHECK - BASE DE DATOS SIMPLES - PARTE 3: PERMISOS
-- =====================================================
-- Ejecutar este script al final

-- Otorgar permisos completos para desarrollo
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Verificación final
SELECT 
    'UNICHECK - Base de Datos Simple Configurada' as sistema,
    'Configuración Exitosa' as estado,
    NOW() as fecha_configuracion,
    (SELECT COUNT(*) FROM profiles WHERE role = 'student') as estudiantes,
    (SELECT COUNT(*) FROM attendance_lists) as listas,
    (SELECT COUNT(*) FROM attendance_records) as asistencias,
    (SELECT COUNT(*) FROM profiles WHERE role = 'admin') as administradores;

-- Mostrar usuarios creados
SELECT 
    email,
    first_name || ' ' || last_name as nombre,
    role,
    program
FROM profiles
ORDER BY role, last_name, first_name;

-- Mostrar listas creadas
SELECT 
    name,
    responsible,
    purpose,
    active,
    created_at
FROM attendance_lists
ORDER BY created_at DESC;
