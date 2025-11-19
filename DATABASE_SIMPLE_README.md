# UNICHECK - Base de Datos Simple

## 📁 Archivos Creados

He dividido la base de datos en 3 scripts simples y separados:

### 1. `database_part1_tables.sql`
- **Contenido:** Creación de todas las tablas básicas
- **Tablas:** profiles, attendance_lists, attendance_records, notifications
- **Características:** Índices básicos, RLS habilitado, políticas simples

### 2. `database_part2_data.sql`
- **Contenido:** Datos iniciales de prueba
- **Usuarios:** 1 administrador + 4 estudiantes
- **Listas:** 4 listas de asistencia (2 activas)
- **Asistencias:** Registros de ejemplo

### 3. `database_part3_permissions.sql`
- **Contenido:** Permisos y verificación
- **Permisos:** Acceso completo para desarrollo
- **Verificación:** Muestra resumen de datos creados

## 🚀 Pasos para Ejecutar

1. **Ejecutar PARTE 1 primero:**
   - Ve a https://app.supabase.com/project/_/sql
   - Copia y pega `database_part1_tables.sql`
   - Ejecuta y espera confirmación

2. **Ejecutar PARTE 2 después:**
   - Copia y pega `database_part2_data.sql`
   - Ejecuta y espera confirmación

3. **Ejecutar PARTE 3 al final:**
   - Copia y pega `database_part3_permissions.sql`
   - Ejecuta y ver resultados

## 🔑 Credenciales de Prueba

- **Administrador:** admin@unicheck.com
- **Estudiantes:** 
  - juan.perez@unicheck.com
  - maria.garcia@unicheck.com
  - carlos.rodriguez@unicheck.com
  - ana.martinez@unicheck.com

## ✅ Ventajas de esta Estructura

- **Simple:** Sin funciones complejas ni triggers
- **Modular:** 3 partes independientes
- **Segura:** RLS configurado pero permisivo
- **Rápida:** Ejecución rápida en Supabase
- **Depurable:** Fácil identificar errores

## 📋 Verificación Final

La PARTE 3 mostrará:
- Cantidad de usuarios creados
- Listas de asistencia configuradas
- Registros de asistencia iniciales
- Resumen completo del sistema

Esta estructura simple es perfecta para desarrollo y pruebas rápidas.
