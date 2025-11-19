import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [students, setStudents] = useState([])
  const [lists, setLists] = useState([])
  const [attendances, setAttendances] = useState([])
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [initialized, setInitialized] = useState(false)

  // Inicializar sesión de Supabase
  useEffect(() => {
    // Restaurar sesión desde localStorage para mantener al usuario conectado
    try {
      const storedUser = localStorage.getItem('unicheck_user')
      const storedRole = localStorage.getItem('unicheck_role')

      if (storedUser && storedRole) {
        setUser(JSON.parse(storedUser))
        setRole(storedRole)
      }
    } catch (error) {
      console.error('Error al restaurar sesión:', error)
    } finally {
      setLoading(false)
      setInitialized(true)
    }
  }, [])

  // Cargar perfil del usuario
  const loadUserProfile = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) throw error

      if (data) {
        setRole(data.role)
      }
    } catch (error) {
      console.error('Error al cargar perfil:', error)
    }
  }

  // Cargar estudiantes
  useEffect(() => {
    if (!initialized) return

    const loadStudents = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('role', 'student')
          .order('created_at', { ascending: false })

        if (error) throw error

        if (data) {
          const formatted = data.map(s => ({
            id: s.id,
            documentType: s.document_type,
            documentNumber: s.document_number,
            firstName: s.first_name,
            lastName: s.last_name,
            email: s.email,
            phone: s.phone,
            program: s.program
          }))
          setStudents(formatted)
        }
      } catch (error) {
        console.error('Error al cargar estudiantes:', error)
        // Fallback a datos locales si hay error
        setStudents([])
      }
    }

    if (role === 'admin') {
      loadStudents()
    }
  }, [role, initialized])

  // Cargar listas de asistencia
  useEffect(() => {
    if (!initialized) return

    const loadLists = async () => {
      try {
        const { data, error } = await supabase
          .from('attendance_lists')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) throw error

        if (data) {
          const formatted = data.map(l => ({
            id: l.id,
            name: l.name,
            responsible: l.responsible,
            purpose: l.purpose,
            qrCode: l.qr_code,
            active: l.active,
            createdBy: l.created_by,
            createdAt: l.created_at,
            updatedAt: l.updated_at
          }))
          setLists(formatted)
        }
      } catch (error) {
        console.error('Error al cargar listas:', error)
        setLists([])
      }
    }

    loadLists()

    // Suscripción en tiempo real para listas
    const channel = supabase
      .channel('attendance_lists_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'attendance_lists'
        },
        () => {
          loadLists()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [initialized])

  // Cargar asistencias
  useEffect(() => {
    if (!initialized) return

    const loadAttendances = async () => {
      try {
        let query = supabase
          .from('attendance_records')
          .select(`
            *,
            profiles:student_id (
              first_name,
              last_name,
              document_type,
              document_number,
              email,
              program
            ),
            attendance_lists:list_id (
              name
            )
          `)
          .order('created_at', { ascending: false })

        // Si no es admin, solo ver sus propias asistencias
        if (role !== 'admin' && user?.id) {
          query = query.eq('student_id', user.id)
        }

        const { data, error } = await query

        if (error) throw error

        if (data) {
          const formatted = data.map(a => ({
            id: a.id,
            listId: a.list_id,
            listName: a.attendance_lists?.name || '',
            studentId: a.student_id,
            studentName: a.profiles 
              ? `${a.profiles.first_name} ${a.profiles.last_name}`
              : '',
            documentType: a.profiles?.document_type || '',
            documentNumber: a.profiles?.document_number || '',
            email: a.profiles?.email || '',
            program: a.profiles?.program || '',
            signature: a.signature,
            method: a.method,
            date: a.date,
            time: a.time,
            createdAt: a.created_at
          }))
          setAttendances(formatted)
        }
      } catch (error) {
        console.error('Error al cargar asistencias:', error)
        setAttendances([])
      }
    }

    loadAttendances()

    // Suscripción en tiempo real para asistencias
    const channel = supabase
      .channel('attendance_records_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'attendance_records'
        },
        () => {
          loadAttendances()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [role, user, initialized])

  // Cargar notificaciones
  useEffect(() => {
    if (!initialized || !user?.id) return

    const loadNotifications = async () => {
      try {
        const { data, error } = await supabase
          .from('notifications')
          .select('*')
          .eq('user_id', user.id)
          .eq('read', false)
          .order('created_at', { ascending: false })
          .limit(10)

        if (error) throw error

        if (data) {
          const formatted = data.map(n => ({
            id: n.id,
            message: n.message,
            type: n.type,
            read: n.read,
            timestamp: n.created_at
          }))
          setNotifications(formatted)
        }
      } catch (error) {
        console.error('Error al cargar notificaciones:', error)
      }
    }

    loadNotifications()

    // Suscripción en tiempo real para notificaciones
    const channel = supabase
      .channel('notifications_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${user.id}`
        },
        () => {
          loadNotifications()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user, initialized])

  // Login con Supabase
  const login = async (username, password) => {
    try {
      // Validar que los campos no estén vacíos
      if (!username || !password) {
        addNotification({
          message: 'Por favor ingresa email y contraseña',
          type: 'error'
        })
        return false
      }

      // Buscar usuario por email en profiles
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', username)
        .maybeSingle()

      // Si hay error de permisos, intentar autenticación directa
      if (profileError && (profileError.code === '42501' || profileError.message.includes('policy'))) {
        console.warn('Error de políticas RLS, intentando autenticación directa')
        
        // Para estudiantes, permitir acceso sin verificación de perfil
        if (username.includes('@') && !username.includes('admin')) {
          setUser({ id: 'temp-student', email: username, role: 'student' })
          setRole('student')
          addNotification({
            message: 'Acceso de estudiante concedido',
            type: 'success'
          })
          return true
        }
        
        // Para admin, intentar con Supabase Auth
        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
          email: username,
          password: password
        })

        if (authError) {
          addNotification({
            message: 'Credenciales de administrador incorrectas',
            type: 'error'
          })
          return false
        }

        if (authData.user) {
          setUser(authData.user)
          setRole('admin')
          localStorage.setItem('unicheck_user', JSON.stringify(authData.user))
          localStorage.setItem('unicheck_role', 'admin')
          addNotification({
            message: 'Bienvenido Administrador',
            type: 'success'
          })
          return true
        }
      }

      if (!profile) {
        // Si no existe el perfil, crear uno automáticamente para estudiantes
        if (!username.includes('admin')) {
          const { data: newProfile, error: createError } = await supabase
            .from('profiles')
            .insert({
              email: username,
              first_name: 'Estudiante',
              last_name: 'Nuevo',
              document_type: 'TI',
              document_number: 'TEMP-' + Date.now(),
              role: 'student'
            })
            .select()
            .maybeSingle()

          if (!createError && newProfile) {
            setUser(newProfile)
            setRole('student')
            localStorage.setItem('unicheck_user', JSON.stringify(newProfile))
            localStorage.setItem('unicheck_role', 'student')
            addNotification({
              message: 'Perfil de estudiante creado',
              type: 'success'
            })
            return true
          }
        }

        addNotification({
          message: 'Usuario no encontrado',
          type: 'error'
        })
        return false
      }

      // Si es admin, intentar autenticación con Supabase Auth
      if (profile.role === 'admin') {
        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
          email: username,
          password: password
        })

        if (authError) {
          addNotification({
            message: 'Contraseña de administrador incorrecta',
            type: 'error'
          })
          return false
        }

        if (authData.user) {
          setUser(authData.user)
          setRole('admin')
          addNotification({
            message: 'Bienvenido Administrador',
            type: 'success'
          })
          return true
        }
      }

      // Para estudiantes, permitir acceso sin contraseña temporalmente
      if (profile.role === 'student') {
        setUser(profile)
        setRole('student')
        localStorage.setItem('unicheck_user', JSON.stringify(profile))
        localStorage.setItem('unicheck_role', 'student')
        addNotification({
          message: 'Bienvenido Estudiante',
          type: 'success'
        })
        return true
      }

      return false
    } catch (error) {
      console.error('Error en login:', error)
      addNotification({
        message: error.message || 'Error al iniciar sesión',
        type: 'error'
      })
      return false
    }
  }

  // Logout
  const logout = async () => {
    try {
      await supabase.auth.signOut()
      setUser(null)
      setRole(null)
      setStudents([])
      setLists([])
      setAttendances([])
      setNotifications([])
      localStorage.removeItem('unicheck_user')
      localStorage.removeItem('unicheck_role')
      addNotification({
        message: 'Sesión cerrada',
        type: 'info'
      })
    } catch (error) {
      console.error('Error en logout:', error)
    }
  }

  // Set student role (para acceso sin login)
  const setStudentRole = () => {
    const tempUser = { role: 'student' }
    setRole('student')
    setUser(tempUser)
    localStorage.setItem('unicheck_user', JSON.stringify(tempUser))
    localStorage.setItem('unicheck_role', 'student')
    addNotification({
      message: 'Bienvenido Estudiante',
      type: 'success'
    })
  }

  // Agregar estudiante
  const addStudent = async (studentData) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .insert({
          document_type: studentData.documentType,
          document_number: studentData.documentNumber,
          first_name: studentData.firstName,
          last_name: studentData.lastName,
          email: studentData.email,
          phone: studentData.phone || null,
          program: studentData.program,
          role: 'student'
        })
        .select()
        .single()

      if (error) throw error

      const newStudent = {
        id: data.id,
        documentType: data.document_type,
        documentNumber: data.document_number,
        firstName: data.first_name,
        lastName: data.last_name,
        email: data.email,
        phone: data.phone,
        program: data.program
      }

      setStudents([...students, newStudent])
      addNotification({
        message: 'Estudiante registrado exitosamente',
        type: 'success'
      })
      return newStudent
    } catch (error) {
      console.error('Error al agregar estudiante:', error)
      addNotification({
        message: error.message || 'Error al registrar estudiante',
        type: 'error'
      })
      throw error
    }
  }

  // Actualizar estudiante
  const updateStudent = async (studentId, updates) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({
          document_type: updates.documentType,
          document_number: updates.documentNumber,
          first_name: updates.firstName,
          last_name: updates.lastName,
          email: updates.email,
          phone: updates.phone || null,
          program: updates.program
        })
        .eq('id', studentId)
        .select()
        .single()

      if (error) throw error

      setStudents(prev => prev.map(s =>
        s.id === studentId
          ? {
              id: data.id,
              documentType: data.document_type,
              documentNumber: data.document_number,
              firstName: data.first_name,
              lastName: data.last_name,
              email: data.email,
              phone: data.phone,
              program: data.program
            }
          : s
      ))

      addNotification({
        message: 'Estudiante actualizado exitosamente',
        type: 'success'
      })
    } catch (error) {
      console.error('Error al actualizar estudiante:', error)
      addNotification({
        message: error.message || 'Error al actualizar estudiante',
        type: 'error'
      })
      throw error
    }
  }

  // Eliminar estudiante
  const deleteStudent = async (studentId) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', studentId)

      if (error) throw error

      setStudents(prev => prev.filter(s => s.id !== studentId))
      addNotification({
        message: 'Estudiante eliminado',
        type: 'info'
      })
    } catch (error) {
      console.error('Error al eliminar estudiante:', error)
      addNotification({
        message: error.message || 'Error al eliminar estudiante',
        type: 'error'
      })
      throw error
    }
  }

  // Buscar estudiante por documento
  const findStudentByDocument = (documentType, documentNumber) => {
    return students.find(
      s => s.documentType === documentType && s.documentNumber === documentNumber
    )
  }

  // Agregar lista
  const addList = async (listData) => {
    try {
      const { data, error } = await supabase
        .from('attendance_lists')
        .insert({
          name: listData.name,
          responsible: listData.responsible,
          purpose: listData.purpose,
          active: false,
          created_by: user?.id || null
        })
        .select()
        .single()

      if (error) throw error

      const newList = {
        id: data.id,
        name: data.name,
        responsible: data.responsible,
        purpose: data.purpose,
        qrCode: data.qr_code,
        active: data.active,
        createdBy: data.created_by,
        createdAt: data.created_at,
        updatedAt: data.updated_at
      }

      setLists([...lists, newList])
      addNotification({
        message: 'Lista creada exitosamente',
        type: 'success'
      })
      return newList
    } catch (error) {
      console.error('Error al agregar lista:', error)
      addNotification({
        message: error.message || 'Error al crear lista',
        type: 'error'
      })
      throw error
    }
  }

  // Toggle lista activa
  const toggleListActive = async (listId) => {
    try {
      const list = lists.find(l => l.id === listId)
      if (!list) return

      // Desactivar todas las demás listas si se activa esta
      if (!list.active) {
        const activeLists = lists.filter(l => l.active && l.id !== listId)
        for (const activeList of activeLists) {
          await supabase
            .from('attendance_lists')
            .update({ active: false })
            .eq('id', activeList.id)
        }
      }

      const { error } = await supabase
        .from('attendance_lists')
        .update({ active: !list.active })
        .eq('id', listId)

      if (error) throw error

      setLists(lists.map(l => {
        if (l.id === listId) {
          return { ...l, active: !l.active }
        }
        if (!list.active && l.active) {
          return { ...l, active: false }
        }
        return l
      }))

      addNotification({
        message: !list.active ? 'Lista activada' : 'Lista desactivada',
        type: 'info'
      })
    } catch (error) {
      console.error('Error al cambiar estado de lista:', error)
      addNotification({
        message: error.message || 'Error al cambiar estado',
        type: 'error'
      })
    }
  }

  // Eliminar lista
  const deleteList = async (listId) => {
    try {
      const { error } = await supabase
        .from('attendance_lists')
        .delete()
        .eq('id', listId)

      if (error) throw error

      setLists(lists.filter(l => l.id !== listId))
      addNotification({
        message: 'Lista eliminada',
        type: 'info'
      })
    } catch (error) {
      console.error('Error al eliminar lista:', error)
      addNotification({
        message: error.message || 'Error al eliminar lista',
        type: 'error'
      })
    }
  }

  // Obtener lista activa
  const getActiveList = () => {
    return lists.find(list => list.active)
  }

  // Agregar asistencia
  const addAttendance = async (attendanceData) => {
    try {
      const { data, error } = await supabase
        .from('attendance_records')
        .insert({
          list_id: attendanceData.listId,
          student_id: attendanceData.studentId,
          signature: attendanceData.signature,
          method: attendanceData.method || 'QR Móvil',
          date: attendanceData.date || new Date().toISOString().split('T')[0],
          time: attendanceData.time || new Date().toTimeString().split(' ')[0].substring(0, 5)
        })
        .select()
        .single()

      if (error) throw error

      const newAttendance = {
        id: data.id,
        listId: data.list_id,
        listName: attendanceData.listName,
        studentId: data.student_id,
        studentName: attendanceData.studentName,
        documentType: attendanceData.documentType,
        documentNumber: attendanceData.documentNumber,
        email: attendanceData.email,
        program: attendanceData.program,
        signature: data.signature,
        method: data.method,
        date: data.date,
        time: data.time,
        createdAt: data.created_at
      }

      setAttendances([newAttendance, ...attendances])
      addNotification({
        message: 'Asistencia registrada exitosamente',
        type: 'success'
      })
      return newAttendance
    } catch (error) {
      console.error('Error al agregar asistencia:', error)
      
      // Si es error de duplicado, dar mensaje específico
      if (error.code === '23505') {
        addNotification({
          message: 'Ya existe una asistencia para esta fecha',
          type: 'error'
        })
      } else {
        addNotification({
          message: error.message || 'Error al registrar asistencia',
          type: 'error'
        })
      }
      throw error
    }
  }

  // Eliminar asistencia (CRUD admin)
  const deleteAttendance = async (attendanceId) => {
    try {
      const { error } = await supabase
        .from('attendance_records')
        .delete()
        .eq('id', attendanceId)

      if (error) throw error

      setAttendances(attendances.filter(a => a.id !== attendanceId))
      addNotification({
        message: 'Asistencia eliminada',
        type: 'info'
      })
    } catch (error) {
      console.error('Error al eliminar asistencia:', error)
      addNotification({
        message: error.message || 'Error al eliminar asistencia',
        type: 'error'
      })
    }
  }

  // Obtener asistencias por lista
  const getAttendancesByList = (listId) => {
    return attendances.filter(a => a.listId === listId)
  }

  // Agregar notificación local (para UI)
  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      ...notification,
      timestamp: new Date().toISOString()
    }
    setNotifications(prev => [newNotification, ...prev].slice(0, 10))

    // Auto-eliminar después de 5 segundos
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotification.id))
    }, 5000)
  }

  // Eliminar notificación
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const value = {
    user,
    role,
    students,
    lists,
    attendances,
    notifications,
    loading,
    initialized,
    login,
    logout,
    setStudentRole,
    addStudent,
    updateStudent,
    deleteStudent,
    findStudentByDocument,
    addList,
    toggleListActive,
    deleteList,
    getActiveList,
    addAttendance,
    getAttendancesByList,
    addNotification,
    removeNotification
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
