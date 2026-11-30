import { useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import Icon from './Icons'

const links = [
  ['Operations', '/'],
  ['Orders', '/orders'],
  ['Inventory', '/inventory'],
  ['Reports', '/reports'],
  ['Campaign calendar', '/calendar'],
  ['Store settings', '/store'],
  ['Team profile', '/profile'],
]

export default function Shell() {
  const [dark, setDark] = useState(() => localStorage.getItem('nexora-theme') === 'dark')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [noticeOpen, setNoticeOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('nexora-theme', dark ? 'dark' : 'light')
  }, [dark])

  const searchResults = search.trim()
    ? links.filter(([label]) => label.toLowerCase().includes(search.trim().toLowerCase()))
    : []

  const logout = () => {
    localStorage.removeItem('nexora-session')
    navigate('/auth/signin')
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <NavLink className="brand" to="/" onClick={() => setMobileOpen(false)}>
          <span className="brand-mark">N</span>
          <span>NEXORA</span>
        </NavLink>
        <nav className="side-nav" aria-label="Primary navigation">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Icon name={path === '/' ? 'grid' : path.includes('orders') || path.includes('inventory') ? 'box' : path === '/reports' ? 'chart' : path === '/calendar' ? 'calendar' : path === '/store' ? 'store' : 'users'} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <NavLink className="nav-item sidebar-settings" to="/settings"><Icon name="settings" /><span>Workspace settings</span></NavLink>
      </aside>
      {mobileOpen && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}

      <div className="workspace">
        <header className="topbar">
          <button className="icon-button mobile-menu" type="button" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Icon name="menu" /></button>
          <div className="global-search">
            <Icon name="search" size={17} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search workspace" aria-label="Search workspace" />
            {search && (
              <div className="search-results">
                {searchResults.length ? searchResults.map(([label, path]) => <button key={path} type="button" onClick={() => { navigate(path); setSearch('') }}>{label}</button>) : <span>No matching workspace area</span>}
              </div>
            )}
          </div>
          <div className="topbar-actions">
            <button className="icon-button" type="button" aria-label={dark ? 'Use light theme' : 'Use dark theme'} onClick={() => setDark((value) => !value)}><Icon name={dark ? 'sun' : 'moon'} /></button>
            <div className="notification-wrap">
              <button className="icon-button" type="button" aria-label="Notifications" aria-expanded={noticeOpen} onClick={() => setNoticeOpen((value) => !value)}>
                <Icon name="bell" /><span className="notice-dot" />
              </button>
              {noticeOpen && (
                <div className="notification-popover">
                  <strong>Operations alerts</strong>
                  <button type="button" onClick={() => { navigate('/orders'); setNoticeOpen(false) }}>Aero Desk Lamp has 8 units left</button>
                  <button type="button" onClick={() => { navigate('/orders'); setNoticeOpen(false) }}>Order NX-10482 is ready to process</button>
                </div>
              )}
            </div>
            <NavLink className="user-chip" to="/profile"><span>Maya Chen</span><b>MC</b></NavLink>
            <button className="logout-button" type="button" onClick={logout}>Log out</button>
          </div>
        </header>
        <main className="main-content"><Outlet /></main>
      </div>
    </div>
  )
}
