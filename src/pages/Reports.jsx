import Card from '../components/Card'
import DataTable from '../components/DataTable'
import { useExport } from '../hooks/useExport'
import { useMemo, useState } from 'react'

export default function Reports(){
  const { exportExcel, exportPDF } = useExport()
  const [rows] = useState([
    { date:'2025-08-10', invoice:'#INV-1001', customer:'Walk-in', total: 4500 },
    { date:'2025-08-11', invoice:'#INV-1002', customer:'Walk-in', total: 8200 },
    { date:'2025-08-12', invoice:'#INV-1003', customer:'ABC Mart', total: 19100 },
  ])
  const columns = useMemo(()=>[
    { key:'date', title:'Date' },
    { key:'invoice', title:'Invoice' },
    { key:'customer', title:'Customer' },
    { key:'total', title:'Total' },
  ],[])

  return (
    <div className="grid gap-4">
      <Card title="Sales Report" actions={
        <div className="flex gap-2">
          <button className="btn-outline" onClick={()=>exportExcel(rows, 'sales.xlsx')}>Export Excel</button>
          <button className="btn-primary" onClick={()=>exportPDF('reportArea','sales.pdf')}>Export PDF</button>
        </div>
      }>
        <div id="reportArea">
          <DataTable columns={columns} data={rows} />
        </div>
      </Card>
    </div>
  )
}
