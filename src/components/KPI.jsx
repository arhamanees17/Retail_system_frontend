export default function KPI({ label, value, hint }) {
  return (
    <div className="kpi">
      <span className="text-slate-500">{label}</span>
      <span className="text-2xl font-semibold">{value}</span>
      {hint && <span className="text-xs text-slate-500">{hint}</span>}
    </div>
  )
}
