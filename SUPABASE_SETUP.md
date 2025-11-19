# 🔧 Guía de Configuración de Supabase para UniCheck

Esta guía te ayudará a configurar completamente Supabase para el sistema UniCheck.

## 📋 Prerequisitos

1. Cuenta de Supabase (gratuita en [supabase.com](https://supabase.com))
2. Proyecto creado en Supabase
3. Node.js y npm instalados

## 🚀 Paso 1: Crear Proyecto en Supabase

1. Ve a [https://app.supabase.com](https://app.supabase.com)
2. Inicia sesión o crea una cuenta
3. Haz clic en **New Project**
4. Completa el formulario:
   - **Name**: `unicheck` (o el nombre que prefieras)
   - **Database Password**: Guarda esta contraseña de forma segura
   - **Region**: Selecciona la región más cercana
5. Haz clic en **Create new project**
6. Espera 1-2 minutos mientras se crea el proyecto

## 📊 Paso 2: Configurar Base de Datos

### 2.1. Ejecutar Script SQL

1. En el Dashboard de Supabase, ve a **SQL Editor** (icono de terminal en el menú lateral)
2. Haz clic en **New Query**
3. Abre el archivo `database.sql` de este proyecto
4. Copia **todo** el contenido del archivo
5. Pega el contenido en el SQL Editor
6. Haz clic en **Run** o presiona `Ctrl + Enter` (Windows/Linux) o `Cmd + Enter` (Mac)

**⏱️ Tiempo estimado:** 30 segundos

### 2.2. Verificar Creación de Tablas

Ejecuta esta consulta para verificar que las tablas se crearon:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

Deberías ver:
- ✅ `attendance_lists`
- ✅ `attendance_records`
- ✅ `notifications`
- ✅ `profiles`

### 2.3. Insertar Datos de Prueba (Opcional)

1. Abre el archivo `database_seed.sql`
2. Copia todo el contenido
3. Pega en el SQL Editor de Supabase
4. Ejecuta el script

Esto insertará:
- 1 administrador
- 6 estudiantes de prueba
- 3 listas de asistencia

## 🔐 Paso 3: Configurar Autenticación

### 3.1. Crear Usuario Administrador

1. Ve a **Authentication** > **Users** en el Dashboard
2. Haz clic en **Add user** > **Create new user**
3. Completa:
   - **Email**: `admin@unicomfacauca.edu.co`
   - **Password**: `admin123` (o el que prefieras)
   - ✅ **Auto Confirm User**: Activado
4. Haz clic en **Create user**

### 3.2. Vincular Usuario con Perfil

Ejecuta este SQL para vincular el usuario de autenticación con el perfil:

```sql
-- Actualizar el ID del perfil con el ID del usuario de auth
UPDATE profiles 
SET id = (
  SELECT id FROM auth.users 
  WHERE email = 'admin@unicomfacauca.edu.co'
)
WHERE email = 'admin@unicomfacauca.edu.co';
```

## 📡 Paso 4: Habilitar Realtime (Opcional pero Recomendado)

Para recibir actualizaciones en tiempo real:

1. Ve a **Database** > **Replication** en el Dashboard
2. Habilita la replicación para:
   - ✅ `attendance_lists`
   - ✅ `attendance_records`
   - ✅ `notifications`
   - ✅ `profiles`

**Nota:** Realtime está incluido en el plan gratuito con límites.

## 🔑 Paso 5: Obtener Credenciales de API

1. Ve a **Settings** > **API** en el Dashboard
2. Copia los siguientes valores:

   - **Project URL**: Algo como `https://xxxxxxxxxxxxx.supabase.co`
   - **anon public key**: Una clave JWT larga que comienza con `eyJ`

## 🌐 Paso 6: Configurar Variables de Entorno

### 6.1. Crear Archivo .env

En la raíz del proyecto, crea un archivo llamado `.env`:

```bash
# Si estás en Windows PowerShell
New-Item -Path .env -ItemType File

# Si estás en Linux/Mac
touch .env
```

### 6.2. Agregar Credenciales

Abre el archivo `.env` y agrega:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_aqui
```

**Reemplaza:**
- `https://tu-proyecto.supabase.co` con tu **Project URL**
- `tu_clave_anonima_aqui` con tu **anon public key**

### 6.3. Verificar Configuración

Ejecuta el script de validación:

```bash
node validate-env.js
```

Deberías ver:
```
✅ Archivo .env encontrado
✅ VITE_SUPABASE_URL: Formato correcto
✅ VITE_SUPABASE_ANON_KEY: Formato correcto
✅ Configuración completa y lista para usar
```

## ▶️ Paso 7: Iniciar la Aplicación

1. **Reinicia el servidor de desarrollo** (esto es importante para cargar las variables de entorno):

```bash
# Detén el servidor actual (Ctrl + C)
# Luego inícialo de nuevo
npm run dev
```

2. Abre la aplicación en el navegador
3. Ve a **Administrador** > **Supabase** en el dashboard
4. Haz clic en **Probar Conexión**

Deberías ver:
```
✅ Conexión a Supabase exitosa
```

## ✅ Verificación Final

### Verificar en Supabase Dashboard

Ejecuta estas consultas en el SQL Editor:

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

### Verificar en la Aplicación

1. **Login como Admin:**
   - Usuario: `admin@unicomfacauca.edu.co`
   - Password: `admin123`

2. **Dashboard:**
   - Deberías ver estadísticas
   - Las listas deberían cargarse
   - Los estudiantes deberían aparecer

3. **Crear Lista:**
   - Ve a "Gestionar Listas"
   - Crea una nueva lista
   - Debería aparecer inmediatamente

4. **Tomar Asistencia:**
   - Como estudiante, busca un estudiante por documento
   - Firma y confirma asistencia
   - Debería guardarse en Supabase

## 🔍 Solución de Problemas

### Error: "Variables de entorno no configuradas"

**Solución:**
1. Verifica que el archivo `.env` existe en la raíz del proyecto
2. Verifica que las variables comienzan con `VITE_`
3. **Reinicia el servidor de desarrollo**

### Error: "permission denied" o "RLS bloqueando consultas"

**Solución:**
1. Verifica que las políticas RLS están configuradas correctamente
2. Verifica que el usuario está autenticado
3. Revisa los logs en Supabase Dashboard > Logs

### Error: "relation does not exist"

**Solución:**
1. Verifica que ejecutaste `database.sql` correctamente
2. Verifica que las tablas existen en Database > Tables

### Error: "function does not exist"

**Solución:**
1. Verifica que todas las funciones se crearon en el SQL Editor
2. Ejecuta `database.sql` nuevamente

### Los datos no se actualizan en tiempo real

**Solución:**
1. Verifica que Realtime está habilitado para las tablas
2. Verifica que el navegador permite WebSockets
3. Revisa la consola del navegador por errores

### Error: "duplicate key value violates unique constraint"

**Solución:**
- Ya existe un registro con esa clave única (document_number, etc.)
- Elimina el registro duplicado o usa otro valor

## 📚 Recursos Adicionales

- [Documentación de Supabase](https://supabase.com/docs)
- [Guía de RLS](https://supabase.com/docs/guides/auth/row-level-security)
- [Realtime Guide](https://supabase.com/docs/guides/realtime)
- [JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)

## 🆘 Soporte

Si encuentras problemas:

1. Revisa los logs en Supabase Dashboard > Logs
2. Revisa la consola del navegador (F12)
3. Verifica que todas las tablas, funciones y políticas están creadas
4. Asegúrate de que las variables de entorno están correctamente configuradas

---

**¡Listo!** Tu sistema UniCheck está configurado y conectado a Supabase. 🎉

