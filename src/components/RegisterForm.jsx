import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { UserPlus, Mail, Hash, GraduationCap } from 'lucide-react'
import { useApp } from '../context/AppContext'

const RegisterForm = () => {
  const { addStudent } = useApp()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    documentType: 'CC',
    documentNumber: '',
    email: '',
    program: ''
  })

  const { addNotification } = useApp()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validar email institucional
    if (!formData.email.endsWith('@unicomfacauca.edu.co')) {
      addNotification({
        message: 'El correo debe ser institucional (@unicomfacauca.edu.co)',
        type: 'error'
      })
      return
    }

    addStudent(formData)
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      documentType: 'CC',
      documentNumber: '',
      email: '',
      program: ''
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -30 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto glass-strong rounded-3xl p-8 shadow-2xl border border-white/20 transform-3d"
    >
      <div className="flex items-center gap-4 mb-6">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-16 h-16 bg-gradient-to-br from-unicom-light-blue to-unicom-blue rounded-2xl flex items-center justify-center shadow-xl"
        >
          <UserPlus className="w-8 h-8 text-white" />
        </motion.div>
        <h2 className="text-3xl font-bold text-white">Registro de Estudiante</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-white/80 mb-2 font-medium">
              Nombre
            </label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
              placeholder="Juan Carlos"
              required
            />
          </div>

          <div>
            <label className="block text-white/80 mb-2 font-medium">
              Apellido
            </label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
              placeholder="Rodríguez Pérez"
              required
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-white/80 mb-2 font-medium">
              Tipo de Documento
            </label>
            <select
              value={formData.documentType}
              onChange={(e) => setFormData({ ...formData, documentType: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
            >
              <option value="CC">CC - Cédula de Ciudadanía</option>
              <option value="TI">TI - Tarjeta de Identidad</option>
              <option value="CE">CE - Cédula de Extranjería</option>
              <option value="PAS">PAS - Pasaporte</option>
            </select>
          </div>

          <div>
            <label className="block text-white/80 mb-2 font-medium">
              Número de Documento
            </label>
            <input
              type="text"
              value={formData.documentNumber}
              onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
              placeholder="1234567890"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-white/80 mb-2 font-medium">
            Correo Institucional
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
            placeholder="nombre@unicomfacauca.edu.co"
            required
          />
        </div>

        <div>
          <label className="block text-white/80 mb-2 font-medium">
            Programa Académico
          </label>
          <input
            type="text"
            value={formData.program}
            onChange={(e) => setFormData({ ...formData, program: e.target.value })}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
            placeholder="Ingeniería de Sistemas"
            required
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05, rotateY: 5 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-primary-orange to-primary-orange-light rounded-xl text-white font-bold text-lg shadow-2xl transform-3d"
        >
          Registrar Estudiante
        </motion.button>
      </form>
    </motion.div>
  )
}

export default RegisterForm

