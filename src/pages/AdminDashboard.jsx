import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import { ClipboardList, FileText, Users, TrendingUp, Database, Trash2 } from 'lucide-react'
import ListManagement from '../components/ListManagement'
import ReportsSection from '../components/ReportsSection'
import StudentsSection from '../components/StudentsSection'
import SupabaseConnectionTest from '../components/SupabaseConnectionTest'

const AdminDashboard = () => {
  const { lists, attendances, students, deleteAttendance } = useApp()
  const [currentView, setCurrentView] = useState('dashboard')

  const stats = {
    totalLists: lists.length,
    totalAttendances: attendances.length,
    totalStudents: students.length,
    participationRate: students.length > 0 
      ? Math.round((attendances.length / (students.length * lists.length)) * 100) || 0
      : 0
  }

  const views = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'lists', label: 'Gestionar Listas', icon: ClipboardList },
    { id: 'reports', label: 'Reportes', icon: FileText },
    { id: 'students', label: 'Estudiantes', icon: Users },
    { id: 'supabase', label: 'Supabase', icon: Database }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-orange via-primary-orange-light to-primary-orange-lighter">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-3 mb-8 justify-center"
        >
          {views.map((view) => {
            const Icon = view.icon
            return (
              <motion.button
                key={view.id}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentView(view.id)}
                className={`px-6 py-3 rounded-2xl font-bold shadow-xl transform-3d transition-all flex items-center gap-2 ${
                  currentView === view.id
                    ? 'bg-gradient-to-r from-primary-orange to-primary-orange-light text-white'
                    : 'glass text-white/80 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{view.label}</span>
              </motion.button>
            )
          })}
        </motion.div>

        {/* Content */}
        {currentView === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon={ClipboardList}
                title="Total Listas"
                value={stats.totalLists}
                color="bg-gradient-to-br from-unicom-blue to-unicom-light-blue"
                delay={0}
              />
              <StatCard
                icon={FileText}
                title="Total Asistencias"
                value={stats.totalAttendances}
                color="bg-gradient-to-br from-unicom-lime to-unicom-yellow"
                delay={0.1}
              />
              <StatCard
                icon={Users}
                title="Total Estudiantes"
                value={stats.totalStudents}
                color="bg-gradient-to-br from-primary-orange to-primary-orange-light"
                delay={0.2}
              />
              <StatCard
                icon={TrendingUp}
                title="% Participación"
                value={`${stats.participationRate}%`}
                color="bg-gradient-to-br from-green-500 to-emerald-500"
                delay={0.3}
              />
            </div>

            {/* Recent Attendances */}
            <motion.div
              initial={{ opacity: 0, y: 50, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-strong rounded-3xl p-6 shadow-2xl border border-white/20 transform-3d"
            >
              <h2 className="text-2xl font-bold text-white mb-6">
                Últimas 10 Asistencias
              </h2>
              <div className="space-y-3">
                {attendances.slice(-10).reverse().map((attendance, index) => (
                  <motion.div
                    key={attendance.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="glass rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-white font-bold">{attendance.studentName}</p>
                        <p className="text-white/70 text-sm">
                          {attendance.listName} • {attendance.date} {attendance.time}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="text-white/60 text-xs">{attendance.method}</span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => deleteAttendance(attendance.id)}
                          className="px-3 py-1 bg-red-500/30 border border-red-500/60 rounded-lg text-red-100 text-xs font-semibold flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          Eliminar
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {attendances.length === 0 && (
                  <p className="text-white/60 text-center py-8">
                    No hay asistencias registradas
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}

        {currentView === 'lists' && <ListManagement />}
        {currentView === 'reports' && <ReportsSection />}
        {currentView === 'students' && <StudentsSection />}
        {currentView === 'supabase' && <SupabaseConnectionTest />}
      </div>
    </div>
  )
}

export default AdminDashboard

