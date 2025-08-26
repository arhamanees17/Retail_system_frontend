import KPI from '../components/KPI'
import BarChartCard from '../components/BarChartCard'

const salesData = [
  { name: 'Mon', value: 1200 },
  { name: 'Tue', value: 980 },
  { name: 'Wed', value: 1450 },
  { name: 'Thu', value: 900 },
  { name: 'Fri', value: 1800 },
  { name: 'Sat', value: 2100 },
  { name: 'Sun', value: 1600 },
]

export default function Dashboard() {
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label="Today's Sales" value="PKR 182,500" hint="+12% vs yesterday" />
        <KPI label="Orders" value="127" />
        <KPI label="Low Stock Items" value="8" />
        <KPI label="Returns" value="3" />
      </div>

      <BarChartCard title="Weekly Sales" data={salesData} />
    </div>
  )
}
