import Icon from './Icons'

export default function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="page-header">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {action && <button type="button" className="primary-button" onClick={action.onClick}><Icon name={action.icon || 'plus'} size={17}/>{action.label}</button>}
    </div>
  )
}
