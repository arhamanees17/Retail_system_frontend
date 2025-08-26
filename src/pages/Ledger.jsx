import Card from '../components/Card'
import DataTable from '../components/DataTable'
import { useState } from 'react'

export default function Ledger(){
  const [rows] = useState([
    { date: '2025-08-01', type:'Customer', name:'Ali Traders', debit: 0, credit: 12500, balance: -12500 },
    { date: '2025-08-02', type:'Supplier', name:'Aziz & Co.', debit: 5600, credit: 0, balance: -6900 },
    { date: '2025-08-05', type:'Expense', name:'Electricity Bill', debit: 8500, credit: 0, balance: -15400 },
  ])
  const columns = [
    { key:'date', title:'Date' },
    { key:'type', title:'Type' },
    { key:'name', title:'Name' },
    { key:'debit', title:'Debit' },
    { key:'credit', title:'Credit' },
    { key:'balance', title:'Balance' },
  ]
  return (
    <Card title="Ledgers">
      <DataTable columns={columns} data={rows} />
    </Card>
  )
}
