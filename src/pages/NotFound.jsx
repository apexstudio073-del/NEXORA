import { Link } from 'react-router-dom'

export default function NotFound() {
  return <main className="not-found"><p className="eyebrow">404 · NEXORA</p><h1>This workspace page does not exist</h1><p>Return to the operations dashboard to continue.</p><Link className="primary-button" to="/">Back to operations</Link></main>
}
