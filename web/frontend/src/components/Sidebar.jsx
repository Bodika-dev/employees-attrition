import { Activity, ChartNoAxesCombined, FlaskConical } from 'lucide-react'

const items = [
  { key: 'overview', label: 'Overview', icon: ChartNoAxesCombined },
  { key: 'retention', label: 'Retention Lab', icon: FlaskConical },
]

export default function Sidebar({ page, onNavigate }) {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <div className="brand-area">
        <div className="brand-lockup">
          <div className="brand-mark"><Activity size={22} strokeWidth={2.7} /></div>
          <span>PULSE<span className="brand-period">.</span></span>
        </div>
        <p>HR ANALYTICS</p>
      </div>

      <div className="sidebar-section-name">EXPLORE</div>
      <nav className="sidebar-nav" aria-label="Workspace">
        {items.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            className={`nav-item ${page === key ? 'active' : ''}`}
            onClick={() => onNavigate(key)}
            aria-current={page === key ? 'page' : undefined}
          >
            <Icon size={19} strokeWidth={1.9} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <p className="sidebar-disclaimer">Synthetic HR data<br />Educational demo only</p>
    </aside>
  )
}
