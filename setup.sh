#!/bin/bash
# =====================================================
# SCRIPT DE CONFIGURACIÓN COMPLETA PARA UNICHECK
# =====================================================

echo "🚀 Iniciando configuración completa de UNICHECK..."

# 1. Verificar variables de entorno
echo "📋 Verificando variables de entorno..."
if [ ! -f ".env" ]; then
    echo "❌ Error: Archivo .env no encontrado"
    exit 1
fi

# Verificar que las variables estén configuradas
source .env
if [ -z "$VITE_SUPABASE_URL" ] || [ -z "$VITE_SUPABASE_ANON_KEY" ]; then
    echo "❌ Error: Variables de entorno de Supabase no configuradas"
    exit 1
fi

echo "✅ Variables de entorno verificadas"

# 2. Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# 3. Limpiar caché
echo "🧹 Limpiando caché..."
npm run build --if-present
rm -rf node_modules/.cache
rm -rf dist

# 4. Verificar conexión a Supabase
echo "🔍 Verificando conexión a Supabase..."
node -e "
const { supabase } = require('./src/lib/supabase.js');
supabase.from('profiles').select('count').limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.log('⚠️  Error de conexión:', error.message);
      console.log('📝 Ejecuta los scripts SQL en Supabase Dashboard');
    } else {
      console.log('✅ Conexión a Supabase exitosa');
    }
  })
  .catch(err => console.log('❌ Error:', err.message));
"

# 5. Iniciar aplicación
echo "🚀 Iniciando aplicación..."
echo ""
echo "📋 PASOS PARA COMPLETAR LA CONFIGURACIÓN:"
echo "1. Abre https://app.supabase.com/project/_/sql"
echo "2. Ejecuta el script: fix_rls_policies.sql"
echo "3. Ejecuta el script: fix_database_issues.sql"
echo "4. Espera a que la aplicación se inicie..."
echo ""
echo "🔑 CREDENCIALES DE PRUEBA:"
echo "- Admin: admin@unicheck.com / (configurar en Supabase Auth)"
echo "- Estudiante: cualquier email / cualquier contraseña"
echo ""
echo "🌐 La aplicación se iniciará en: http://localhost:5173"
echo ""

# Iniciar desarrollo
npm run dev
