import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, XCircle, Info } from 'lucide-react'
import { useApp } from '../context/AppContext'

const NotificationPanel = ({ onClose }) => {
  const { notifications, removeNotification } = useApp()

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />
      default:
        return <Info className="w-5 h-5 text-blue-500" />
    }
  }

  const getBgColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-500/20 border-green-500/30'
      case 'error':
        return 'bg-red-500/20 border-red-500/30'
      case 'info':
        return 'bg-blue-500/20 border-blue-500/30'
      default:
        return 'bg-blue-500/20 border-blue-500/30'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, y: -20, rotateX: -15 }}
      className="absolute top-full right-4 mt-2 w-96 max-h-96 overflow-y-auto z-50 perspective-1000"
    >
      <div className="glass-strong rounded-2xl shadow-2xl border border-white/20 p-4 transform-3d">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Notificaciones</h3>
          <motion.button
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </motion.button>
        </div>

        <div className="space-y-2">
          <AnimatePresence>
            {notifications.length === 0 ? (
              <p className="text-white/60 text-center py-8">No hay notificaciones</p>
            ) : (
              notifications.map((notification) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: 50, rotateY: -15 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: 50, rotateY: -15 }}
                  whileHover={{ scale: 1.02, rotateY: 2 }}
                  className={`${getBgColor(notification.type)} rounded-xl p-3 border backdrop-blur-sm cursor-pointer transform-3d`}
                  onClick={() => removeNotification(notification.id)}
                >
                  <div className="flex items-start gap-3">
                    {getIcon(notification.type)}
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">
                        {notification.message}
                      </p>
                      <p className="text-white/60 text-xs mt-1">
                        {new Date(notification.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}

export default NotificationPanel

