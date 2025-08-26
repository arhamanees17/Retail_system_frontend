import { useState } from 'react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'

export default function Users(){
  const [users, setUsers] = useState([
    { name:'Admin', email:'admin@sama.com', role:'Admin' },
    { name:'Manager', email:'manager@sama.com', role:'Manager' },
    { name:'Cashier', email:'cashier@sama.com', role:'Cashier' },
  ])
  const [form, setForm] = useState({ name:'', email:'', role:'Cashier' })
  const add = ()=> {
    if(!form.email) return
    setUsers(prev=>[...prev, form]); setForm({ name:'', email:'', role:'Cashier' })
  }
  const columns = [
    { key:'name', title:'Name' },
    { key:'email', title:'Email' },
    { key:'role', title:'Role' },
  ]
  return (
    <div className="grid gap-4">
      <Card title="Create User">
        <div className="grid md:grid-cols-3 gap-3">
          {['name','email','role'].map(k => (
            <div key={k}>
              <label className="label capitalize">{k}</label>
              <input className="input" value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} />
            </div>
          ))}
        </div>
        <button className="btn-primary mt-3" onClick={add}>Add User</button>
      </Card>
      <Card title="Users">
        <DataTable columns={columns} data={users} />
      </Card>
    </div>
  )
}
