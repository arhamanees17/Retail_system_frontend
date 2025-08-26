import { useRef, useState } from 'react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import { useReactToPrint } from 'react-to-print'

export default function SalesPOS(){
  const [items, setItems] = useState([])
  const [line, setLine] = useState({ sku:'', name:'', qty:1, price:0, discount:0, tax:0 })
  const receiptRef = useRef()

  const addLine = () => {
    if(!line.sku) return
    const qty = Number(line.qty||1), price = Number(line.price||0)
    const discount = Number(line.discount||0), tax = Number(line.tax||0)
    setItems(prev=>[...prev, { ...line, qty, price, discount, tax }])
    setLine({ sku:'', name:'', qty:1, price:0, discount:0, tax:0 })
  }

  const columns = [
    { key:'sku', title:'SKU' },
    { key:'name', title:'Item' },
    { key:'qty', title:'Qty' },
    { key:'price', title:'Price' },
    { key:'discount', title:'Disc %' },
    { key:'tax', title:'Tax %' },
    { key:'total', title:'Total', render:(_,row)=> {
      const subtotal = row.qty * row.price
      const disc = subtotal * (row.discount/100)
      const taxed = (subtotal - disc) * (row.tax/100)
      return (subtotal - disc + taxed).toFixed(2)
    }},
  ]

  const totals = items.reduce((acc, r)=>{
    const sub = r.qty * r.price
    const disc = sub * (r.discount/100)
    const taxed = (sub - disc) * (r.tax/100)
    acc.subtotal += sub
    acc.discount += disc
    acc.tax += taxed
    acc.grand += (sub - disc + taxed)
    return acc
  }, {subtotal:0, discount:0, tax:0, grand:0})

  const handlePrint = useReactToPrint({ content: () => receiptRef.current })

  return (
    <div className="grid gap-4">
      <Card title="POS – Add Item">
        <div className="grid md:grid-cols-6 gap-3">
          {['sku','name','qty','price','discount','tax'].map(k => (
            <div key={k}>
              <label className="label capitalize">{k}</label>
              <input className="input" value={line[k]} onChange={e=>setLine(l=>({...l,[k]:e.target.value}))} />
            </div>
          ))}
        </div>
        <div className="mt-3">
          <button className="btn-primary" onClick={addLine}>Add</button>
        </div>
      </Card>

      <Card title="Cart">
        <DataTable columns={columns} data={items} />
        <div className="mt-3 grid md:grid-cols-4 gap-3">
          <div className="card">
            <div className="flex justify-between"><span>Subtotal</span><span>PKR {totals.subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Discount</span><span>- PKR {totals.discount.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>PKR {totals.tax.toFixed(2)}</span></div>
            <div className="flex justify-between font-semibold text-lg"><span>Grand</span><span>PKR {totals.grand.toFixed(2)}</span></div>
            <button className="btn-primary w-full mt-3" onClick={handlePrint}>Print Receipt</button>
          </div>
          <div className="card md:col-span-3">
            <div ref={receiptRef} id="receipt" className="text-sm">
              <h3 className="font-semibold">SAMA Enterprise — Receipt</h3>
              <div className="mt-2">
                {items.map((r,i)=> (
                  <div key={i} className="flex justify-between">
                    <span>{r.name} × {r.qty}</span>
                    <span>{(r.qty*r.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <hr className="my-2" />
              <div className="flex justify-between"><span>Grand Total</span><span>{totals.grand.toFixed(2)}</span></div>
              <p className="mt-2">Thank you for shopping!</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
