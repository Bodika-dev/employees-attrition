import { useMemo, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Filter, Search, SlidersHorizontal, UserRoundSearch } from 'lucide-react'

const pretty = (value) => Number(value ?? 0).toLocaleString('en-US')
const pct = (value) => `${(Number(value ?? 0) * 100).toFixed(1)}%`
const cleanFeature = (name) => name.replace(/^(num|cat)__/, '').replaceAll('_', ' · ')

export default function RetentionLab({ employees }) {
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('all')
  const [flaggedOnly, setFlaggedOnly] = useState(false)
  const [limit, setLimit] = useState(5)
  const [selectedId, setSelectedId] = useState(null)
  const [factorView, setFactorView] = useState('increase')

  const departments = useMemo(() => [...new Set(employees.map((p) => p.department))].sort(), [employees])
  const flaggedCount = useMemo(() => employees.filter((p) => p.flagged_for_review).length, [employees])
  const filtered = useMemo(() => employees.filter((p) => {
    const matchesSearch = `${p.employee_number} ${p.department} ${p.job_role}`.toLowerCase().includes(query.toLowerCase().trim())
    return matchesSearch && (department === 'all' || p.department === department) && (!flaggedOnly || p.flagged_for_review)
  }), [employees, query, department, flaggedOnly])
  const shown = filtered.slice(0, limit)
  const selected = shown.find((p) => p.employee_number === selectedId) ?? shown[0]
  const activeFactors = factorView === 'increase'
    ? (selected?.top_increasing_factors ?? []).slice(0, 5)
    : (selected?.top_decreasing_factors ?? []).slice(0, 5)

  return (
    <div className="page-enter">
      <div className="page-intro"><div><span className="eyebrow"><span className="eyebrow-line" /> EMPLOYEE INTELLIGENCE / 02</span><h1>Retention <em>lab.</em></h1><p>Explore modeled attrition scores and the features behind each prediction.</p></div><div className="dataset-badge"><span className="live-dot" /> DEMO PREDICTIONS <small>THRESHOLD: 30%</small></div></div>

      <section className="retention-hero"><div><span className="hero-label">PREDICTION EXPLORER</span><h2>Every person has<br /> a <em>different story.</em></h2><p>Understand model signals, without mistaking them for confirmed outcomes.</p></div><div className="retention-hero-stat"><span>FLAGGED FOR REVIEW</span><strong>{pretty(flaggedCount)}</strong><small>of {pretty(employees.length)} records · provisional rule</small></div></section>

      <div className="retention-content">
        <section className="panel people-panel">
          <div className="panel-heading people-heading"><div><span className="section-kicker">EMPLOYEE EXPLORER</span><h3>Explore the workforce</h3><p>Sorted by highest predicted probability.</p></div><span className="panel-tag">{pretty(filtered.length)} MATCHES</span></div>
          <div className="filter-bar">
            <label className="search-box"><Search size={17} /><span className="sr-only">Search employee</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search employee ID, role..." /></label>
            <label className="dept-select"><Filter size={16} /><span className="sr-only">Department</span><select value={department} onChange={(e) => setDepartment(e.target.value)}><option value="all">All departments</option>{departments.map((d) => <option key={d} value={d}>{d}</option>)}</select></label>
            <label className="flag-filter"><input type="checkbox" checked={flaggedOnly} onChange={(e) => setFlaggedOnly(e.target.checked)} /><span>Review flags only</span></label>
          </div>
          <div className="table-controls"><span><SlidersHorizontal size={14} /> SHOW TOP</span><div className="count-toggle"><button className={limit === 5 ? 'selected' : ''} type="button" onClick={() => setLimit(5)}>5</button><button className={limit === 10 ? 'selected' : ''} type="button" onClick={() => setLimit(10)}>10</button></div></div>
          <div className="table-scroll"><table className="people-table"><thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>PREDICTED SCORE</th><th>REVIEW FLAG</th><th aria-label="Select" /></tr></thead><tbody>
            {shown.map((person) => <tr key={person.employee_number} className={selected?.employee_number === person.employee_number ? 'row-selected' : ''}><td><span className="employee-token">#{person.employee_number}</span><span className="employee-sub">{person.job_role}</span></td><td>{person.department}</td><td><span className="risk-value">{pct(person.attrition_probability)}</span><span className="risk-bar"><span style={{ width: pct(person.attrition_probability) }} /></span></td><td><span className={`flag-pill ${person.flagged_for_review ? 'flag-yes' : 'flag-no'}`}>{person.flagged_for_review ? 'Review' : 'Not flagged'}</span></td><td><button type="button" className="row-action" onClick={() => setSelectedId(person.employee_number)} aria-label={`View employee ${person.employee_number}`} aria-pressed={selected?.employee_number === person.employee_number}><ArrowUpRight size={17} /></button></td></tr>)}
          </tbody></table></div>
          {shown.length === 0 && <div className="empty-state">No employees match these filters. Try another search or department.</div>}
          <div className="table-foot">Showing {shown.length} of {pretty(filtered.length)} matching employees <span>MODEL SCORES • NOT ACTUAL OUTCOMES</span></div>
        </section>

        <aside className="person-detail" aria-label="Selected employee explanation">
          {selected ? <>
            <div className="detail-head"><div className="detail-avatar"><UserRoundSearch size={24} /></div><span>EMPLOYEE PROFILE / #{selected.employee_number}</span></div>
            <h3>Employee <span>#{selected.employee_number}</span></h3><p>{selected.job_role} · {selected.department}</p>
            <div className="detail-score">
              <div className="score-heading">
                <span>ATTRITION ESTIMATE</span>
                <strong>{pct(selected.attrition_probability)}</strong>
                <small>Predicted probability</small>
              </div>
              <span className={`detail-badge ${selected.flagged_for_review ? 'detail-badge-warm' : ''}`}>
                {selected.flagged_for_review ? 'Flagged for review' : 'Not flagged'}
              </span>
            </div>
            <div className="profile-facts">
              <div><span>JOB LEVEL</span><strong>{selected.job_level}</strong></div>
              <div><span>YEARS AT COMPANY</span><strong>{selected.years_at_company}</strong></div>
              <div><span>MONTHLY INCOME</span><strong>{pretty(selected.monthly_income)}</strong></div>
              <div><span>OVERTIME</span><strong>{selected.overtime}</strong></div>
            </div>
            <div className="factor-tabs" role="group" aria-label="Model contribution direction">
              <button type="button" className={factorView === 'increase' ? 'active' : ''} aria-pressed={factorView === 'increase'} onClick={() => setFactorView('increase')}>
                <ArrowUpRight size={16} /> Raises score
              </button>
              <button type="button" className={factorView === 'decrease' ? 'active' : ''} aria-pressed={factorView === 'decrease'} onClick={() => setFactorView('decrease')}>
                <ArrowDownRight size={16} /> Lowers score
              </button>
            </div>
            <div className="factor-list" aria-live="polite">
              {activeFactors.map((item) => (
                <div className="factor-item" key={item.feature}>
                  <span title={item.feature}>{cleanFeature(item.feature)}</span>
                  <strong>{Number(item.contribution) > 0 ? '+' : ''}{Number(item.contribution).toFixed(3)}</strong>
                </div>
              ))}
            </div>
            <div className="detail-notice">Contributions use log-odds, not percentages. They explain the model, not the reasons someone leaves.</div>
          </> : <div className="empty-state">Choose an employee to view their prediction.</div>}
        </aside>
      </div>
    </div>
  )
}
