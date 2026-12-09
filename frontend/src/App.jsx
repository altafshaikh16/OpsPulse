import './App.css'

const services = [
  { name: 'Frontend Application', type: 'React + Vite', status: 'Healthy', port: '5173' },
  { name: 'Web Server', type: 'Nginx', status: 'Healthy', port: '80' },
  { name: 'Docker Engine', type: 'Container Runtime', status: 'Healthy', port: '2375' },
  { name: 'CI/CD Pipeline', type: 'Jenkins', status: 'Pending', port: '8080' },
]

const deployments = [
  { version: 'v1.0.0', name: 'OpsPulse frontend initialized', time: 'Just now', status: 'Success' },
  { version: 'v0.9.0', name: 'EC2 environment prepared', time: 'Earlier today', status: 'Success' },
  { version: 'v0.8.0', name: 'Docker engine installed', time: 'Earlier today', status: 'Success' },
]

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">O</div>
          <div>
            <h2>OpsPulse</h2>
            <span>DEVOPS PLATFORM</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav>
          <a className="nav-item active" href="#overview"><span>▦</span> Overview</a>
          <a className="nav-item" href="#services"><span>◈</span> Services</a>
          <a className="nav-item" href="#deployments"><span>⇧</span> Deployments</a>
          <a className="nav-item" href="#infrastructure"><span>▤</span> Infrastructure</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="environment">
            <span className="online-dot"></span>
            <div>
              <strong>Development</strong>
              <small>AWS EC2 Environment</small>
            </div>
          </div>
          <div className="user-profile">
            <div className="avatar">AS</div>
            <div><strong>Administrator</strong><small>DevOps Engineer</small></div>
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / <strong>Overview</strong></div>
            <h1>Infrastructure Overview</h1>
            <p className="subtitle">Monitor your application and infrastructure in one place.</p>
          </div>
          <div className="topbar-right">
            <span className="live-label"><span className="online-dot"></span> DEMO ENVIRONMENT</span>
            <div className="avatar">AS</div>
          </div>
        </header>

        <section className="notice">
          <span className="notice-icon">ⓘ</span>
          <div><strong>Demo dashboard</strong><p>Metrics shown here are sample values. Live server monitoring will be connected in a later phase.</p></div>
        </section>

        <section className="section-heading">
          <div><h2>System summary</h2><p>Current infrastructure snapshot</p></div>
          <span className="updated">Last updated: Just now</span>
        </section>

        <section className="stats-grid">
          <article className="stat-card">
            <div className="stat-top"><span>CPU UTILIZATION</span><span className="stat-icon purple">⌁</span></div>
            <div className="stat-value">24<span>%</span></div>
            <div className="progress"><div className="progress-fill purple-fill" style={{ width: '24%' }} /></div>
            <small>Normal operating range</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>MEMORY USAGE</span><span className="stat-icon blue">▥</span></div>
            <div className="stat-value">38<span>%</span></div>
            <div className="progress"><div className="progress-fill blue-fill" style={{ width: '38%' }} /></div>
            <small>Within available capacity</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>APPLICATION UPTIME</span><span className="stat-icon green">◷</span></div>
            <div className="stat-value">99.9<span>%</span></div>
            <div className="stat-caption positive">● Demo availability indicator</div>
            <small>Sample value, not measured uptime</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>ACTIVE SERVICES</span><span className="stat-icon orange">◈</span></div>
            <div className="stat-value">3<span>/4</span></div>
            <div className="stat-caption">3 healthy · 1 pending</div>
            <small>Service configuration overview</small>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel" id="services">
            <div className="panel-heading">
              <div><h2>Service health</h2><p>Configured platform components</p></div>
              <span className="tag">4 SERVICES</span>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <div className="service-row" key={service.name}>
                  <div className="service-symbol">▣</div>
                  <div className="service-info"><strong>{service.name}</strong><small>{service.type} · Port {service.port}</small></div>
                  <span className={`status ${service.status === 'Healthy' ? 'healthy' : 'pending'}`}><i />{service.status}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel" id="infrastructure">
            <div className="panel-heading">
              <div><h2>Infrastructure</h2><p>Environment configuration</p></div>
              <span className="tag">AWS</span>
            </div>
            <div className="infra-list">
              <div><span>Cloud provider</span><strong>Amazon Web Services</strong></div>
              <div><span>Compute</span><strong>EC2 Instance</strong></div>
              <div><span>Operating system</span><strong>Ubuntu 26.04 LTS</strong></div>
              <div><span>Container platform</span><strong>Docker 29.1.3</strong></div>
              <div><span>Frontend</span><strong>React + Vite</strong></div>
              <div><span>Deployment</span><strong className="in-progress">In progress</strong></div>
            </div>
          </article>
        </section>

        <section className="panel deployments-panel" id="deployments">
          <div className="panel-heading">
            <div><h2>Recent activity</h2><p>Project setup and deployment history</p></div>
            <span className="tag">LATEST EVENTS</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>VERSION</th><th>ACTIVITY</th><th>TIME</th><th>STATUS</th></tr></thead>
              <tbody>
                {deployments.map((item) => (
                  <tr key={item.version}>
                    <td className="version">{item.version}</td>
                    <td>{item.name}</td>
                    <td className="muted">{item.time}</td>
                    <td><span className="status healthy"><i />{item.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer>OpsPulse <span>·</span> DevOps Portfolio Project <span>·</span> Built with React</footer>
      </main>
    </div>
  )
}

export default App
