import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import Icon from '../components/Icons'

const seedProducts = [
  { name:'Aero Desk Lamp', sku:'NX-AERO-01', category:'Workspace', stock:8, sold:142, price:89 },
  { name:'Luma Wireless Charger', sku:'NX-LUMA-04', category:'Accessories', stock:64, sold:231, price:48 },
  { name:'Arc Travel Tote', sku:'NX-ARC-12', category:'Lifestyle', stock:31, sold:96, price:128 },
  { name:'Form Bottle 750', sku:'NX-FORM-08', category:'Everyday', stock:118, sold:284, price:36 },
]

export default function Inventory() {
  const [products,setProducts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nexora-inventory')) || seedProducts }
    catch { return seedProducts }
  })
  const [query,setQuery] = useState('')
  const [stockFilter,setStockFilter] = useState('All')
  const [feedback,setFeedback] = useState('')

  useEffect(() => localStorage.setItem('nexora-inventory',JSON.stringify(products)), [products])

  const filtered = useMemo(() => products.filter((item) => {
    const matchesQuery = `${item.name} ${item.sku} ${item.category}`.toLowerCase().includes(query.toLowerCase())
    const matchesStock = stockFilter === 'All' || (stockFilter === 'Low' ? item.stock < 15 : item.stock >= 15)
    return matchesQuery && matchesStock
  }), [products,query,stockFilter])

  const restock = (sku) => {
    setProducts((items) => items.map((item) => item.sku === sku ? { ...item, stock:item.stock + 25 } : item))
    setFeedback('Inventory updated: 25 units added.')
  }

  return (
    <>
      <PageHeader eyebrow="Commerce operations" title="Inventory" description="Track stock levels and replenish products." />
      {feedback && <div className="feedback" role="status">{feedback}<button type="button" aria-label="Dismiss" onClick={() => setFeedback('')}>×</button></div>}
      <section className="panel table-panel">
        <div className="table-toolbar">
          <label className="table-search"><Icon name="search" size={16}/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search products or SKU" /></label>
          <select value={stockFilter} onChange={(event)=>setStockFilter(event.target.value)} aria-label="Stock status">
            <option>All</option><option>Low</option><option>In stock</option>
          </select>
          <button type="button" className="secondary-button" onClick={() => {
            const rows=[['Product','SKU','Category','Stock','Sold','Price'],...filtered.map((item)=>[item.name,item.sku,item.category,item.stock,item.sold,item.price])]
            const csv=rows.map((row)=>row.map((value)=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\n')
            const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})); const link=document.createElement('a')
            link.href=url; link.download='nexora-inventory.csv'; link.click(); URL.revokeObjectURL(url); setFeedback('Inventory exported successfully')
          }}><Icon name="download" size={16}/>Export CSV</button>
        </div>
        <div className="data-table-wrap"><table><thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Stock</th><th>Sold</th><th>Price</th><th>Action</th></tr></thead><tbody>
          {filtered.map((item)=><tr key={item.sku}><td><strong>{item.name}</strong></td><td>{item.sku}</td><td>{item.category}</td><td><span className={`stock-badge ${item.stock < 15?'low':''}`}>{item.stock} units</span></td><td>{item.sold}</td><td><strong>${item.price}</strong></td><td><button type="button" className="secondary-button" onClick={()=>restock(item.sku)}>Restock</button></td></tr>)}
        </tbody></table>{!filtered.length&&<p className="empty-state">No inventory matches these filters.</p>}</div>
      </section>
    </>
  )
}
