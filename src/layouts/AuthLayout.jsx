import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid place-items-center bg-slate-100">
      <Outlet />
    </div>
  )
}
