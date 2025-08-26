import { useState } from 'react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'

export default function Purchases(){
  const [vendor, setVendor] = useState('')
  const [items, setItems] = useState([])
  const [line, setLine] = useState({ sku:'', name:'', qty:1, cost:0 })

  const addLine = () => {
    if(!line.sku) return
    setItems(prev=>[...prev, {...line, qty:Number(line.qty||1), cost:Number(line.cost||0)}])
    setLine({ sku:'', name:'', qty:1, cost:0 })
  }

  const columns = [
    { key:'sku', title:'SKU' },
    { key:'name', title:'Item' },
    { key:'qty', title:'Qty' },
    { key:'cost', title:'Cost' },
    { key:'total', title:'Total', render:(_,row)=> (row.qty*row.cost).toFixed(2) },
  ]

  const grand = items.reduce((s,r)=> s + (r.qty*r.cost), 0)

  return (
    <div className="grid gap-4">
      <Card title="New Purchase Order">
        <div className="grid md:grid-cols-4 gap-3">
          <div>
            <label className="label">Vendor</label>
            <input className="input" value={vendor} onChange={e=>setVendor(e.target.value)} placeholder="Supplier name" />
          </div>
          {['sku','name','qty','cost'].map(k => (
            <div key={k}>
              <label className="label capitalize">{k}</label>
              <input className="input" value={line[k]} onChange={e=>setLine(l=>({...l,[k]:e.target.value}))} />
            </div>
          ))}
        </div>
        <div className="mt-3">
          <button className="btn-primary" onClick={addLine}>Add Line</button>
        </div>
      </Card>

      <Card title="PO Lines">
        <DataTable columns={columns} data={items} />
        <div className="text-right mt-3 font-semibold">Grand Total: PKR {grand.toFixed(2)}</div>
      </Card>
    </div>
  )
}
