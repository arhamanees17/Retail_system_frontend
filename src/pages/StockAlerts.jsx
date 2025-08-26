import { useState, useMemo } from 'react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'

export default function StockAlerts(){
  const [rows] = useState([
    { sku:'SKU-002', name:'Sugar 1kg', qty: 45, reorder: 50, type:'Low Stock' },
    { sku:'SKU-003', name:'Soap Bar', qty: 12, reorder: 50, type:'Low Stock' },
    { sku:'SKU-010', name:'Milk Pack', qty: 30, reorder: 20, type:'Near Expiry' },
  ])
  const columns = useMemo(()=>[
    { key:'sku', title:'SKU' },
    { key:'name', title:'Product' },
    { key:'qty', title:'Qty' },
    { key:'reorder', title:'Reorder' },
    { key:'type', title:'Alert' },
    { key:'action', title:'', render:()=> <button className="btn-outline">Create PO</button> },
  ],[])
  return (
    <Card title="Stock & Expiry Alerts">
      <DataTable columns={columns} data={rows} />
    </Card>
  )
}
