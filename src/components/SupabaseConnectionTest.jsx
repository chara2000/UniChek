import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle, Loader, Database, AlertCircle } from 'lucide-react'
import { validateSupabaseConnection, getSupabaseInfo } from '../lib/supabase'

const SupabaseConnectionTest = () => {
  const [testing, setTesting] = useState(false)
  const [result, setResult] = useState(null)

  const handleTest = async () => {
    setTesting(true)
    setResult(null)

    try {
      const connectionResult = await validateSupabaseConnection()
      setResult(connectionResult)

      // Si la conexión es exitosa, obtener más información
      if (connectionResult.success) {
        const info = await getSupabaseInfo()
        setResult({
          ...connectionResult,
          info: info.data
        })
      }
    } catch (error) {
      setResult({
        success: false,
        message: 'Error al ejecutar prueba',
        error: error.message
      })
    } finally {
      setTesting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-3xl p-6 shadow-2xl border border-white/20"
    >
      <div className="flex items-center gap-3 mb-4">
        <Database className="w-6 h-6 text-unicom-light-blue" />
        <h2 className="text-2xl font-bold text-white">Validar Conexión a Supabase</h2>
      </div>

      <p className="text-white/70 mb-6">
        Verifica que tu configuración de Supabase esté correcta y que puedas conectarte a la base de datos.
      </p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleTest}
        disabled={testing}
        className="w-full py-4 bg-gradient-to-r from-unicom-blue to-unicom-light-blue rounded-xl text-white font-bold text-lg shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {testing ? (
          <>
            <Loader className="w-5 h-5 animate-spin" />
            <span>Validando conexión...</span>
          </>
        ) : (
          <>
            <Database className="w-5 h-5" />
            <span>Probar Conexión</span>
          </>
        )}
      </motion.button>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-6 p-4 rounded-2xl border ${
            result.success
              ? 'bg-green-500/20 border-green-500/30'
              : 'bg-red-500/20 border-red-500/30'
          }`}
        >
          <div className="flex items-start gap-3">
            {result.success ? (
              <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
            ) : (
              <XCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
            )}
            <div className="flex-1">
              <h3
                className={`font-bold text-lg mb-2 ${
                  result.success ? 'text-green-300' : 'text-red-300'
                }`}
              >
                {result.message}
              </h3>

              {result.error && (
                <div className="mt-3 p-3 bg-black/20 rounded-lg">
                  <div className="flex items-center gap-2 text-red-300 mb-2">
                    <AlertCircle className="w-4 h-4" />
                    <span className="font-medium text-sm">Error:</span>
                  </div>
                  <p className="text-white/80 text-sm font-mono">{result.error}</p>
                  {result.code && (
                    <p className="text-white/60 text-xs mt-1">Código: {result.code}</p>
                  )}
                </div>
              )}

              {result.success && result.data && (
                <div className="mt-3 space-y-2">
                  <div className="p-3 bg-black/20 rounded-lg">
                    <p className="text-white/90 text-sm">
                      <span className="font-medium">Estado:</span> Conectado
                    </p>
                    {result.data.url && (
                      <p className="text-white/70 text-xs mt-1 break-all">
                        <span className="font-medium">URL:</span> {result.data.url}
                      </p>
                    )}
                    {result.data.rlsWarning && (
                      <div className="mt-2 p-2 bg-yellow-500/20 border border-yellow-500/30 rounded">
                        <p className="text-yellow-300 text-xs">
                          ⚠️ RLS puede estar bloqueando consultas. Verifica las políticas de seguridad.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {result.info && (
                <div className="mt-3 p-3 bg-black/20 rounded-lg">
                  <p className="text-white/90 text-sm font-medium mb-2">Información adicional:</p>
                  <pre className="text-white/70 text-xs overflow-auto">
                    {JSON.stringify(result.info, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
        <h4 className="text-white font-bold mb-2 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          Estado de Variables de Entorno:
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            {import.meta.env.VITE_SUPABASE_URL ? (
              <>
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="text-white/80">VITE_SUPABASE_URL: Configurada</span>
                <span className="text-white/50 text-xs ml-2">
                  ({import.meta.env.VITE_SUPABASE_URL.substring(0, 30)}...)
                </span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-red-400" />
                <span className="text-white/80">VITE_SUPABASE_URL: No configurada</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            {import.meta.env.VITE_SUPABASE_ANON_KEY ? (
              <>
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="text-white/80">VITE_SUPABASE_ANON_KEY: Configurada</span>
                <span className="text-white/50 text-xs ml-2">
                  ({import.meta.env.VITE_SUPABASE_ANON_KEY.substring(0, 30)}...)
                </span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-red-400" />
                <span className="text-white/80">VITE_SUPABASE_ANON_KEY: No configurada</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
        <h4 className="text-white font-bold mb-2 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          Instrucciones:
        </h4>
        <ol className="text-white/70 text-sm space-y-1 list-decimal list-inside">
          <li>Crea un archivo <code className="bg-black/30 px-1 rounded">.env</code> en la raíz del proyecto</li>
          <li>Agrega tus credenciales de Supabase:
            <pre className="mt-1 p-2 bg-black/30 rounded text-xs overflow-x-auto">
{`VITE_SUPABASE_URL=tu_url_aqui
VITE_SUPABASE_ANON_KEY=tu_key_aqui`}
            </pre>
          </li>
          <li>Reinicia el servidor de desarrollo después de crear el archivo .env</li>
          <li>Las credenciales las encuentras en: Supabase Dashboard → Settings → API</li>
        </ol>
      </div>
    </motion.div>
  )
}

export default SupabaseConnectionTest

