import Card from '../components/Card'
import BarChartCard from '../components/BarChartCard'

export default function ProfitLoss(){
  const data = [
    { name: 'Jan', value: 120000 },
    { name: 'Feb', value: 98000 },
    { name: 'Mar', value: 135000 },
    { name: 'Apr', value: 110000 },
    { name: 'May', value: 150000 },
    { name: 'Jun', value: 125000 },
  ]
  return (
    <div className="grid gap-4">
      <Card title="P&L Summary">
        <div className="grid md:grid-cols-3 gap-3">
          <div className="card">
            <div className="flex justify-between"><span>Revenue</span><span>PKR 8,500,000</span></div>
            <div className="flex justify-between"><span>COGS</span><span>PKR 6,100,000</span></div>
            <div className="flex justify-between font-semibold"><span>Gross Profit</span><span>PKR 2,400,000</span></div>
          </div>
          <div className="card">
            <div className="flex justify-between"><span>Expenses</span><span>PKR 900,000</span></div>
            <div className="flex justify-between font-semibold"><span>Net Profit</span><span>PKR 1,500,000</span></div>
          </div>
          <div className="card">
            <div className="flex justify-between"><span>Profit Margin</span><span>17.6%</span></div>
            <div className="flex justify-between"><span>Best Category</span><span>Grocery</span></div>
          </div>
        </div>
      </Card>
      <BarChartCard title="Monthly Net Profit" data={data} />
    </div>
  )
}
