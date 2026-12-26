import React, { useState } from 'react'
import Dashboard from './pages/Dashboard.jsx'
import Logs from './pages/Logs.jsx'
import SendNotification from './pages/SendNotification.jsx'
import Templates from './pages/Templates.jsx'

export default function App() {
  const [page, setPage] = useState('dashboard')

  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <nav style={{ padding: 12, borderBottom: '1px solid #ccc', display: 'flex', gap: 12 }}>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <button onClick={() => setPage('logs')}>Logs</button>
        <button onClick={() => setPage('send')}>Send Notification</button>
        <button onClick={() => setPage('templates')}>Templates</button>
      </nav>

      {page === 'dashboard' && <Dashboard />}
      {page === 'logs' && <Logs />}
      {page === 'send' && <SendNotification />}
      {page === 'templates' && <Templates />}
    </div>
  )
}