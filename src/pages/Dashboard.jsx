import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Icon from '../components/Icons'
import { ChannelBars, RevenueChart } from '../components/Charts'

const periodSets = {
  Day: { cards: ['$18.6K', '$6.2K', '284', '1,842'], revenue: [8, 10, 9, 13, 12, 15, 18], labels: ['8AM','10AM','12PM','2PM','4PM','6PM','8PM'] },
  Week: { cards: ['$82.4K', '$27.8K', '1,426', '8,912'], revenue: [42,48,45,58,62,54,68], labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
  Month: { cards: ['$284.6K', '$96.8K', '6,824', '24,892'], revenue: [23,31,29,44,38,51,58,62,55,69,72,68], labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] },
}

const metrics = [
  ['Net revenue', 'chart'],
  ['Gross profit', 'arrow'],
  ['Orders', 'box'],
  ['Active customers', 'users'],
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [period, setPeriod] = useState('Week')
  const [range, setRange] = useState({ start: '2026-11-24', end: '2026-11-30' })
  const factor = useMemo(() => {
    const seed = range.start + range.end
    return 0.86 + ([...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 29) / 100
  }, [range])
  const current = periodSets[period]
  const revenue = current.revenue.map((value) => Math.round(value * factor))
  const cards = current.cards.map((value) => value.includes('$') ? `$${(Number(value.replace(/[$K]/g, '')) * factor).toFixed(1)}K` : String(Math.round(Number(value.replaceAll(',', '')) * factor)).replace(/\B(?=(\d{3})+(?!\d))/g, ','))

  return (
    <>
      <PageHeader eyebrow="Business overview" title="Operations dashboard" description={`Monitor revenue, fulfillment and customer activity for ${period.toLowerCase()} period.`} />
      <section className="filter-bar" aria-label="Dashboard filters">
        <div className="period-control" role="group" aria-label="Reporting period">
          {Object.keys(periodSets).map((option) => <button key={option} type="button" aria-pressed={period === option} onClick={() => setPeriod(option)} className={period === option ? 'selected' : ''}>{option}</button>)}
        </div>
        <div className="date-range">
          <label>From<input type="date" max={range.end} value={range.start} onChange={(event) => setRange((value) => ({ ...value, start: event.target.value }))} /></label>
          <label>To<input type="date" min={range.start} value={range.end} onChange={(event) => setRange((value) => ({ ...value, end: event.target.value }))} /></label>
        </div>
      </section>

      <section className="metric-grid">
        {metrics.map(([label, icon], index) => (
          <article className="metric-card" key={label}>
            <div className="metric-icon"><Icon name={icon} /></div>
            <div className="metric-main"><p>{label}</p><strong>{cards[index]}</strong></div>
            <span className={`trend ${index === 3 ? 'neutral' : ''}`}>{index === 3 ? '+2.4%' : `+${[12.5,8.2,6.8,2.4][index]}%`}</span>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel revenue-panel">
          <div className="panel-heading"><div><p className="eyebrow">Revenue</p><h2>Sales performance</h2></div><span className="live-status">Updated today</span></div>
          <RevenueChart values={revenue} labels={current.labels} />
        </article>
        <article className="panel channel-panel">
          <div className="panel-heading"><div><p className="eyebrow">Channels</p><h2>Sales mix</h2></div></div>
          <ChannelBars values={[{label:'NEXORA Store',value:42},{label:'Marketplace',value:27},{label:'Social',value:19},{label:'Wholesale',value:12}]} />
        </article>
      </section>

      <section className="dashboard-grid lower-grid">
        <article className="panel">
          <div className="panel-heading"><div><p className="eyebrow">Fulfillment</p><h2>Recent orders</h2></div><button type="button" className="text-button" onClick={()=>navigate('/orders')}>View all</button></div>
          <OrderPreview />
        </article>
        <article className="panel">
          <div className="panel-heading"><div><p className="eyebrow">Inventory</p><h2>Stock attention</h2></div></div>
          <StockPreview />
        </article>
      </section>
    </>
  )
}

function OrderPreview() {
  const rows = [['NX-10482','Harbor & Pine','$2,480','Processing'],['NX-10481','Lena Ortiz','$624','Shipped'],['NX-10480','Northline Studio','$1,890','Paid']]
  return <div className="mini-table">{rows.map((row) => <div key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span><b>{row[2]}</b><em className={`status ${row[3].toLowerCase()}`}>{row[3]}</em></div>)}</div>
}

function StockPreview() {
  const navigate = useNavigate()
  return <div className="stock-list">{[
    ['Aero Desk Lamp','8 units'],
    ['Luma Wireless Charger','14 units'],
    ['Arc Travel Tote','31 units'],
  ].map(([name, stock]) => <div key={name}><span className="stock-avatar">{name.slice(0,1)}</span><p><strong>{name}</strong><small>{stock} remaining</small></p><button type="button" aria-label={`Open inventory for ${name}`} onClick={()=>navigate('/inventory')}>Restock</button></div>)}</div>
}
