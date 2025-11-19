import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Download, Power, Trash2, QrCode } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { generateQRCode, downloadQRCode } from '../utils/qr'

const ListManagement = () => {
  const { lists, addList, toggleListActive, deleteList, getAttendancesByList, addNotification } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    responsible: '',
    purpose: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    addList({
      ...formData
    })

    setFormData({
      name: '',
      responsible: '',
      purpose: ''
    })
    setShowForm(false)
  }

  const handleDownloadQR = async (list) => {
    try {
      const qrDataURL = await generateQRCode(
        `${window.location.origin}/student?lista=${list.id}&pin=${list.qrCode}`,
        300
      )
      downloadQRCode(qrDataURL, `qr_${list.name}_${list.qrCode}.png`)
      addNotification({
        message: 'Código QR descargado',
        type: 'success'
      })
    } catch (error) {
      addNotification({
        message: 'Error al generar QR',
        type: 'error'
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Create Button */}
      <motion.button
        whileHover={{ scale: 1.05, rotateY: 5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowForm(!showForm)}
        className="w-full md:w-auto px-6 py-4 bg-gradient-to-r from-primary-orange to-primary-orange-light rounded-2xl text-white font-bold shadow-2xl transform-3d flex items-center gap-2"
      >
        <Plus className="w-5 h-5" />
        <span>Crear Nueva Lista</span>
      </motion.button>

      {/* Create Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -50, rotateX: -30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -50, rotateX: 30 }}
            className="glass-strong rounded-3xl p-6 shadow-2xl border border-white/20 transform-3d"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Nueva Lista de Asistencia</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-white/80 mb-2 font-medium">Nombre de la Lista</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                  placeholder="Clase de Programación"
                  required
                />
              </div>

              <div>
                <label className="block text-white/80 mb-2 font-medium">Responsable</label>
                <input
                  type="text"
                  value={formData.responsible}
                  onChange={(e) => setFormData({ ...formData, responsible: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                  placeholder="Prof. María García"
                  required
                />
              </div>

              <div>
                <label className="block text-white/80 mb-2 font-medium">Motivo</label>
                <input
                  type="text"
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                  placeholder="Clase Regular"
                  required
                />
              </div>

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-primary-orange to-primary-orange-light rounded-xl text-white font-bold shadow-xl"
                >
                  Crear Lista
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-white font-medium hover:bg-white/20"
                >
                  Cancelar
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lists Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lists.map((list, index) => {
          const attendances = getAttendancesByList(list.id)
          return (
            <motion.div
              key={list.id}
              initial={{ opacity: 0, y: 50, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5, z: 20 }}
              className={`glass-strong rounded-3xl p-6 shadow-2xl border transform-3d ${
                list.active
                  ? 'border-unicom-lime/50 bg-gradient-to-br from-unicom-lime/10 to-unicom-yellow/10'
                  : 'border-white/20'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">{list.name}</h3>
                  <p className="text-white/70 text-sm">{list.responsible}</p>
                  <p className="text-white/60 text-xs">{list.purpose}</p>
                </div>
                {list.active && (
                  <span className="px-3 py-1 bg-green-500/30 border border-green-500/50 rounded-lg text-green-200 text-xs font-bold">
                    ACTIVA
                  </span>
                )}
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <QrCode className="w-4 h-4" />
                  <span>PIN: {list.qrCode}</span>
                </div>
                <div className="text-white/70 text-sm">
                  Asistencias: {attendances.length}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <motion.button
                  whileHover={{ scale: 1.1, rotateZ: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleDownloadQR(list)}
                  className="flex-1 px-3 py-2 bg-unicom-blue/30 border border-unicom-blue/50 rounded-lg text-white text-sm font-medium hover:bg-unicom-blue/40"
                >
                  <Download className="w-4 h-4 inline mr-1" />
                  QR
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1, rotateZ: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleListActive(list.id)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium ${
                    list.active
                      ? 'bg-yellow-500/30 border border-yellow-500/50 text-yellow-200'
                      : 'bg-green-500/30 border border-green-500/50 text-green-200'
                  }`}
                >
                  <Power className="w-4 h-4 inline mr-1" />
                  {list.active ? 'Desactivar' : 'Activar'}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1, rotateZ: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deleteList(list.id)}
                  className="px-3 py-2 bg-red-500/30 border border-red-500/50 rounded-lg text-red-200 text-sm font-medium hover:bg-red-500/40"
                >
                  <Trash2 className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )
        })}
      </div>

      {lists.length === 0 && (
        <p className="text-white/60 text-center py-12">
          No hay listas creadas. Crea una nueva lista para comenzar.
        </p>
      )}
    </div>
  )
}

export default ListManagement

