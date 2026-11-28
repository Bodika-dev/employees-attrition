export default function MetricCard({ eyebrow, value, detail, icon: Icon, accent = false, index }) {
  return (
    <article className={`metric-card ${accent ? 'metric-card-accent' : ''}`}>
      <div className="metric-top"><span>{eyebrow}</span><Icon size={19} strokeWidth={1.8} /></div>
      <div className="metric-value">{value}</div>
      <div className="metric-bottom"><span>{detail}</span><span className="metric-index">0{index}</span></div>
    </article>
  )
}
