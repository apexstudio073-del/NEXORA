import { useState } from 'react'
import PageHeader from '../components/PageHeader'

export default function Settings() {
  const [settings,setSettings] = useState(() => { try { return JSON.parse(localStorage.getItem('nexora-settings')) || {weekly:true,stock:true,refund:false,timezone:'Pacific Time'} } catch { return {weekly:true,stock:true,refund:false,timezone:'Pacific Time'} } })
  const [saved,setSaved] = useState(false)
  const handleSave = (event) => { event.preventDefault(); localStorage.setItem('nexora-settings',JSON.stringify(settings)); setSaved(true) }
  return (
    <>
      <PageHeader eyebrow="Administration" title="Workspace settings" description="Configure operations alerts and reporting preferences." />
      {saved&&<div className="feedback" role="status">Workspace settings saved locally.</div>}
      <form className="panel settings-wide" onSubmit={handleSave}>
        <div className="panel-heading"><div><p className="eyebrow">Notifications</p><h2>Operational alerts</h2></div></div>
        <div className="toggle-list">
          <label><span><strong>Low-stock alerts</strong><small>Notify operators when inventory reaches its threshold</small></span><input type="checkbox" checked={settings.stock} onChange={(event)=>setSettings((value)=>({...value,stock:event.target.checked}))}/></label>
          <label><span><strong>Weekly performance report</strong><small>Receive a Monday sales and fulfillment summary</small></span><input type="checkbox" checked={settings.weekly} onChange={(event)=>setSettings((value)=>({...value,weekly:event.target.checked}))}/></label>
          <label><span><strong>Automatic refund review</strong><small>Highlight refund requests for team review</small></span><input type="checkbox" checked={settings.refund} onChange={(event)=>setSettings((value)=>({...value,refund:event.target.checked}))}/></label>
        </div>
        <label className="timezone-field">Reporting timezone<select value={settings.timezone} onChange={(event)=>setSettings((value)=>({...value,timezone:event.target.value}))}><option>Pacific Time</option><option>Mountain Time</option><option>Central Time</option><option>Eastern Time</option></select></label>
        <div className="form-actions"><button type="button" className="secondary-button" onClick={()=>setSettings({weekly:true,stock:true,refund:false,timezone:'Pacific Time'})}>Reset</button><button type="submit" className="primary-button">Save settings</button></div>
      </form>
    </>
  )
}
