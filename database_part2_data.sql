-- =====================================================
-- UNICHECK - BASE DE DATOS SIMPLES - PARTE 2: DATOS INICIALES
-- =====================================================
-- Ejecutar este script después de la PARTE 1

-- Insertar administrador
INSERT INTO profiles (
    document_type,
    document_number,
    first_name,
    last_name,
    email,
    phone,
    program,
    role
) VALUES (
    'CC',
    '12345678',
    'Administrador',
    'Sistema',
    'admin@unicheck.com',
    '3001234567',
    'Sistemas',
    'admin'
) ON CONFLICT (email) DO NOTHING;

-- Insertar estudiantes de prueba
INSERT INTO profiles (
    document_type,
    document_number,
    first_name,
    last_name,
    email,
    phone,
    program,
    role
) VALUES 
    ('CC', '87654321', 'Juan', 'Pérez', 'juan.perez@unicheck.com', '3008765432', 'Ingeniería', 'student'),
    ('TI', '98765432', 'María', 'García', 'maria.garcia@unicheck.com', '3009876543', 'Medicina', 'student'),
    ('CC', '11223344', 'Carlos', 'Rodríguez', 'carlos.rodriguez@unicheck.com', '3001122334', 'Derecho', 'student'),
    ('CE', '55667788', 'Ana', 'Martínez', 'ana.martinez@unicheck.com', '3005566778', 'Arquitectura', 'student')
ON CONFLICT (email) DO NOTHING;

-- Insertar listas de asistencia
INSERT INTO attendance_lists (
    name,
    responsible,
    purpose,
    qr_code,
    active
) VALUES 
    ('Lista de Asistencia - Ingeniería', 'Dr. Juan Carlos', 'Control de asistencia semanal', 'UNICHECK-' || to_hex(gen_random_bytes(4)), false),
    ('Lista de Asistencia - Medicina', 'Dra. María López', 'Clase práctica', 'UNICHECK-' || to_hex(gen_random_bytes(4)), true),
    ('Lista de Asistencia - Derecho', 'Lic. Pedro Gómez', 'Taller de debate', 'UNICHECK-' || to_hex(gen_random_bytes(4)), false),
    ('Lista de Asistencia - Arquitectura', 'Arq. Ana Sofía', 'Visita técnica', 'UNICHECK-' || to_hex(gen_random_bytes(4)), false)
ON CONFLICT (qr_code) DO NOTHING;

-- Insertar registros de asistencia de ejemplo
INSERT INTO attendance_records (
    list_id,
    student_id,
    signature,
    method,
    date,
    time
) 
SELECT 
    al.id,
    p.id,
    'Firma digital',
    'QR',
    CURRENT_DATE,
    to_char(NOW(), 'HH24:MI')
FROM attendance_lists al
CROSS JOIN profiles p 
WHERE p.role = 'student' 
AND al.active = true
LIMIT 5
ON CONFLICT (list_id, student_id, date) DO NOTHING;

-- Insertar notificaciones de bienvenida
INSERT INTO notifications (
    user_id,
    message,
    type,
    read
) 
SELECT 
    p.id,
    'Bienvenido al sistema UNICHECK',
    'success',
    false
FROM profiles p
WHERE p.email IN ('admin@unicheck.com', 'juan.perez@unicheck.com', 'maria.garcia@unicheck.com')
ON CONFLICT DO NOTHING;

-- Mensaje de confirmación
SELECT 'UNICHECK - Datos iniciales insertados exitosamente' as status;
