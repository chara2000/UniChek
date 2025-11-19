import React, { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import LoginPage from '../pages/LoginPage'
import StudentDashboard from '../pages/StudentDashboard'
import AdminDashboard from '../pages/AdminDashboard'

const Router = () => {
  const { role } = useApp()

  // Handle URL parameters for student QR access
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const listaId = urlParams.get('lista')
    const pin = urlParams.get('pin')
    
    if (listaId && pin && !role) {
      // Auto-set student role for QR access
      // This will be handled in StudentDashboard
    }
  }, [role])

  if (!role) {
    return <LoginPage />
  }

  if (role === 'admin') {
    return <AdminDashboard />
  }

  return <StudentDashboard />
}

export default Router

