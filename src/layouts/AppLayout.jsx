import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

export default function AppLayout() {
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) navigate('/login')
  }, [navigate])

  const linkStyles = ({ isActive }) => 
    `px-3 py-2 rounded-xl hover:bg-slate-100 ${isActive ? 'bg-slate-200' : ''}`

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">SAMA Enterprise RMS</h1>
          <nav className="flex gap-2 text-sm">
            <NavLink to="/dashboard" className={linkStyles}>Dashboard</NavLink>
            <NavLink to="/inventory" className={linkStyles}>Inventory</NavLink>
            <NavLink to="/purchases" className={linkStyles}>Purchases</NavLink>
            <NavLink to="/sales" className={linkStyles}>POS</NavLink>
            <NavLink to="/ledger" className={linkStyles}>Ledger</NavLink>
            <NavLink to="/profit-loss" className={linkStyles}>P&amp;L</NavLink>
            <NavLink to="/stock-alerts" className={linkStyles}>Alerts</NavLink>
            <NavLink to="/users" className={linkStyles}>Users</NavLink>
            <NavLink to="/reports" className={linkStyles}>Reports</NavLink>
            <NavLink to="/backup" className={linkStyles}>Backup</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <button className="btn-outline" onClick={() => {
              localStorage.removeItem('token')
              window.location.href='/login'
            }}>Logout</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
