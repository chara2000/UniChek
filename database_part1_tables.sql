-- =====================================================
-- UNICHECK - BASE DE DATOS SIMPLES - PARTE 1: TABLAS
-- =====================================================
-- Ejecutar este script primero en la consola SQL de Supabase

-- Limpiar tablas existentes
DROP TABLE IF EXISTS attendance_records CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS attendance_lists CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- 1. Tabla de Perfiles de Usuarios
CREATE TABLE profiles (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    document_type TEXT NOT NULL CHECK (document_type IN ('CC', 'TI', 'CE', 'PP')),
    document_number TEXT NOT NULL UNIQUE,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    program TEXT,
    role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tabla de Listas de Asistencia
CREATE TABLE attendance_lists (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    responsible TEXT NOT NULL,
    purpose TEXT,
    qr_code TEXT UNIQUE,
    active BOOLEAN DEFAULT false,
    created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Tabla de Registros de Asistencia
CREATE TABLE attendance_records (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    list_id UUID NOT NULL REFERENCES attendance_lists(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    signature TEXT,
    method TEXT DEFAULT 'QR',
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(list_id, student_id, date)
);

-- 4. Tabla de Notificaciones
CREATE TABLE notifications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    type TEXT DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'error')),
    read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices básicos
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_attendance_lists_active ON attendance_lists(active);
CREATE INDEX idx_attendance_records_list_id ON attendance_records(list_id);
CREATE INDEX idx_attendance_records_student_id ON attendance_records(student_id);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);

-- Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Políticas RLS simples (permitir todo para desarrollo)
CREATE POLICY "Enable all operations on profiles" ON profiles FOR ALL USING (true);
CREATE POLICY "Enable all operations on attendance_lists" ON attendance_lists FOR ALL USING (true);
CREATE POLICY "Enable all operations on attendance_records" ON attendance_records FOR ALL USING (true);
CREATE POLICY "Enable all operations on notifications" ON notifications FOR ALL USING (true);

-- Mensaje de confirmación
SELECT 'UNICHECK - Tablas básicas creadas exitosamente' as status;
