/**
 * Script para validar la configuración del archivo .env
 * Ejecutar con: node validate-env.js
 */

import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

try {
  const envPath = join(__dirname, '.env')
  const envContent = readFileSync(envPath, 'utf-8')
  
  console.log('✅ Archivo .env encontrado\n')
  
  const lines = envContent.split('\n').filter(line => line.trim() && !line.startsWith('#'))
  const envVars = {}
  
  lines.forEach(line => {
    const [key, ...valueParts] = line.split('=')
    if (key && valueParts.length > 0) {
      envVars[key.trim()] = valueParts.join('=').trim()
    }
  })
  
  console.log('📋 Variables encontradas:')
  console.log('─'.repeat(50))
  
  // Validar VITE_SUPABASE_URL
  if (envVars.VITE_SUPABASE_URL) {
    const url = envVars.VITE_SUPABASE_URL
    if (url.startsWith('https://') && url.includes('.supabase.co')) {
      console.log('✅ VITE_SUPABASE_URL: Formato correcto')
      console.log(`   ${url.substring(0, 30)}...`)
    } else if (url.includes('placeholder') || url.includes('tu-proyecto')) {
      console.log('⚠️  VITE_SUPABASE_URL: Valor de placeholder detectado')
      console.log('   Necesitas reemplazarlo con tu URL real de Supabase')
    } else {
      console.log('❌ VITE_SUPABASE_URL: Formato incorrecto')
      console.log(`   Debe comenzar con https:// y contener .supabase.co`)
    }
  } else {
    console.log('❌ VITE_SUPABASE_URL: No encontrada')
  }
  
  console.log('')
  
  // Validar VITE_SUPABASE_ANON_KEY
  if (envVars.VITE_SUPABASE_ANON_KEY) {
    const key = envVars.VITE_SUPABASE_ANON_KEY
    if (key.startsWith('eyJ') && key.length > 100) {
      console.log('✅ VITE_SUPABASE_ANON_KEY: Formato correcto')
      console.log(`   ${key.substring(0, 30)}...`)
    } else if (key.includes('placeholder') || key.includes('tu_clave')) {
      console.log('⚠️  VITE_SUPABASE_ANON_KEY: Valor de placeholder detectado')
      console.log('   Necesitas reemplazarlo con tu clave real de Supabase')
    } else {
      console.log('❌ VITE_SUPABASE_ANON_KEY: Formato incorrecto')
      console.log(`   Debe ser un JWT válido (comienza con eyJ)`)
    }
  } else {
    console.log('❌ VITE_SUPABASE_ANON_KEY: No encontrada')
  }
  
  console.log('')
  console.log('─'.repeat(50))
  
  // Resumen
  const hasUrl = envVars.VITE_SUPABASE_URL && 
                 !envVars.VITE_SUPABASE_URL.includes('placeholder') &&
                 !envVars.VITE_SUPABASE_URL.includes('tu-proyecto')
  
  const hasKey = envVars.VITE_SUPABASE_ANON_KEY && 
                 !envVars.VITE_SUPABASE_ANON_KEY.includes('placeholder') &&
                 !envVars.VITE_SUPABASE_ANON_KEY.includes('tu_clave')
  
  if (hasUrl && hasKey) {
    console.log('✅ Configuración completa y lista para usar')
    console.log('')
    console.log('💡 Próximos pasos:')
    console.log('   1. Reinicia el servidor de desarrollo (npm run dev)')
    console.log('   2. Ve al panel de administrador')
    console.log('   3. Haz clic en la pestaña "Supabase"')
    console.log('   4. Prueba la conexión')
  } else {
    console.log('⚠️  Configuración incompleta')
    console.log('')
    console.log('📝 Para obtener tus credenciales:')
    console.log('   1. Ve a https://app.supabase.com')
    console.log('   2. Selecciona tu proyecto')
    console.log('   3. Ve a Settings → API')
    console.log('   4. Copia Project URL y anon public key')
    console.log('   5. Pégales en el archivo .env')
  }
  
} catch (error) {
  if (error.code === 'ENOENT') {
    console.log('❌ Archivo .env no encontrado')
    console.log('')
    console.log('📝 Para crear el archivo .env:')
    console.log('   1. Copia .env.example a .env')
    console.log('   2. Reemplaza los valores con tus credenciales de Supabase')
    console.log('   3. Obtén las credenciales en: https://app.supabase.com/project/_/settings/api')
  } else {
    console.error('Error al leer el archivo .env:', error.message)
  }
}

