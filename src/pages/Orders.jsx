import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import Icon from '../components/Icons'

const orders = [
  { id:'NX-10482', customer:'Harbor & Pine', date:'Nov 30, 2026', total:2480, status:'Processing', items:12 },
  { id:'NX-10481', customer:'Lena Ortiz', date:'Nov 30, 2026', total:624, status:'Shipped', items:3 },
  { id:'NX-10480', customer:'Northline Studio', date:'Nov 29, 2026', total:1890, status:'Paid', items:8 },
  { id:'NX-10479', customer:'Marcus Green', date:'Nov 29, 2026', total:312, status:'Refunded', items:2 },
  { id:'NX-10478', customer:'Mira Patel', date:'Nov 28, 2026', total:945, status:'Paid', items:5 },
]

export default function Orders() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [feedback, setFeedback] = useState('')
  const [orderRows,setOrderRows] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nexora-orders')) || orders }
    catch { return orders }
  })
  const [selectedOrder,setSelectedOrder] = useState(null)
  const [createOpen,setCreateOpen] = useState(false)
  const [newOrder,setNewOrder] = useState({customer:'',total:'',items:'1'})

  useEffect(() => localStorage.setItem('nexora-orders',JSON.stringify(orderRows)), [orderRows])

  const filtered = useMemo(() => orderRows.filter((order) =>
    (status === 'All' || order.status === status) &&
    `${order.id} ${order.customer}`.toLowerCase().includes(query.toLowerCase())
  ), [orderRows, query, status])

  const exportCsv = () => {
    const rows = [['Order','Customer','Date','Total','Status'], ...filtered.map((item) => [item.id,item.customer,item.date,item.total,item.status])]
    const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"','""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type:'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'nexora-orders.csv'
    link.click()
    URL.revokeObjectURL(url)
    setFeedback('Orders exported successfully')
  }

  const createOrder = (event) => {
    event.preventDefault()
    const total = Number(newOrder.total)
    const itemCount = Number(newOrder.items)
    if (!newOrder.customer.trim() || !Number.isFinite(total) || total <= 0 || !Number.isInteger(itemCount) || itemCount < 1) {
      setFeedback('Enter a customer, positive total and at least one item.')
      return
    }
    const id = `NX-${10483 + orderRows.length}`
    setOrderRows((items) => [{id,customer:newOrder.customer.trim(),date:'Nov 30, 2026',total,items:itemCount,status:'Paid'}, ...items])
    setCreateOpen(false)
    setNewOrder({customer:'',total:'',items:'1'})
    setFeedback(`Order ${id} created`)
  }

  const changeStatus = (id,status) => {
    setOrderRows((items) => items.map((item) => item.id === id ? {...item,status} : item))
    setSelectedOrder((item) => item?.id === id ? {...item,status} : item)
    setFeedback(`Order ${id} updated to ${status}`)
  }

  return (
    <>
      <PageHeader eyebrow="Commerce operations" title="Orders" description="Review, update and export current commerce activity." action={{label:'Create order', icon:'plus', onClick:() => setCreateOpen(true)}} />
      {feedback && <div className="feedback" role="status">{feedback}<button type="button" aria-label="Dismiss" onClick={() => setFeedback('')}>×</button></div>}
      <section className="panel table-panel">
        <div className="table-toolbar">
          <label className="table-search"><Icon name="search" size={16}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search orders" /></label>
          <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Order status"><option>All</option><option>Paid</option><option>Processing</option><option>Shipped</option><option>Refunded</option></select>
          <button type="button" className="secondary-button" onClick={exportCsv}><Icon name="download" size={16}/>Export CSV</button>
        </div>
        <div className="data-table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>
          {filtered.map((order) => <tr key={order.id} className="clickable-row" onClick={() => setSelectedOrder(order)}><td><strong>{order.id}</strong></td><td>{order.customer}</td><td>{order.date}</td><td>{order.items}</td><td><strong>${order.total.toLocaleString()}</strong></td><td><span className={`status ${order.status.toLowerCase()}`}>{order.status}</span></td></tr>)}
        </tbody></table>{!filtered.length && <p className="empty-state">No orders match these filters.</p>}</div>
      </section>
      {createOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setCreateOpen(false)}}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="create-order-title"><h2 id="create-order-title">Create order</h2><form onSubmit={createOrder}><label>Customer<input required value={newOrder.customer} onChange={(event)=>setNewOrder((value)=>({...value,customer:event.target.value}))}/></label><div className="form-row"><label>Total (USD)<input type="number" min="0.01" step="0.01" required value={newOrder.total} onChange={(event)=>setNewOrder((value)=>({...value,total:event.target.value}))}/></label><label>Items<input type="number" min="1" required value={newOrder.items} onChange={(event)=>setNewOrder((value)=>({...value,items:event.target.value}))}/></label></div><div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setCreateOpen(false)}>Cancel</button><button type="submit" className="primary-button">Create order</button></div></form></div></div>}
      {selectedOrder && <div className="modal-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setSelectedOrder(null)}}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="order-detail-title"><h2 id="order-detail-title">Order {selectedOrder.id}</h2><p><strong>Customer:</strong> {selectedOrder.customer}</p><p><strong>Date:</strong> {selectedOrder.date}</p><p><strong>Items:</strong> {selectedOrder.items}</p><p><strong>Total:</strong> ${selectedOrder.total.toLocaleString()}</p><label className="timezone-field">Status<select value={selectedOrder.status} onChange={(event)=>changeStatus(selectedOrder.id,event.target.value)}><option>Paid</option><option>Processing</option><option>Shipped</option><option>Refunded</option></select></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setSelectedOrder(null)}>Close</button></div></div></div>}
    </>
  )
}
