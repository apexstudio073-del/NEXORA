import PageHeader from '../components/PageHeader'
import { ChannelBars, RevenueChart } from '../components/Charts'

export default function Reports() {
  return (
    <>
      <PageHeader eyebrow="Analytics" title="Sales reports" description="Review commercial performance across channels and regions." />
      <section className="report-grid">
        <article className="panel"><div className="panel-heading"><div><p className="eyebrow">Revenue</p><h2>Monthly trend</h2></div></div><RevenueChart values={[168,196,184,225,238,216,254,269,248,284,276,292]} labels={['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']} /></article>
        <article className="panel"><div className="panel-heading"><div><p className="eyebrow">Channel</p><h2>Revenue mix</h2></div></div><ChannelBars values={[{label:'Direct store',value:44},{label:'Marketplace',value:28},{label:'Social',value:18},{label:'Wholesale',value:10}]} /></article>
      </section>
    </>
  )
}
