# 🚀 Guía de Instalación - UniCheck Database

Esta guía te ayudará a configurar la base de datos de UniCheck en Supabase.

## 📋 Requisitos Previos

1. Cuenta de Supabase (gratuita en [supabase.com](https://supabase.com))
2. Proyecto creado en Supabase
3. Acceso al SQL Editor de Supabase

## 🔧 Pasos de Instalación

### Paso 1: Acceder al SQL Editor

1. Inicia sesión en tu proyecto de Supabase
2. Ve a la sección **SQL Editor** en el menú lateral
3. Haz clic en **New Query**

### Paso 2: Ejecutar el Script Principal

1. Abre el archivo `database.sql` en tu editor
2. Copia todo el contenido del archivo
3. Pega el contenido en el SQL Editor de Supabase
4. Haz clic en **Run** o presiona `Ctrl + Enter`

**⏱️ Tiempo estimado:** 1-2 minutos

### Paso 3: Verificar la Creación

Ejecuta esta consulta para verificar que las tablas se crearon correctamente:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

Deberías ver:
- `attendance_lists`
- `attendance_records`
- `notifications`
- `profiles`

### Paso 4: Insertar Datos de Prueba (Opcional)

1. Abre el archivo `database_seed.sql`
2. Copia todo el contenido
3. Pega en el SQL Editor de Supabase
4. Ejecuta el script

Esto insertará:
- 1 administrador
- 6 estudiantes de prueba
- 3 listas de asistencia

### Paso 5: Configurar Autenticación en Supabase

#### 5.1. Crear Usuario Administrador

1. Ve a **Authentication** > **Users**
2. Haz clic en **Add User** > **Create new user**
3. Ingresa:
   - **Email:** `admin@unicomfacauca.edu.co`
   - **Password:** `admin123`
   - **Auto Confirm User:** ✅ Activado

#### 5.2. Vincular Usuario con Perfil

Ejecuta este SQL para vincular el usuario de autenticación con el perfil:

```sql
-- Obtener el UUID del usuario de autenticación
-- Reemplaza 'admin@unicomfacauca.edu.co' con el email del usuario creado
UPDATE profiles 
SET id = (
  SELECT id FROM auth.users 
  WHERE email = 'admin@unicomfacauca.edu.co'
)
WHERE email = 'admin@unicomfacauca.edu.co';
```

### Paso 6: Habilitar Realtime (Opcional pero Recomendado)

Para recibir notificaciones en tiempo real:

1. Ve a **Database** > **Replication**
2. Habilita la replicación para:
   - ✅ `attendance_records`
   - ✅ `attendance_lists`
   - ✅ `notifications`

### Paso 7: Configurar Variables de Entorno

En tu proyecto frontend, crea un archivo `.env`:

```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anonima
```

Puedes encontrar estas credenciales en:
- **Settings** > **API** > **Project URL** (URL)
- **Settings** > **API** > **anon public** (Key)

## ✅ Verificación Final

Ejecuta estas consultas para verificar que todo funciona:

```sql
-- Verificar perfiles
SELECT id, first_name, last_name, email, role 
FROM profiles;

-- Verificar listas
SELECT id, name, responsible, active, qr_code 
FROM attendance_lists;

-- Verificar estadísticas
SELECT * FROM get_dashboard_stats();

-- Verificar vistas
SELECT * FROM vw_list_statistics LIMIT 5;
```

## 🔍 Solución de Problemas

### Error: "relation already exists"
Si obtienes este error, las tablas ya existen. Puedes:
1. Eliminar las tablas manualmente desde el Dashboard
2. O usar `DROP TABLE IF EXISTS` antes de crear

### Error: "permission denied"
Asegúrate de estar ejecutando el script como superusuario o con permisos suficientes.

### Error: "function does not exist"
Verifica que todas las funciones se crearon correctamente:

```sql
SELECT routine_name 
FROM information_schema.routines 
WHERE routine_schema = 'public';
```

### RLS bloqueando consultas
Si las políticas RLS están bloqueando consultas durante las pruebas:

1. Temporalmente deshabilita RLS:
```sql
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
-- ... (hacer lo mismo para otras tablas)
```

2. O crea políticas temporales más permisivas para desarrollo

## 📚 Próximos Pasos

1. **Integrar con Frontend:**
   - Instalar `@supabase/supabase-js`
   - Configurar cliente de Supabase
   - Implementar autenticación

2. **Configurar Storage (Opcional):**
   - Crear bucket para firmas digitales
   - Configurar políticas de acceso

3. **Configurar Email (Opcional):**
   - Configurar SMTP en Supabase
   - Crear templates de email

## 🆘 Soporte

Si encuentras problemas:
1. Revisa los logs en Supabase Dashboard
2. Verifica que todas las extensiones estén habilitadas
3. Consulta la documentación de Supabase

---

**¡Listo!** Tu base de datos está configurada y lista para usar. 🎉


