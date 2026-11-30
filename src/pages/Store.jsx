import { useState } from 'react'
import PageHeader from '../components/PageHeader'

export default function Store() {
  const [store,setStore] = useState(() => { try { return JSON.parse(localStorage.getItem('nexora-store')) || {name:'NEXORA Flagship',currency:'USD',timezone:'Pacific Time',carrier:'UPS',handling:'1 business day',threshold:'12'} } catch { return {name:'NEXORA Flagship',currency:'USD',timezone:'Pacific Time',carrier:'UPS',handling:'1 business day',threshold:'12'} } })
  const [saved,setSaved] = useState(false)
  const save = (event) => { event.preventDefault(); localStorage.setItem('nexora-store',JSON.stringify(store)); setSaved(true) }
  return (
    <>
      <PageHeader eyebrow="Commerce configuration" title="Store setup" description="Configure the workspace, carrier and inventory defaults." />
      {saved&&<div className="feedback" role="status">Store settings saved locally.</div>}
      <form className="settings-layout" onSubmit={save}>
        <section className="panel settings-form"><div className="panel-heading"><h2>Store profile</h2></div><div className="form-grid">
          <label>Store name<input value={store.name} onChange={(event)=>setStore((value)=>({...value,name:event.target.value}))}/></label>
          <label>Currency<select value={store.currency} onChange={(event)=>setStore((value)=>({...value,currency:event.target.value}))}><option>USD</option><option>CAD</option><option>EUR</option></select></label>
          <label className="span-two">Reporting timezone<select value={store.timezone} onChange={(event)=>setStore((value)=>({...value,timezone:event.target.value}))}><option>Pacific Time</option><option>Mountain Time</option><option>Central Time</option><option>Eastern Time</option></select></label>
        </div></section>
        <section className="panel settings-form"><div className="panel-heading"><h2>Fulfillment</h2></div><div className="form-grid">
          <label>Default carrier<select value={store.carrier} onChange={(event)=>setStore((value)=>({...value,carrier:event.target.value}))}><option>UPS</option><option>FedEx</option><option>DHL</option></select></label>
          <label>Handling time<select value={store.handling} onChange={(event)=>setStore((value)=>({...value,handling:event.target.value}))}><option>Same day</option><option>1 business day</option><option>2 business days</option></select></label>
          <label className="span-two">Low-stock threshold<input type="number" min="0" value={store.threshold} onChange={(event)=>setStore((value)=>({...value,threshold:event.target.value}))}/></label>
        </div></section>
        <div className="settings-actions"><button type="submit" className="primary-button">Save store settings</button></div>
      </form>
    </>
  )
}
