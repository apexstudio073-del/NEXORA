import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

export default function Auth() {
  const { mode } = useParams()
  const isSignin = mode !== 'signup'
  const navigate = useNavigate()
  const [form,setForm] = useState({name:'',email:'',password:''})
  const [error,setError] = useState('')
  const handleSubmit = (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.password.length < 6) { setError('Enter a valid email and a password of at least 6 characters.'); return }
    if (!isSignin && !form.name.trim()) { setError('Enter your name.'); return }
    localStorage.setItem('nexora-session', JSON.stringify({name:isSignin?(form.email.split('@')[0]||'Maya'):form.name,email:form.email,signedIn:true}))
    navigate('/')
  }
  return (
    <main className="auth-page">
      <section className="auth-brand"><span className="brand-mark">N</span><strong>NEXORA</strong><p>E-commerce operations, brought into focus.</p></section>
      <section className="auth-card">
        <p className="eyebrow">NEXORA workspace</p>
        <h1>{isSignin?'Welcome back':'Create your workspace'}</h1>
        <p className="page-description">{isSignin?'Sign in to your operations workspace.':'Set up a local demo workspace.'}</p>
        {error&&<div className="feedback" role="alert">{error}</div>}
        <form onSubmit={handleSubmit}>
          {!isSignin&&<label>Full name<input value={form.name} onChange={(event)=>setForm((value)=>({...value,name:event.target.value}))} placeholder="Maya Chen"/></label>}
          <label>Email address<input type="email" value={form.email} onChange={(event)=>setForm((value)=>({...value,email:event.target.value}))} placeholder="maya@nexora.example"/></label>
          <label>Password<input type="password" value={form.password} onChange={(event)=>setForm((value)=>({...value,password:event.target.value}))} placeholder="At least 6 characters"/></label>
          <button type="submit" className="primary-button auth-submit">{isSignin?'Sign in':'Create demo workspace'}</button>
        </form>
        <p className="auth-switch">{isSignin?'New to NEXORA?':'Already have a workspace?'} <Link to={isSignin?'/auth/signup':'/auth/signin'}>{isSignin?'Create workspace':'Sign in'}</Link></p>
        <small>Frontend demo only. No credentials are sent to a server.</small>
      </section>
    </main>
  )
}
