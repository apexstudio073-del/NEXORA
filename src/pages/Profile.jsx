import { useState } from 'react'
import PageHeader from '../components/PageHeader'

export default function Profile() {
  const [profile,setProfile] = useState(() => { try { return JSON.parse(localStorage.getItem('nexora-profile')) || {name:'Maya Chen',role:'Operations Lead',email:'maya@nexora.example',about:'Commerce operations leader focused on fulfillment and customer experience.'} } catch { return {name:'Maya Chen',role:'Operations Lead',email:'maya@nexora.example',about:''} } })
  const [saved,setSaved] = useState(false)
  const save = (event) => { event.preventDefault(); localStorage.setItem('nexora-profile',JSON.stringify(profile)); setSaved(true) }
  return (
    <>
      <PageHeader eyebrow="Team" title="Profile" description="Manage your personal NEXORA workspace identity." />
      {saved&&<div className="feedback" role="status">Profile changes saved locally.</div>}
      <form className="settings-layout" onSubmit={save}>
        <section className="panel profile-card"><div className="profile-avatar">{profile.name.split(' ').filter(Boolean).slice(0,2).map((part)=>part[0]).join('').toUpperCase()}</div><h2>{profile.name}</h2><p>{profile.role}</p></section>
        <section className="panel settings-form"><div className="panel-heading"><h2>Personal details</h2></div><div className="form-grid">
          <label>Display name<input value={profile.name} onChange={(event)=>setProfile((value)=>({...value,name:event.target.value}))}/></label>
          <label>Role<input value={profile.role} onChange={(event)=>setProfile((value)=>({...value,role:event.target.value}))}/></label>
          <label>Email<input type="email" value={profile.email} onChange={(event)=>setProfile((value)=>({...value,email:event.target.value}))}/></label>
          <label className="span-two">About<textarea rows="5" value={profile.about} onChange={(event)=>setProfile((value)=>({...value,about:event.target.value}))}/></label>
        </div><div className="form-actions"><button type="button" className="secondary-button" onClick={()=>setProfile({name:'Maya Chen',role:'Operations Lead',email:'maya@nexora.example',about:'Commerce operations leader focused on fulfillment and customer experience.'})}>Reset</button><button type="submit" className="primary-button">Save profile</button></div></section>
      </form>
    </>
  )
}
