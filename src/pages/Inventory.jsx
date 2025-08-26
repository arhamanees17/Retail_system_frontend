import { useState, useMemo } from 'react'
import DataTable from '../components/DataTable'
import Card from '../components/Card'
import { storage } from '../utils/storage'
import Barcode from 'react-barcode'

const KEY = 'inventory'

const sample = [
  { sku: 'SKU-001', name: 'Green Tea 250g', qty: 120, price: 450, expiry: '2026-01-31', reorder: 20 },
  { sku: 'SKU-002', name: 'Sugar 1kg', qty: 45, price: 180, expiry: '2025-10-01', reorder: 30 },
  { sku: 'SKU-003', name: 'Soap Bar', qty: 12, price: 80, expiry: '2025-09-15', reorder: 50 },
]

export default function Inventory(){
  const [items, setItems] = useState(storage.get(KEY, sample))
  const [form, setForm] = useState({ sku:'', name:'', qty:0, price:0, expiry:'', reorder:0 })

  const columns = useMemo(()=>[
    { key:'sku', title:'SKU' },
    { key:'name', title:'Product' },
    { key:'qty', title:'Qty' },
    { key:'price', title:'Price' },
    { key:'expiry', title:'Expiry' },
    { key:'reorder', title:'Reorder' },
    { key:'barcode', title:'Barcode', render:(_,row)=> <Barcode value={row.sku} width={1} height={30} displayValue={false} /> },
    { key:'actions', title:'', render:(_,row,idx)=> <button className="btn-outline" onClick={()=>remove(idx)}>Delete</button> },
  ],[])

  const save = () => storage.set(KEY, items)
  const add = () => {
    if(!form.sku || !form.name) return
    const next = [...items, {...form, qty: Number(form.qty||0), price: Number(form.price||0)}]
    setItems(next); storage.set(KEY, next); setForm({ sku:'', name:'', qty:0, price:0, expiry:'', reorder:0 })
  }
  const remove = (idx) => {
    const next = items.filter((_,i)=>i!==idx); setItems(next); storage.set(KEY,next)
  }

  return (
    <div className="grid gap-4">
      <Card title="Add / Edit Product">
        <div className="grid md:grid-cols-6 gap-3">
          {['sku','name','qty','price','expiry','reorder'].map(key => (
            <div key={key}>
              <label className="label capitalize">{key}</label>
              <input className="input" value={form[key]} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <button className="btn-primary" onClick={add}>Save Item</button>
          <button className="btn-outline" onClick={save}>Save to Local</button>
        </div>
      </Card>

      <Card title="Inventory">
        <DataTable columns={columns} data={items} />
      </Card>
    </div>
  )
}
