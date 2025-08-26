import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Inventory from './pages/Inventory.jsx'
import Purchases from './pages/Purchases.jsx'
import SalesPOS from './pages/SalesPOS.jsx'
import Ledger from './pages/Ledger.jsx'
import ProfitLoss from './pages/ProfitLoss.jsx'
import StockAlerts from './pages/StockAlerts.jsx'
import Users from './pages/Users.jsx'
import Reports from './pages/Reports.jsx'
import Backup from './pages/Backup.jsx'
import AuthLayout from './layouts/AuthLayout.jsx'
import AppLayout from './layouts/AppLayout.jsx'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/purchases" element={<Purchases />} />
        <Route path="/sales" element={<SalesPOS />} />
        <Route path="/ledger" element={<Ledger />} />
        <Route path="/profit-loss" element={<ProfitLoss />} />
        <Route path="/stock-alerts" element={<StockAlerts />} />
        <Route path="/users" element={<Users />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/backup" element={<Backup />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
