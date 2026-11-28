import { useEffect, useState } from 'react'
import { AlertCircle, RefreshCcw } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import RetentionLab from './pages/RetentionLab'

export default function App() {
  const [page, setPage] = useState('overview')
  const [dashboard, setDashboard] = useState(null)
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadData() {
      try {
        const urls = ['/dashboard_summary.json', '/employees.json']
        const responses = await Promise.all(
          urls.map((url) => fetch(url, { signal: controller.signal }))
        )
        for (const response of responses) {
          if (!response.ok) throw new Error(`Couldn't load ${response.url} (${response.status})`)
        }
        const [summary, people] = await Promise.all(responses.map((res) => res.json()))
        if (!summary?.kpis || !summary?.charts || !Array.isArray(people)) {
          throw new Error('The dashboard JSON files have an unexpected format.')
        }
        setDashboard(summary)
        setEmployees(people)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadData()
    return () => controller.abort()
  }, [])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Sidebar page={page} onNavigate={setPage} />
      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumb">WORKSPACE <span>/</span> PEOPLE INTELLIGENCE <span>/</span> <b>{page === 'overview' ? 'OVERVIEW' : 'RETENTION LAB'}</b></div>
          <div className="topbar-status"><span className="live-dot" /> SYNTHETIC DATA</div>
        </header>
        <main id="main-content" className="main-content">
          {loading ? (
            <div className="state-panel" role="status"><div className="loading-mark" /><h2>Getting your workspace ready...</h2><p>Loading the dashboard data.</p></div>
          ) : error ? (
            <div className="state-panel" role="alert">
              <AlertCircle size={32} color="#d76f58" />
              <h2>We couldn't load your data.</h2>
              <p>{error}</p>
              <p>Check that Vite serves <code>/dashboard_summary.json</code> and <code>/employees.json</code>.</p>
              <button className="action-button" type="button" onClick={() => window.location.reload()}><RefreshCcw size={16} /> Try again</button>
            </div>
          ) : page === 'overview' ? (
            <Overview dashboard={dashboard} onExplore={() => setPage('retention')} />
          ) : (
            <RetentionLab employees={employees} />
          )}
        </main>
        <footer className="footer-note">Model scores are illustrative and must not be used for real employment decisions.</footer>
      </div>
    </div>
  )
}
