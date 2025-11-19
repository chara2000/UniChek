@echo off
REM =====================================================
REM SCRIPT DE CONFIGURACIÓN COMPLETA PARA UNICHECK (Windows)
REM =====================================================

echo 🚀 Iniciando configuración completa de UNICHECK...

REM 1. Verificar variables de entorno
echo 📋 Verificando variables de entorno...
if not exist ".env" (
    echo ❌ Error: Archivo .env no encontrado
    pause
    exit /b 1
)

echo ✅ Variables de entorno verificadas

REM 2. Instalar dependencias
echo 📦 Instalando dependencias...
call npm install

REM 3. Limpiar caché
echo 🧹 Limpiando caché...
if exist "dist" rmdir /s /q dist
if exist "node_modules\.cache" rmdir /s /q node_modules\.cache

REM 4. Iniciar aplicación
echo 🚀 Iniciando aplicación...
echo.
echo 📋 PASOS PARA COMPLETAR LA CONFIGURACIÓN:
echo 1. Abre https://app.supabase.com/project/_/sql
echo 2. Ejecuta el script: fix_rls_policies.sql
echo 3. Ejecuta el script: fix_database_issues.sql
echo 4. Espera a que la aplicación se inicie...
echo.
echo 🔑 CREDENCIALES DE PRUEBA:
echo - Admin: admin@unicheck.com / (configurar en Supabase Auth)
echo - Estudiante: cualquier email / cualquier contraseña
echo.
echo 🌐 La aplicación se iniciará en: http://localhost:5173
echo.

REM Iniciar desarrollo
call npm run dev
