import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import Header from '../components/Header'
import AttendanceForm from '../components/AttendanceForm'
import RegisterForm from '../components/RegisterForm'
import { ClipboardList, UserPlus } from 'lucide-react'

const StudentDashboard = () => {
  const { getActiveList } = useApp()
  const [currentView, setCurrentView] = useState('attendance')
  const activeList = getActiveList()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-orange via-primary-orange-light to-primary-orange-lighter">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Active List Banner */}
        {activeList && (
          <motion.div
            initial={{ opacity: 0, y: -50, rotateX: -30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="mb-8 glass-strong rounded-3xl p-6 shadow-2xl border border-unicom-lime/30 bg-gradient-to-r from-unicom-lime/20 to-unicom-yellow/20 transform-3d"
          >
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 bg-unicom-lime rounded-2xl flex items-center justify-center shadow-xl"
              >
                <ClipboardList className="w-8 h-8 text-unicom-blue" />
              </motion.div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white mb-1">{activeList.name}</h2>
                <p className="text-white/80">Responsable: {activeList.responsible}</p>
                <p className="text-white/70 text-sm">Motivo: {activeList.purpose}</p>
              </div>
              <div className="px-4 py-2 bg-green-500/30 rounded-xl border border-green-500/50">
                <span className="text-green-200 font-bold">ACTIVA</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-4 mb-8 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, rotateY: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentView('attendance')}
            className={`px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transform-3d transition-all ${
              currentView === 'attendance'
                ? 'bg-gradient-to-r from-primary-orange to-primary-orange-light text-white'
                : 'glass text-white/80 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5" />
              <span>Tomar Asistencia</span>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, rotateY: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentView('register')}
            className={`px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transform-3d transition-all ${
              currentView === 'register'
                ? 'bg-gradient-to-r from-primary-orange to-primary-orange-light text-white'
                : 'glass text-white/80 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <UserPlus className="w-5 h-5" />
              <span>Registro Nuevo</span>
            </div>
          </motion.button>
        </motion.div>

        {/* Content */}
        <motion.div
          key={currentView}
          initial={{ opacity: 0, rotateY: 90 }}
          animate={{ opacity: 1, rotateY: 0 }}
          exit={{ opacity: 0, rotateY: -90 }}
          transition={{ duration: 0.5 }}
          className="transform-3d"
        >
          {currentView === 'attendance' ? (
            <AttendanceForm activeList={activeList} />
          ) : (
            <RegisterForm />
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default StudentDashboard

