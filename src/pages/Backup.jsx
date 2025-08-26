import Card from '../components/Card'

export default function Backup(){
  return (
    <Card title="Backup & Restore (UI)">
      <p className="text-slate-600">This UI provides buttons for manual data export/import. Hook these to backend endpoints.</p>
      <div className="mt-3 flex gap-2">
        <button className="btn-primary">Backup Now</button>
        <button className="btn-outline">Restore</button>
      </div>
    </Card>
  )
}
