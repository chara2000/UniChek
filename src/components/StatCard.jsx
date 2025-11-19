import React from 'react'
import { motion } from 'framer-motion'

const StatCard = ({ icon: Icon, title, value, color, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -45 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.6, delay, type: 'spring' }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        z: 30,
        transition: { duration: 0.3 }
      }}
      className="glass-strong rounded-3xl p-6 shadow-2xl border border-white/20 transform-3d perspective-1000"
    >
      <div className="flex items-center justify-between mb-4">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center shadow-xl`}
        >
          <Icon className="w-7 h-7 text-white" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl"></div>
      </div>
      <h3 className="text-white/80 text-sm font-medium mb-2">{title}</h3>
      <motion.p
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.3, type: 'spring' }}
        className="text-3xl font-bold text-white"
      >
        {value}
      </motion.p>
    </motion.div>
  )
}

export default StatCard

