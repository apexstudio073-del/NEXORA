import { useEffect, useMemo, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'

const seedEvents = [
  { id:'e1', title:'Winter campaign launch', start:'2026-12-01', end:'2026-12-02' },
  { id:'e2', title:'Fulfillment review', start:'2026-12-25', end:'2026-12-27' },
]

const isIsoDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value)

function sanitizeEvents(value) {
  if (!Array.isArray(value)) return seedEvents
  if (value.length === 0) return []
  const sanitized = value.filter((item) =>
    item &&
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    item.title.trim() &&
    isIsoDate(item.start) &&
    (!item.end || (isIsoDate(item.end) && item.end >= item.start))
  ).map((item) => ({...item,title:item.title.trim(),end:item.end || item.start}))
  return sanitized.length ? sanitized : seedEvents
}

export default function CalendarPage() {
  const [month, setMonth] = useState(new Date(2026,11,1))
  const [events,setEvents] = useState(() => { try { return sanitizeEvents(JSON.parse(localStorage.getItem('nexora-events'))) } catch { return seedEvents } })
  const [dialog,setDialog] = useState(null)
  const [form,setForm] = useState({ title:'', start:'', end:'' })
  const [formError,setFormError] = useState('')
  const [initialForm,setInitialForm] = useState(null)
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const openerRef = useRef(null)

  useEffect(() => localStorage.setItem('nexora-events', JSON.stringify(events)), [events])
  useEffect(() => {
    if (!dialog) return
    inputRef.current?.focus()
    const handler = (event) => {
      if (event.key === 'Escape') { close(); return }
      if (event.key !== 'Tab') return
      const items = [...dialogRef.current.querySelectorAll('button,input,[tabindex]:not([tabindex="-1"])')].filter((item) => !item.disabled)
      if (!items.length) return
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus() }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus() }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [dialog])

  const cells = useMemo(() => {
    const year = month.getFullYear(), monthIndex = month.getMonth()
    const first = new Date(year,monthIndex,1).getDay()
    const count = new Date(year,monthIndex+1,0).getDate()
    const previous = new Date(year,monthIndex,0).getDate()
    return Array.from({length:42},(_,index) => {
      let day, date, outside=false
      if (index < first) { day=previous-first+index+1; date=new Date(year,monthIndex-1,day); outside=true }
      else if (index >= first+count) { day=index-first-count+1; date=new Date(year,monthIndex+1,day); outside=true }
      else { day=index-first+1; date=new Date(year,monthIndex,day) }
      const iso=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`
      return {day,date:iso,outside}
    })
  }, [month])

  const openAdd = (date, event) => { openerRef.current=event?.currentTarget || document.activeElement; const next={title:'',start:date,end:date}; setForm(next); setInitialForm(next); setFormError(''); setDialog({mode:'add'}) }
  const openEdit = (item, event) => { openerRef.current=event?.currentTarget || document.activeElement; const next={title:item.title,start:item.start,end:item.end||item.start}; setForm(next); setInitialForm(next); setFormError(''); setDialog({mode:'edit',id:item.id}) }
  const close = (force = false) => {
    const dirty = initialForm && (form.title !== initialForm.title || form.start !== initialForm.start || form.end !== initialForm.end)
    if (!force && dirty && !window.confirm('Discard unsaved event changes?')) return
    setDialog(null)
    setFormError('')
    requestAnimationFrame(() => openerRef.current?.focus())
  }
  const save = (event) => {
    event.preventDefault()
    if (!form.title.trim()) { setFormError('Enter an event title.'); return }
    if (!isIsoDate(form.start) || !isIsoDate(form.end)) { setFormError('Enter a valid start and end date.'); return }
    if (form.end < form.start) { setFormError('End date cannot be before start date.'); return }
    if (dialog.mode === 'edit') setEvents((items) => items.map((item) => item.id === dialog.id ? {...item,...form,title:form.title.trim()} : item))
    else setEvents((items) => [...items,{id:String(Date.now()),...form,title:form.title.trim()}])
    close(true)
  }
  const remove = () => {
    if (!window.confirm('Delete this event?')) return
    setEvents((items) => items.filter((item) => item.id !== dialog.id))
    setDialog(null)
    setFormError('')
    requestAnimationFrame(() => openerRef.current?.focus())
  }
  const eventsFor = (date) => events.filter((item) => date >= item.start && date <= (item.end||item.start))

  return (
    <>
      <PageHeader eyebrow="Operations planning" title="Campaign calendar" description="Plan launches, fulfillment reviews and inventory events." action={{label:'Add event',icon:'plus',onClick:(e)=>openAdd(`${month.getFullYear()}-${String(month.getMonth()+1).padStart(2,'0')}-01`,e)}} />
      <section className="panel calendar-panel">
        <div className="calendar-toolbar"><h2>{month.toLocaleDateString(undefined,{month:'long',year:'numeric'})}</h2><div><button type="button" aria-label="Previous month" onClick={() => setMonth((value) => new Date(value.getFullYear(),value.getMonth()-1,1))}>‹</button><button type="button" onClick={() => setMonth(new Date())}>Today</button><button type="button" aria-label="Next month" onClick={() => setMonth((value) => new Date(value.getFullYear(),value.getMonth()+1,1))}>›</button></div></div>
        <div className="weekday-row">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((day) => <span key={day}>{day}</span>)}</div>
        <div className="calendar-grid">
          {cells.map((cell) => (
            <div key={cell.date} className={`calendar-day ${cell.outside?'outside':''}`}>
              <button type="button" className="day-button" aria-label={`Add event on ${cell.date}`} onClick={(event)=>openAdd(cell.date,event)}>{cell.day}</button>
              {eventsFor(cell.date).slice(0,2).map((item) => <button type="button" key={item.id} className="calendar-event" aria-label={`Edit event ${item.title}`} onClick={(event)=>openEdit(item,event)}>{item.title}</button>)}
            </div>
          ))}
        </div>
      </section>
      {dialog && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if(event.target===event.currentTarget) close() }}><div ref={dialogRef} className="modal" role="dialog" aria-modal="true" aria-labelledby="event-dialog-title">
        <h2 id="event-dialog-title">{dialog.mode==='edit'?'Edit campaign event':'Add campaign event'}</h2>
        <form onSubmit={save} noValidate>
          <label>Event title<input ref={inputRef} required value={form.title} aria-describedby={formError?'event-form-error':undefined} onChange={(event)=>setForm((value)=>({...value,title:event.target.value}))}/></label>
          <div className="form-row"><label>Start<input type="date" required value={form.start} onChange={(event)=>setForm((value)=>({...value,start:event.target.value}))}/></label><label>End<input type="date" min={form.start} required value={form.end} onChange={(event)=>setForm((value)=>({...value,end:event.target.value}))}/></label></div>
          {formError&&<p id="event-form-error" className="form-error" role="alert">{formError}</p>}
          <div className="modal-actions">{dialog.mode==='edit'&&<button type="button" className="danger-button" onClick={remove}>Delete</button>}<button type="button" className="secondary-button" onClick={close}>Cancel</button><button type="submit" className="primary-button">Save event</button></div>
        </form>
      </div></div>}
    </>
  )
}
