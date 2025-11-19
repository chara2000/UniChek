import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Mail, User } from 'lucide-react'
import { useApp } from '../context/AppContext'
import SignatureCanvas from './SignatureCanvas'
import SuccessModal from './SuccessModal'

const AttendanceForm = ({ activeList }) => {
  const { findStudentByDocument, addAttendance, addNotification } = useApp()
  const [documentType, setDocumentType] = useState('CC')
  const [documentNumber, setDocumentNumber] = useState('')
  const [pin, setPin] = useState('')
  const [student, setStudent] = useState(null)
  const [signature, setSignature] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSearch = () => {
    if (!documentNumber.trim()) {
      addNotification({
        message: 'Ingresa un número de documento',
        type: 'error'
      })
      return
    }

    const foundStudent = findStudentByDocument(documentType, documentNumber)
    if (foundStudent) {
      setStudent(foundStudent)
      addNotification({
        message: 'Estudiante encontrado',
        type: 'success'
      })
    } else {
      setStudent(null)
      addNotification({
        message: 'Estudiante no encontrado',
        type: 'error'
      })
    }
  }

  const handleSubmit = () => {
    if (!student) {
      addNotification({
        message: 'Busca un estudiante primero',
        type: 'error'
      })
      return
    }

    if (!activeList) {
      addNotification({
        message: 'No hay lista activa',
        type: 'error'
      })
      return
    }

    if (pin !== activeList.qrCode) {
      addNotification({
        message: 'PIN incorrecto',
        type: 'error'
      })
      return
    }

    if (!signature) {
      addNotification({
        message: 'Debes firmar para confirmar',
        type: 'error'
      })
      return
    }

    // Registrar asistencia
    addAttendance({
      listId: activeList.id,
      listName: activeList.name,
      studentId: student.id,
      studentName: `${student.firstName} ${student.lastName}`,
      documentType: student.documentType,
      documentNumber: student.documentNumber,
      email: student.email,
      program: student.program,
      signature: signature,
      method: 'QR Móvil'
    })

    // Simular envío de correo
    setTimeout(() => {
      addNotification({
        message: `Correo enviado a ${student.email}`,
        type: 'success'
      })
    }, 500)

    setShowSuccess(true)
    
    // Reset form
    setTimeout(() => {
      setStudent(null)
      setDocumentNumber('')
      setPin('')
      setSignature('')
      setShowSuccess(false)
    }, 3000)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50, rotateX: -30 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-8 shadow-2xl border border-white/20 transform-3d"
      >
        <h2 className="text-3xl font-bold text-white mb-6 text-center">
          Tomar Asistencia
        </h2>

        {/* Search Section */}
        <div className="space-y-4 mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-white/80 mb-2 font-medium">
                Tipo de Documento
              </label>
              <select
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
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
              <div className="flex gap-2">
                <input
                  type="text"
                  value={documentNumber}
                  onChange={(e) => setDocumentNumber(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                  placeholder="1234567890"
                />
                <motion.button
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSearch}
                  className="px-6 py-3 bg-gradient-to-r from-primary-orange to-primary-orange-light rounded-xl text-white font-bold shadow-xl transform-3d"
                >
                  <Search className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>

          {activeList && (
            <div>
              <label className="block text-white/80 mb-2 font-medium">
                PIN de la Lista
              </label>
              <input
                type="text"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                placeholder={activeList.qrCode}
              />
            </div>
          )}
        </div>

        {/* Student Info */}
        <AnimatePresence>
          {student && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              className="mb-6 glass rounded-2xl p-6 border border-white/10"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-unicom-light-blue to-unicom-blue rounded-2xl flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {student.firstName} {student.lastName}
                  </h3>
                  <p className="text-white/70 text-sm">
                    {student.documentType} {student.documentNumber}
                  </p>
                  <p className="text-white/70 text-sm flex items-center gap-1 mt-1">
                    <Mail className="w-4 h-4" />
                    {student.email}
                  </p>
                  <p className="text-white/70 text-sm">{student.program}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Signature */}
        {student && activeList && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h3 className="text-xl font-bold text-white mb-4 text-center">
              Firma Digital
            </h3>
            <SignatureCanvas onSignatureChange={setSignature} />
          </motion.div>
        )}

        {/* Submit Button */}
        {student && activeList && signature && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            className="w-full py-4 bg-gradient-to-r from-primary-orange to-primary-orange-light rounded-xl text-white font-bold text-lg shadow-2xl transform-3d"
          >
            Confirmar Asistencia
          </motion.button>
        )}
      </motion.div>

      <AnimatePresence>
        {showSuccess && (
          <SuccessModal
            studentName={student?.firstName}
            onClose={() => setShowSuccess(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default AttendanceForm

