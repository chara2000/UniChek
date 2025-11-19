import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, User, Mail, GraduationCap, Hash, PlusCircle, Trash2, Pencil } from 'lucide-react'
import { useApp } from '../context/AppContext'

const StudentsSection = () => {
  const { students, addStudent, updateStudent, deleteStudent } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterProgram, setFilterProgram] = useState('')
  const [filterDocType, setFilterDocType] = useState('')
  const [formData, setFormData] = useState({
    id: null,
    documentType: 'CC',
    documentNumber: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    program: ''
  })
  const [isEditing, setIsEditing] = useState(false)

  const programs = useMemo(() => {
    const uniquePrograms = [...new Set(students.map(s => s.program))]
    return uniquePrograms.sort()
  }, [students])

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchesSearch = 
        student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.documentNumber.includes(searchTerm)
      
      const matchesProgram = !filterProgram || student.program === filterProgram
      const matchesDocType = !filterDocType || student.documentType === filterDocType

      return matchesSearch && matchesProgram && matchesDocType
    })
  }, [students, searchTerm, filterProgram, filterDocType])

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-3xl p-6 shadow-2xl border border-white/20"
      >
        <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <User className="w-6 h-6" />
            Base de Estudiantes
          </h2>
          <motion.button
            whileHover={{ scale: 1.05, rotateY: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setIsEditing(false)
              setFormData({
                id: null,
                documentType: 'CC',
                documentNumber: '',
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                program: ''
              })
            }}
            className="px-4 py-2 bg-gradient-to-r from-primary-orange to-primary-orange-light rounded-xl text-white font-semibold flex items-center gap-2 shadow-lg"
         >
            <PlusCircle className="w-5 h-5" />
            {isEditing ? 'Nuevo Estudiante' : 'Crear Estudiante'}
          </motion.button>
        </div>

        {/* Formulario de creación / edición */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="space-y-3">
            <div>
              <label className="block text-white/80 mb-1 text-sm">Tipo de Documento</label>
              <select
                value={formData.documentType}
                onChange={(e) => setFormData({ ...formData, documentType: e.target.value })}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
              >
                <option value="CC">CC - Cédula de Ciudadanía</option>
                <option value="TI">TI - Tarjeta de Identidad</option>
                <option value="CE">CE - Cédula de Extranjería</option>
                <option value="PAS">PAS - Pasaporte</option>
              </select>
            </div>
            <div>
              <label className="block text-white/80 mb-1 text-sm">Número de Documento</label>
              <input
                type="text"
                value={formData.documentNumber}
                onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white text-sm placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                placeholder="1234567890"
              />
            </div>
            <div>
              <label className="block text-white/80 mb-1 text-sm">Programa</label>
              <input
                type="text"
                value={formData.program}
                onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white text-sm placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                placeholder="Ingeniería de Sistemas"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-white/80 mb-1 text-sm">Nombres</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white text-sm placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                  placeholder="Juan"
                />
              </div>
              <div>
                <label className="block text-white/80 mb-1 text-sm">Apellidos</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white text-sm placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                  placeholder="Pérez"
                />
              </div>
            </div>
            <div>
              <label className="block text-white/80 mb-1 text-sm">Correo</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white text-sm placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                placeholder="correo@ejemplo.com"
              />
            </div>
            <div>
              <label className="block text-white/80 mb-1 text-sm">Teléfono</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white text-sm placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
                placeholder="3001234567"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={async () => {
              const payload = {
                documentType: formData.documentType,
                documentNumber: formData.documentNumber,
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone,
                program: formData.program
              }

              if (isEditing && formData.id) {
                await updateStudent(formData.id, payload)
              } else {
                await addStudent(payload)
              }

              setIsEditing(false)
              setFormData({
                id: null,
                documentType: 'CC',
                documentNumber: '',
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                program: ''
              })
            }}
            className="px-6 py-3 bg-gradient-to-r from-primary-orange to-primary-orange-light rounded-xl text-white font-bold shadow-xl"
          >
            {isEditing ? 'Guardar Cambios' : 'Registrar Estudiante'}
          </motion.button>
          {isEditing && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsEditing(false)
                setFormData({
                  id: null,
                  documentType: 'CC',
                  documentNumber: '',
                  firstName: '',
                  lastName: '',
                  email: '',
                  phone: '',
                  program: ''
                })
              }}
              className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-white font-medium"
            >
              Cancelar edición
            </motion.button>
          )}
        </div>

        {/* Filters */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre o documento..."
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
            />
          </div>

          <select
            value={filterProgram}
            onChange={(e) => setFilterProgram(e.target.value)}
            className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
          >
            <option value="">Todos los programas</option>
            {programs.map(program => (
              <option key={program} value={program}>{program}</option>
            ))}
          </select>

          <select
            value={filterDocType}
            onChange={(e) => setFilterDocType(e.target.value)}
            className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary-orange backdrop-blur-sm"
          >
            <option value="">Todos los tipos</option>
            <option value="CC">CC - Cédula de Ciudadanía</option>
            <option value="TI">TI - Tarjeta de Identidad</option>
            <option value="CE">CE - Cédula de Extranjería</option>
            <option value="PAS">PAS - Pasaporte</option>
          </select>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-white/70 text-sm">
            Mostrando {filteredStudents.length} de {students.length} estudiantes
          </p>
        </div>

        {/* Students Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map((student, index) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 50, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, rotateY: 5, z: 20 }}
              className="glass rounded-2xl p-5 border border-white/10 hover:border-white/20 transition-all transform-3d"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-unicom-light-blue to-unicom-blue rounded-2xl flex items-center justify-center shadow-xl">
                  <User className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1">
                    {student.firstName} {student.lastName}
                  </h3>
                  <div className="flex items-center gap-2 text-white/70 text-sm mb-1">
                    <Hash className="w-4 h-4" />
                    <span>{student.documentType} {student.documentNumber}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{student.email}</span>
                </div>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <GraduationCap className="w-4 h-4" />
                  <span>{student.program}</span>
                </div>
                <div className="flex gap-2 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setIsEditing(true)
                      setFormData({
                        id: student.id,
                        documentType: student.documentType,
                        documentNumber: student.documentNumber,
                        firstName: student.firstName,
                        lastName: student.lastName,
                        email: student.email,
                        phone: student.phone || '',
                        program: student.program || ''
                      })
                    }}
                    className="flex-1 px-3 py-2 bg-unicom-blue/40 border border-unicom-blue/60 rounded-lg text-white text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <Pencil className="w-3 h-3" />
                    Editar
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteStudent(student.id)}
                    className="px-3 py-2 bg-red-500/30 border border-red-500/60 rounded-lg text-red-100 text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    Eliminar
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <p className="text-white/60 text-center py-12">
            No se encontraron estudiantes con los filtros aplicados
          </p>
        )}
      </motion.div>
    </div>
  )
}

export default StudentsSection

