import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('admin@sama.com')
  const [password, setPassword] = useState('admin123')
  const handleSubmit = e => {
    e.preventDefault()
    // Demo login – replace with API call
    if (email && password) {
      localStorage.setItem('token', 'demo-token')
      window.location.href = '/dashboard'
    }
  }
  return (
    <div className="card w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4">Sign in</h2>
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div>
          <label className="label">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn-primary w-full">Login</button>
      </form>
    </div>
  )
}
