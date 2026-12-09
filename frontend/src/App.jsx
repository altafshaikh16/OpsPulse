import { useState } from 'react'
import './App.css'

const navigation = [
  { name: 'Overview', icon: '◫' },
  { name: 'Incidents', icon: '⚠' },
  { name: 'Service Desk', icon: '▤' },
  { name: 'Infrastructure', icon: '▦' },
  { name: 'Deployments', icon: '⇧' },
]

const tickets = [
  { id: 'INC-1042', title: 'Production API response delay', service: 'Backend API', priority: 'Critical', status: 'Investigating', assignee: 'AS' },
  { id: 'INC-1041', title: 'Database connection timeout', service: 'PostgreSQL', priority: 'High', status: 'In Progress', assignee: 'RK' },
  { id: 'INC-1040', title: 'User authentication issue', service: 'Authentication', priority: 'Medium', status: 'Open', assignee: 'MK' },
  { id: 'INC-1039', title: 'Frontend deployment request', service: 'Frontend', priority: 'Low', status: 'Resolved', assignee: 'AS' },
]

const services = [
  { name: 'Frontend Application', detail: 'React · Port 5173', status: 'Healthy', icon: '◈' },
  { name: 'Web Server', detail: 'Nginx · Port 80', status: 'Healthy', icon: '▤' },
  { name: 'Docker Engine', detail: 'Container Runtime', status: 'Healthy', icon: '▣' },
  { name: 'Jenkins Pipeline', detail: 'CI/CD · Port 8080', status: 'Pending', icon: '⟳' },
]

const deployments = [
  { version: 'v2.0.0', name: 'Enterprise dashboard development', time: 'Latest build', status: 'In Progress' },
  { version: 'v1.0.0', name: 'Initial OpsPulse frontend', time: 'Previous build', status: 'Success' },
  { version: 'v0.9.0', name: 'EC2 environment preparation', time: 'Earlier build', status: 'Success' },
]

function MetricCard({ label, value, unit, change, icon, color, progress }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <span className={`metric-icon ${color}`}>{icon}</span>
      </div>
      <div className="metric-value">{value}<small>{unit}</small></div>
      <div className="metric-bottom">
        {progress !== undefined ? (
          <div className="metric-progress">
            <span style={{ width: `${progress}%` }} />
          </div>
        ) : null}
        <span>{change}</span>
      </div>
    </article>
  )
}

function Status({ value }) {
  const type = value.toLowerCase().replaceAll(' ', '-')
  return <span className={`status-pill ${type}`}><i />{value}</span>
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filteredTickets = tickets.filter((ticket) => {
    const matchesFilter = filter === 'All' || ticket.priority === filter
    const matchesSearch = `${ticket.id} ${ticket.title} ${ticket.service}`
      .toLowerCase()
      .includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="ops-shell">
      <aside className="ops-sidebar">
        <div className="ops-brand">
          <div className="ops-logo">O</div>
          <div>
            <h2>OpsPulse</h2>
            <span>OPERATIONS PLATFORM</span>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="ops-navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`ops-nav-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
              {item.name === 'Incidents' && <span className="nav-count">3</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="environment-card">
            <span className="environment-indicator" />
            <div>
              <strong>Development</strong>
              <small>AWS EC2 Environment</small>
            </div>
          </div>
          <div className="profile-card">
            <div className="profile-avatar">AS</div>
            <div>
              <strong>Administrator</strong>
              <small>DevOps Engineer</small>
            </div>
            <span className="profile-menu">•••</span>
          </div>
        </div>
      </aside>

      <main className="ops-main">
        <header className="ops-header">
          <div>
            <div className="breadcrumb">Workspace <span>/</span> {activePage}</div>
            <h1>{activePage === 'Overview' ? 'Operations Overview' : activePage}</h1>
            <p>Monitor and manage your IT operations from one place.</p>
          </div>
          <div className="header-actions">
            <span className="environment-badge"><i /> DEMO ENVIRONMENT</span>
            <button className="notification-button" aria-label="Notifications">♧<b /></button>
            <div className="header-avatar">AS</div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span className="banner-eyebrow">OPERATIONS CONTROL CENTER</span>
            <h2>Good day, Administrator 👋</h2>
            <p>Here is your infrastructure and service operations snapshot.</p>
          </div>
          <div className="banner-date">
            <span>ENVIRONMENT STATUS</span>
            <strong><i /> Operational overview</strong>
            <small>Sample dashboard data</small>
          </div>
        </section>

        <section className="section-title">
          <div>
            <h2>Key performance indicators</h2>
            <p>Illustrative metrics for the OpsPulse interface</p>
          </div>
          <span className="period-label">DEMO SNAPSHOT</span>
        </section>

        <section className="metrics-grid">
          <MetricCard label="OPEN INCIDENTS" value="12" unit="" change="Sample incident count" icon="⚠" color="purple" progress={65} />
          <MetricCard label="CRITICAL ALERTS" value="03" unit="" change="Sample alert count" icon="!" color="red" progress={30} />
          <MetricCard label="SLA COMPLIANCE" value="98.5" unit="%" change="Illustrative performance" icon="◷" color="green" progress={98} />
          <MetricCard label="SERVICES HEALTHY" value="03" unit="/04" change="3 healthy · 1 pending" icon="◇" color="blue" progress={75} />
        </section>

        <section className="dashboard-grid">
          <article className="ops-panel incident-panel">
            <div className="panel-header">
              <div>
                <h2>Incident management</h2>
                <p>Recent incidents requiring attention</p>
              </div>
              <button className="text-action" onClick={() => setActivePage('Incidents')}>View all →</button>
            </div>

            <div className="ticket-toolbar">
              <div className="ticket-filters">
                {['All', 'Critical', 'High', 'Medium', 'Low'].map((item) => (
                  <button
                    key={item}
                    className={filter === item ? 'filter-active' : ''}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <input
                className="ticket-search"
                placeholder="Search incidents..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="table-container">
              <table className="incident-table">
                <thead>
                  <tr>
                    <th>INCIDENT</th>
                    <th>SERVICE</th>
                    <th>PRIORITY</th>
                    <th>STATUS</th>
                    <th>OWNER</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTickets.map((ticket) => (
                    <tr key={ticket.id}>
                      <td>
                        <strong className="ticket-id">{ticket.id}</strong>
                        <span className="ticket-title">{ticket.title}</span>
                      </td>
                      <td>{ticket.service}</td>
                      <td><Status value={ticket.priority} /></td>
                      <td><Status value={ticket.status} /></td>
                      <td><span className="assignee">{ticket.assignee}</span></td>
                    </tr>
                  ))}
                  {filteredTickets.length === 0 && (
                    <tr><td colSpan="5" className="empty-state">No matching incidents found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>

          <article className="ops-panel sla-panel">
            <div className="panel-header">
              <div>
                <h2>SLA performance</h2>
                <p>Illustrative service-level metrics</p>
              </div>
              <span className="panel-menu">•••</span>
            </div>

            <div className="sla-score">
              <div className="sla-ring">
                <div><strong>98.5%</strong><small>Compliance</small></div>
              </div>
            </div>

            <div className="sla-legend">
              <div><span className="legend-dot green-dot" />Within SLA <strong>197</strong></div>
              <div><span className="legend-dot orange-dot" />At risk <strong>08</strong></div>
              <div><span className="legend-dot red-dot" />Breached <strong>03</strong></div>
            </div>
            <p className="demo-note">Sample SLA data · Not connected to a live ticketing system</p>
          </article>
        </section>

        <section className="lower-grid">
          <article className="ops-panel service-panel">
            <div className="panel-header">
              <div>
                <h2>Infrastructure health</h2>
                <p>Configured platform components</p>
              </div>
              <button className="text-action" onClick={() => setActivePage('Infrastructure')}>View details →</button>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <div className="service-item" key={service.name}>
                  <div className="service-icon">{service.icon}</div>
                  <div className="service-description">
                    <strong>{service.name}</strong>
                    <small>{service.detail}</small>
                  </div>
                  <Status value={service.status} />
                </div>
              ))}
            </div>
          </article>

          <article className="ops-panel deployment-panel">
            <div className="panel-header">
              <div>
                <h2>Recent deployments</h2>
                <p>Application release activity</p>
              </div>
              <button className="text-action" onClick={() => setActivePage('Deployments')}>View all →</button>
            </div>
            <div className="deployment-list">
              {deployments.map((deployment) => (
                <div className="deployment-item" key={deployment.version}>
                  <div className="deployment-symbol">⇧</div>
                  <div className="deployment-info">
                    <strong>{deployment.name}</strong>
                    <small>{deployment.version} · {deployment.time}</small>
                  </div>
                  <Status value={deployment.status} />
                </div>
              ))}
            </div>
          </article>
        </section>

        <footer className="ops-footer">
          <span>OpsPulse <i>·</i> Enterprise IT Operations Platform</span>
          <span>Portfolio project <i>·</i> React + Vite</span>
        </footer>
      </main>
    </div>
  )
}

export default App
