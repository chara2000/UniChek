import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, Calendar } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { exportAttendancePDF } from '../utils/pdf'

const ReportsSection = () => {
  const { lists, getAttendancesByList, addNotification } = useApp()

  const handleExportPDF = (list) => {
    const attendances = getAttendancesByList(list.id)
    
    if (attendances.length === 0) {
      addNotification({
        message: 'No hay asistencias para exportar',
        type: 'error'
      })
      return
    }

    exportAttendancePDF(list, attendances)
    addNotification({
      message: 'PDF exportado exitosamente',
      type: 'success'
    })
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-3xl p-6 shadow-2xl border border-white/20"
      >
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <FileText className="w-6 h-6" />
          Reportes de Asistencia
        </h2>

        <div className="space-y-4">
          {lists.map((list, index) => {
            const attendances = getAttendancesByList(list.id)
            return (
              <motion.div
                key={list.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, rotateY: 2 }}
                className="glass rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all transform-3d"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{list.name}</h3>
                    <div className="flex flex-wrap gap-4 text-white/70 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{list.date}</span>
                      </div>
                      <div>
                        <span className="font-medium">Responsable:</span> {list.responsible}
                      </div>
                      <div>
                        <span className="font-medium">Asistencias:</span> {attendances.length}
                      </div>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotateZ: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleExportPDF(list)}
                    disabled={attendances.length === 0}
                    className={`px-6 py-3 rounded-xl font-bold shadow-xl flex items-center gap-2 ${
                      attendances.length > 0
                        ? 'bg-gradient-to-r from-primary-orange to-primary-orange-light text-white'
                        : 'bg-white/10 text-white/40 cursor-not-allowed'
                    }`}
                  >
                    <Download className="w-5 h-5" />
                    Exportar PDF
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {lists.length === 0 && (
          <p className="text-white/60 text-center py-12">
            No hay listas para generar reportes
          </p>
        )}
      </motion.div>
    </div>
  )
}

export default ReportsSection

