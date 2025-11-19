import React from 'react'
import { AppProvider } from './context/AppContext'
import Router from './router/Router'

function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  )
}

export default App

