import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, CircleDollarSign, UsersRound, UserRoundMinus } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import MetricCard from '../components/MetricCard'

const pretty = (number) => Number(number ?? 0).toLocaleString('en-US')
const percent = (number) => `${Number(number ?? 0).toFixed(1)}%`
const featureLabel = (name) => name.replace(/^(num|cat)__/, '').replaceAll('_', ' · ')

const tooltipStyle = {
  contentStyle: { background: '#18242b', color: '#f7f8f4', border: 'none', borderRadius: 12, boxShadow: '0 18px 45px #10202733' },
  labelStyle: { color: '#fff', fontWeight: 700, marginBottom: 6 },
  itemStyle: { color: '#cafd7b' },
}

export default function Overview({ dashboard, onExplore }) {
  const { kpis, charts, global_feature_importance: importance = [] } = dashboard
  const departments = [...(charts.by_department ?? [])].sort((a, b) => b.attrition_rate - a.attrition_rate)
  const overtime = charts.by_overtime ?? []
  const satisfaction = [...(charts.by_job_satisfaction ?? [])].sort((a, b) => Number(a.name) - Number(b.name))
  const maxOvertime = Math.max(1, ...overtime.map((item) => Number(item.attrition_rate)))

  return (
    <div className="page-enter">
      <div className="page-intro"><div><span className="eyebrow"><span className="eyebrow-line" /> THE PEOPLE PICTURE / 01</span><h1>Workforce <em>overview.</em></h1><p>A clear view of the people, patterns, and signals behind your workforce.</p></div><div className="dataset-badge"><span className="live-dot" /> DATASET CONNECTED <small>{pretty(kpis.total_employees)} RECORDS</small></div></div>

      <section className="hero-panel">
        <div className="hero-copy"><div className="hero-label">WORKFORCE SIGNAL / ATTRITION</div><h2>Discover the <em>signals</em><br /> behind the numbers.</h2><p>Explore actual attrition patterns across departments, workload, and satisfaction.</p><button type="button" className="hero-cta" onClick={onExplore}>Explore retention lab <ArrowUpRight size={17} /></button></div>
        <div className="hero-highlight"><div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" /><span>ATTRITION RATE</span><strong>{percent(kpis.attrition_rate)}</strong><div className="hero-highlight-bottom"><span>{pretty(kpis.left_employees)} departures</span><ArrowDownRight size={24} /></div></div>
      </section>

      <section aria-label="Key performance indicators" className="metrics-grid">
        <MetricCard eyebrow="TOTAL WORKFORCE" value={pretty(kpis.total_employees)} detail="Employees in dataset" icon={UsersRound} index={1} />
        <MetricCard eyebrow="DEPARTURES" value={pretty(kpis.left_employees)} detail="Actual attrition: Yes" icon={UserRoundMinus} accent index={2} />
        <MetricCard eyebrow="RETAINED" value={pretty(kpis.stayed_employees)} detail="Actual attrition: No" icon={BriefcaseBusiness} index={3} />
        <MetricCard eyebrow="AVG. MONTHLY INCOME" value={pretty(Math.round(kpis.avg_monthly_income))} detail="Dataset income units" icon={CircleDollarSign} index={4} />
      </section>

      <section className="insights-grid" aria-label="Attrition analysis">
        <article className="panel chart-panel">
          <div className="panel-heading"><div><span className="section-kicker">01 / DEPARTMENT</span><h3>Where attrition happens</h3><p>Percentage of employees who left, by department.</p></div><span className="panel-tag">ACTUAL DATA</span></div>
          <div className="chart-container" role="img" aria-label="Bar chart of attrition rates by department">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departments} layout="vertical" margin={{ top: 4, right: 24, bottom: 2, left: 4 }}>
                <CartesianGrid stroke="#e8ebe5" horizontal={false} />
                <XAxis type="number" domain={[0, 'auto']} tickFormatter={(v) => `${v}%`} tick={{ fill: '#8a938e', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={150} tick={{ fill: '#46524c', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} formatter={(v) => [percent(v), 'Attrition rate']} />
                <Bar dataKey="attrition_rate" fill="#b7eb70" radius={[0, 7, 7, 0]} barSize={27} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel overtime-panel">
          <div className="panel-heading"><div><span className="section-kicker">02 / WORKLOAD</span><h3>The overtime signal</h3><p>Attrition rate for employees with and without overtime.</p></div><span className="panel-tag panel-tag-peach">COMPARISON</span></div>
          <div className="overtime-bars">
            {overtime.map((item, i) => (
              <div key={item.name} className="overtime-row"><div className="overtime-row-head"><span>{item.name === 'Yes' ? 'Working overtime' : 'No overtime'}</span><strong>{percent(item.attrition_rate)}</strong></div><div className="progress-track"><div className={`progress-fill ${i % 2 ? 'progress-peach' : ''}`} style={{ width: `${Number(item.attrition_rate) / maxOvertime * 100}%` }} /></div><span className="bar-subtext">{pretty(item.left)} of {pretty(item.total)} employees left</span></div>
            ))}
          </div>
          <div className="insight-foot"><div className="insight-spark">↗</div><p>Compare these groups to spot patterns. Association does not prove that overtime causes attrition.</p></div>
        </article>
      </section>

      <section className="insights-grid lower-grid" aria-label="Additional insights">
        <article className="panel chart-panel">
          <div className="panel-heading"><div><span className="section-kicker">03 / EMPLOYEE EXPERIENCE</span><h3>Satisfaction patterns</h3><p>Attrition rate across job satisfaction scores.</p></div><span className="panel-tag">SCORE 1–4</span></div>
          <div className="chart-container chart-container-small" role="img" aria-label="Bar chart of attrition rate by job satisfaction score">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={satisfaction} margin={{ top: 12, right: 15, bottom: 2, left: -16 }}>
                <CartesianGrid stroke="#e8ebe5" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#46524c', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => `${v}%`} tick={{ fill: '#8a938e', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} formatter={(v) => [percent(v), 'Attrition rate']} />
                <Bar dataKey="attrition_rate" radius={[7, 7, 0, 0]} maxBarSize={52}>
                  {satisfaction.map((item, index) => <Cell key={item.name} fill={index === 0 ? '#e7a48e' : '#b7dcb2'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel feature-panel">
          <div className="panel-heading"><div><span className="section-kicker">04 / MODEL EXPLAINABILITY</span><h3>Inside the prediction</h3><p>Top encoded features by average absolute contribution.</p></div><span className="panel-tag">LOG-ODDS</span></div>
          <div className="feature-list">
            {importance.slice(0, 5).map((item, index) => (
              <div className="feature-row" key={item.feature}><span className="feature-rank">0{index + 1}</span><span className="feature-name" title={item.feature}>{featureLabel(item.feature)}</span><strong>{Number(item.importance).toFixed(3)}</strong></div>
            ))}
          </div>
          <p className="feature-disclaimer">These are model contributions, not proven causes of employee departure.</p>
        </article>
      </section>

    </div>
  )
}
