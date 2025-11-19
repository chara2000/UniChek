import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, User, Lock, ArrowRight, QrCode, UserCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'

const LoginPage = () => {
  const { login, setStudentRole } = useApp()
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleAdminLogin = (e) => {
    e.preventDefault()
    login(username, password)
  }

  const handleStudentAccess = () => {
    setStudentRole()
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-primary-orange via-primary-orange-light to-primary-orange-lighter">
      {/* Background animated elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 perspective-2000">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -45 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="w-full max-w-6xl transform-3d"
        >
          {!showAdminLogin ? (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Logo Section */}
              <motion.div
                initial={{ opacity: 0, x: -100, rotateY: -30 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="flex flex-col items-center justify-center text-center transform-3d"
              >
                <motion.div
                  animate={{ 
                    rotateY: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    rotateY: { duration: 20, repeat: Infinity, ease: 'linear' },
                    scale: { duration: 2, repeat: Infinity }
                  }}
                  className="relative mb-8"
                >
                  <div className="w-32 h-32 bg-gradient-to-br from-primary-orange to-primary-orange-light rounded-3xl flex items-center justify-center shadow-2xl transform-3d">
                    <CheckCircle2 className="w-16 h-16 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-orange-light to-primary-orange rounded-3xl opacity-50 blur-2xl animate-pulse3d"></div>
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent"
                >
                  UniCheck
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-xl text-white/90 font-medium mb-2"
                >
                  UNICOMFACAUCA
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-white/70"
                >
                  Sistema de Control de Asistencia
                </motion.p>
              </motion.div>

              {/* Options Section */}
              <motion.div
                initial={{ opacity: 0, x: 100, rotateY: 30 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="flex flex-col gap-6 transform-3d"
              >
                {/* Presencial Option */}
                <motion.button
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 5,
                    z: 20,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStudentAccess}
                  className="glass-strong rounded-3xl p-8 shadow-2xl border border-white/20 text-left transform-3d group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-16 h-16 bg-gradient-to-br from-unicom-lime to-unicom-yellow rounded-2xl flex items-center justify-center shadow-xl"
                    >
                      <UserCircle className="w-8 h-8 text-unicom-blue" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">Ingresar Presencial</h3>
                      <p className="text-white/70 text-sm">Firma desde el dispositivo</p>
                    </div>
                  </div>
                  <motion.div
                    initial={{ x: 0 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center text-white/80 group-hover:text-white"
                  >
                    <span className="font-medium">Continuar</span>
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </motion.div>
                </motion.button>

                {/* QR Option */}
                <motion.button
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 5,
                    z: 20,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStudentAccess}
                  className="glass-strong rounded-3xl p-8 shadow-2xl border border-white/20 text-left transform-3d group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-16 h-16 bg-gradient-to-br from-unicom-light-blue to-unicom-blue rounded-2xl flex items-center justify-center shadow-xl"
                    >
                      <QrCode className="w-8 h-8 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">Firmar con QR</h3>
                      <p className="text-white/70 text-sm">Escanea el código QR del profesor</p>
                    </div>
                  </div>
                  <motion.div
                    initial={{ x: 0 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center text-white/80 group-hover:text-white"
                  >
                    <span className="font-medium">Continuar</span>
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </motion.div>
                </motion.button>

                {/* Admin Login */}
                <motion.button
                  whileHover={{ scale: 1.02, rotateY: 2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowAdminLogin(true)}
                  className="glass rounded-2xl p-4 shadow-xl border border-white/10 text-center transform-3d"
                >
                  <div className="flex items-center justify-center gap-2 text-white/80">
                    <User className="w-5 h-5" />
                    <span className="font-medium">Acceso Administrador</span>
                  </div>
                </motion.button>
              </motion.div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, rotateY: 180 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-md mx-auto transform-3d"
            >
              <div className="glass-strong rounded-3xl p-8 shadow-2xl border border-white/20">
                <motion.button
                  whileHover={{ rotate: -90, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowAdminLogin(false)}
                  className="mb-6 p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <ArrowRight className="w-5 h-5 text-white rotate-180" />
                </motion.button>

                <h2 className="text-3xl font-bold text-white mb-8 text-center">
                  Acceso Administrador
                </h2>

                <form onSubmit={handleAdminLogin} className="space-y-6">
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      Usuario
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent backdrop-blur-sm"
                        placeholder="admin"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      Contraseña
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent backdrop-blur-sm"
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-primary-orange to-primary-orange-light rounded-xl text-white font-bold text-lg shadow-2xl transform-3d"
                  >
                    Ingresar
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default LoginPage

