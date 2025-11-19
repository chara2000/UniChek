import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, LogOut, CheckCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import NotificationPanel from './NotificationPanel'

const Header = () => {
  const { role, logout, notifications } = useApp()
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: 'spring' }}
      className="glass-strong backdrop-blur-xl border-b border-white/20 shadow-2xl"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05, rotateY: 5 }}
          className="flex items-center gap-3"
        >
          <motion.div
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="relative"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-primary-orange to-primary-orange-light rounded-2xl flex items-center justify-center shadow-2xl transform-3d">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary-orange-light to-primary-orange rounded-2xl opacity-50 blur-xl animate-pulse3d"></div>
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-orange to-primary-orange-light bg-clip-text text-transparent">
              UniCheck
            </h1>
            <p className="text-xs text-unicom-blue font-medium">UNICOMFACAUCA</p>
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          {role === 'admin' && (
            <motion.button
              whileHover={{ scale: 1.1, rotateZ: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all"
            >
              <Bell className="w-5 h-5 text-white" />
              {notifications.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold text-white"
                >
                  {notifications.length}
                </motion.span>
              )}
            </motion.button>
          )}

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-white rounded-xl transition-all border border-red-500/30"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-medium">Salir</span>
          </motion.button>
        </div>
      </div>

      {/* Notification Panel */}
      {showNotifications && (
        <NotificationPanel onClose={() => setShowNotifications(false)} />
      )}
    </motion.header>
  )
}

export default Header

