import { useState } from 'react'
import PageHeader from '../components/PageHeader'

export default function Components() {
  const [feedback,setFeedback] = useState('Component showcase only. These actions are local previews.')
  return (
    <>
      <PageHeader eyebrow="Design system" title="Action components" description="Reusable NEXORA interface patterns." />
      <div className="feedback" role="status">{feedback}</div>
      <section className="panel component-panel"><h2>Button variants</h2><div className="button-grid">
        <button type="button" className="primary-button" onClick={()=>setFeedback('Primary action preview activated.')}>Primary action</button>
        <button type="button" className="secondary-button" onClick={()=>setFeedback('Secondary action preview activated.')}>Secondary action</button>
        <button type="button" className="danger-button" onClick={()=>setFeedback('Destructive action preview activated.')}>Destructive action</button>
      </div></section>
    </>
  )
}
