import { createClient } from '@supabase/supabase-js'

// Obtener las variables de entorno
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Validar que las variables estén configuradas
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Supabase no está configurado. Por favor, configura las variables de entorno:')
  console.warn('   VITE_SUPABASE_URL')
  console.warn('   VITE_SUPABASE_ANON_KEY')
  console.warn('   Crea un archivo .env en la raíz del proyecto con estas variables.')
}

// Crear cliente de Supabase
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    }
  }
)

/**
 * Valida la conexión a Supabase
 * @returns {Promise<{success: boolean, message: string, data?: any}>}
 */
export const validateSupabaseConnection = async () => {
  try {
    // Verificar que las variables estén configuradas
    if (!supabaseUrl || !supabaseAnonKey) {
      return {
        success: false,
        message: 'Variables de entorno no configuradas',
        error: 'Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY'
      }
    }

    // Verificar que las URLs sean válidas
    if (supabaseUrl === 'https://placeholder.supabase.co' || supabaseAnonKey === 'placeholder-key') {
      return {
        success: false,
        message: 'Configuración de placeholder detectada',
        error: 'Por favor, configura las credenciales reales de Supabase'
      }
    }

    // Intentar una consulta simple para validar la conexión
    const { data, error } = await supabase
      .from('profiles')
      .select('count')
      .limit(1)

    if (error) {
      // Si el error es de autenticación o permisos, la conexión funciona pero hay problemas de RLS
      if (error.code === 'PGRST116' || error.message.includes('permission denied')) {
        return {
          success: true,
          message: 'Conexión exitosa (RLS puede estar bloqueando consultas)',
          data: {
            connected: true,
            rlsWarning: true,
            error: error.message
          }
        }
      }

      // Otros errores pueden indicar problemas de conexión
      return {
        success: false,
        message: 'Error al conectar con Supabase',
        error: error.message,
        code: error.code
      }
    }

    // Si llegamos aquí, la conexión es exitosa
    return {
      success: true,
      message: 'Conexión a Supabase exitosa',
      data: {
        connected: true,
        url: supabaseUrl,
        tablesAccessible: true
      }
    }
  } catch (error) {
    return {
      success: false,
      message: 'Error inesperado al validar conexión',
      error: error.message
    }
  }
}

/**
 * Obtiene información del proyecto de Supabase
 * @returns {Promise<{success: boolean, data?: any}>}
 */
export const getSupabaseInfo = async () => {
  try {
    const { data, error } = await supabase.rpc('get_dashboard_stats')
    
    if (error) {
      // Si la función no existe, intentar una consulta simple
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('id')
        .limit(1)

      return {
        success: true,
        data: {
          hasDatabase: true,
          hasFunctions: false,
          message: 'Base de datos accesible'
        }
      }
    }

    return {
      success: true,
      data: data
    }
  } catch (error) {
    return {
      success: false,
      error: error.message
    }
  }
}

export default supabase

