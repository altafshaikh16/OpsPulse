import { useEffect, useMemo, useState } from 'react'
import './App.css'

const heatmap = [
  [1, 1, 1, 1, 1, 2, 2],
  [1, 1, 1, 2, 2, 2, 3],
  [1, 1, 2, 2, 2, 3, 3],
  [2, 2, 2, 3, 3, 3, 3],
]

const categories = ['Access & Identity', 'Network', 'Hardware', 'Software', 'User Onboarding']

const requestTypes = {
  'Access & Identity': ['New account access', 'Password reset', 'Access change'],
  Network: ['VPN connectivity', 'Wi-Fi issue', 'Network access'],
  Hardware: ['Laptop request', 'Printer issue', 'Hardware repair'],
  Software: ['Software installation', 'Application issue', 'License request'],
  'User Onboarding': ['New employee setup', 'Employee equipment', 'Account creation'],
}

function calculateAge(dateString) {
  const created = new Date(dateString)
  if (Number.isNaN(created.getTime())) return '-'

  const minutes = Math.max(0, Math.floor((Date.now() - created.getTime()) / 60000))

  if (minutes < 60) return `${minutes}m`
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h`
  return `${Math.floor(minutes / 1440)}d`
}

function mapTicket(ticket) {
  return {
    id: `NC-${String(ticket.id).padStart(4, '0')}`,
    backendId: ticket.id,
    subject: ticket.title,
    description: ticket.description,
    status: ticket.status,
    priority: ticket.priority,
    age: calculateAge(ticket.created_at),
    site: ticket.site || 'Unassigned',
    assignee: ticket.assignee || 'Unassigned',
  }
}

function App() {
  const [tickets, setTickets] = useState([])
  const [activeNav, setActiveNav] = useState('Dashboards')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [siteFilter, setSiteFilter] = useState('All')
  const [assigneeFilter, setAssigneeFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [step, setStep] = useState(1)
  const [category, setCategory] = useState('')
  const [requestType, setRequestType] = useState('')
  const [requestDetails, setRequestDetails] = useState('')
  const [requester, setRequester] = useState('')
  const [toast, setToast] = useState('')
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function loadTickets() {
    try {
      setLoading(true)
      setApiError('')

      const response = await fetch('/api/tickets/')

      if (!response.ok) {
        throw new Error(`API returned HTTP ${response.status}`)
      }

      const data = await response.json()
      setTickets(data.map(mapTicket))
    } catch (error) {
      setApiError(error.message || 'Unable to connect to the backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTickets()
  }, [])

  const filteredTickets = useMemo(() => tickets.filter((ticket) => {
    const matchesSearch = `${ticket.id} ${ticket.subject}`.toLowerCase().includes(search.toLowerCase())

    return matchesSearch
      && (statusFilter === 'All' || ticket.status === statusFilter)
      && (priorityFilter === 'All' || ticket.priority === priorityFilter)
      && (siteFilter === 'All' || ticket.site === siteFilter)
      && (assigneeFilter === 'All' || ticket.assignee === assigneeFilter)
  }), [tickets, search, statusFilter, priorityFilter, siteFilter, assigneeFilter])

  const statuses = [...new Set(tickets.map((ticket) => ticket.status))]
  const priorities = [...new Set(tickets.map((ticket) => ticket.priority))]
  const sites = [...new Set(tickets.map((ticket) => ticket.site))]
  const assignees = [...new Set(tickets.map((ticket) => ticket.assignee))]

  function notify(message) {
    setToast(message)
    window.clearTimeout(window.__opspulseToast)
    window.__opspulseToast = window.setTimeout(() => setToast(''), 2800)
  }

  async function submitRequest() {
    if (!category || !requestType || !requestDetails.trim() || !requester.trim()) {
      notify('Please complete all request details.')
      return
    }

    try {
      setSubmitting(true)

      const response = await fetch('/api/tickets/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: requestType,
          description: `${requestDetails.trim()}\n\nRequester: ${requester.trim()}\nCategory: ${category}`,
          priority: 'Medium',
          status: 'Open',
          assignee: '',
          site: 'AWS Mumbai',
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(JSON.stringify(errorData) || `HTTP ${response.status}`)
      }

      const savedTicket = await response.json()

      setTickets((current) => [mapTicket(savedTicket), ...current])
      setStep(1)
      setCategory('')
      setRequestType('')
      setRequestDetails('')
      setRequester('')
      notify(`Ticket ${mapTicket(savedTicket).id} created successfully!`)
    } catch (error) {
      notify(`Ticket creation failed: ${error.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  const navItems = ['Dashboards', 'Explore', 'Alerting', 'Clients']

  return (
    <div className="pulse-app">
      <header className="topbar">
        <a className="brand" href="#overview" onClick={() => setActiveNav('Dashboards')}>
          <span className="brand-primary">OPSPULSE</span>
          <span className="brand-secondary">IT OPERATIONS</span>
        </a>

        <nav className="top-navigation" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item}
              className={activeNav === item ? 'top-nav active' : 'top-nav'}
              onClick={() => {
                setActiveNav(item)
                if (item !== 'Dashboards') notify(`${item} section is coming in the next module.`)
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="top-controls">
          <span className="time-range">Last 24 hours</span>
          <span className="timezone">D3</span>
          <span className="top-avatar">AS</span>
          <span className="clock-label">API CONNECTED</span>
        </div>
      </header>

      <main className="dashboard-content">
        <section className="company-heading">
          <div>
            <div className="eyebrow">WORKSPACE / DASHBOARDS</div>
            <h1>OpsPulse Operations <span className="health-dot" /> <small>Healthy</small></h1>
            <p>Enterprise IT service desk and operations overview</p>
          </div>
          <span className="demo-label">● LIVE API DATA</span>
        </section>

        <section className="quick-actions panel">
          <div className="quick-title">
            <h2>Quick Actions</h2>
            <p>Common operations</p>
          </div>
          <div className="quick-buttons">
            <button onClick={() => notify('Approval workflow will be available in the next module.')}>Approve</button>
            <button onClick={() => notify('Information request workflow selected.')}>Provide info</button>
            <button onClick={() => notify('Scheduling workflow selected.')}>Schedule time</button>
            <button onClick={() => notify('Escalation workflow selected.')}>Escalate</button>
          </div>
        </section>

        <section className="workspace-grid">
          <article className="panel queue-panel">
            <div className="panel-heading">
              <div>
                <h2>Ticket Queue</h2>
                <p>Track and manage service requests</p>
              </div>
              <span className="record-count">{filteredTickets.length} tickets</span>
            </div>

            {apiError && (
              <div className="no-results">
                Backend connection error: {apiError}
                <button onClick={loadTickets}>Retry</button>
              </div>
            )}

            <div className="filters-row">
              <span className="filter-caption">Filters:</span>

              <select aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="All">Status: All</option>
                {statuses.map((value) => <option key={value}>{value}</option>)}
              </select>

              <select aria-label="Filter by priority" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                <option value="All">Priority: All</option>
                {priorities.map((value) => <option key={value}>{value}</option>)}
              </select>

              <select aria-label="Filter by site" value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)}>
                <option value="All">Site: All</option>
                {sites.map((value) => <option key={value}>{value}</option>)}
              </select>

              <select aria-label="Filter by assignee" value={assigneeFilter} onChange={(e) => setAssigneeFilter(e.target.value)}>
                <option value="All">Assignee: All</option>
                {assignees.map((value) => <option key={value}>{value}</option>)}
              </select>
            </div>

            <div className="search-row">
              <input
                type="search"
                placeholder="Search ticket ID or subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search tickets"
              />
              <button onClick={() => {
                setStatusFilter('All')
                setPriorityFilter('All')
                setSiteFilter('All')
                setAssigneeFilter('All')
                setSearch('')
              }}>Reset filters</button>
            </div>

            <div className="ticket-table-wrap">
              <table className="ticket-table">
                <thead>
                  <tr><th>ID</th><th>Subject</th><th>Status</th><th>Priority</th><th>Age</th></tr>
                </thead>
                <tbody>
                  {loading && (
                    <tr><td colSpan="5" className="no-results">Loading tickets from backend...</td></tr>
                  )}

                  {!loading && filteredTickets.map((ticket) => (
                    <tr key={ticket.backendId}>
                      <td className="ticket-number">{ticket.id}</td>
                      <td className="subject-cell">
                        {ticket.subject}
                        <small>{ticket.site} · {ticket.assignee}</small>
                      </td>
                      <td>
                        <span className={`ticket-status ${ticket.status.toLowerCase().replaceAll(' ', '-')}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td>
                        <span className={`priority-tag ${ticket.priority.toLowerCase()}`}>
                          <i />{ticket.priority}
                        </span>
                      </td>
                      <td className="ticket-age">{ticket.age}</td>
                    </tr>
                  ))}

                  {!loading && !apiError && filteredTickets.length === 0 && (
                    <tr><td colSpan="5" className="no-results">No matching tickets found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="queue-footer">
              Showing {filteredTickets.length} of {tickets.length} database tickets
            </div>
          </article>

          <div className="right-column">
            <article className="panel request-panel">
              <div className="panel-heading">
                <div>
                  <h2>New Request</h2>
                  <p>Create a service desk ticket</p>
                </div>
                <span className="step-indicator">STEP {step} / 3</span>
              </div>

              <div className="step-list">
                <div className={step === 1 ? 'step-card selected' : 'step-card'}>
                  <span className="step-number">1</span>
                  <div><strong>Choose a category</strong><small>{category || 'Select the type of support needed'}</small></div>
                  <span className="step-chevron">›</span>
                </div>

                {step === 1 && (
                  <div className="step-options">
                    {categories.map((item) => (
                      <button key={item} className={category === item ? 'choice selected-choice' : 'choice'} onClick={() => {
                        setCategory(item)
                        setRequestType('')
                        setStep(2)
                      }}>{item}</button>
                    ))}
                  </div>
                )}

                <div className={step === 2 ? 'step-card selected' : 'step-card'}>
                  <span className="step-number">2</span>
                  <div><strong>Select a request</strong><small>{requestType || 'Choose a specific request'}</small></div>
                  <span className="step-chevron">›</span>
                </div>

                {step === 2 && (
                  <div className="step-options">
                    {(requestTypes[category] || []).map((item) => (
                      <button key={item} className={requestType === item ? 'choice selected-choice' : 'choice'} onClick={() => {
                        setRequestType(item)
                        setStep(3)
                      }}>{item}</button>
                    ))}
                    <button className="back-link" onClick={() => setStep(1)}>← Back to categories</button>
                  </div>
                )}

                <div className={step === 3 ? 'step-card selected' : 'step-card'}>
                  <span className="step-number">3</span>
                  <div><strong>Details & submit</strong><small>{step === 3 ? 'Add information about your request' : 'Describe the issue and requester'}</small></div>
                  <span className="step-chevron">›</span>
                </div>

                {step === 3 && (
                  <div className="request-fields">
                    <input value={requester} onChange={(e) => setRequester(e.target.value)} placeholder="Your name" aria-label="Your name" />
                    <textarea value={requestDetails} onChange={(e) => setRequestDetails(e.target.value)} placeholder="Describe your request..." aria-label="Request details" rows="3" />
                    <div className="form-actions">
                      <button className="back-link" onClick={() => setStep(2)}>Back</button>
                      <button className="submit-request" onClick={submitRequest} disabled={submitting}>
                        {submitting ? 'Saving...' : 'Submit request →'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {step === 1 && (
                <div className="request-shortcuts">
                  <button onClick={() => { setCategory('User Onboarding'); setRequestType('New employee setup'); setStep(3) }}>User Onboarding</button>
                  <button onClick={() => { setCategory('Access & Identity'); setRequestType('Access change'); setStep(3) }}>Access Change</button>
                </div>
              )}
            </article>

            <article className="panel sla-panel">
              <div className="panel-heading">
                <div>
                  <h2>SLA Heatmap & Ticket Aging</h2>
                  <p>Illustrative SLA risk by hour / day</p>
                </div>
                <span className="heatmap-key">LOW → HIGH RISK</span>
              </div>

              <div className="heatmap-grid">
                {heatmap.flatMap((row, rowIndex) => row.map((risk, colIndex) => (
                  <span key={`${rowIndex}-${colIndex}`} className={`heat-cell risk-${risk}`} title={`Risk level ${risk}`} />
                )))}
              </div>

              <div className="heatmap-labels"><span>Morning</span><span>Afternoon</span><span>Evening</span></div>

              <div className="aging-heading">Ticket aging buckets <span>Sample data</span></div>

              <div className="aging-item">
                <div className="aging-track"><span className="aging-fill age-green" style={{ width: '55%' }} /><b>0–2d</b></div><strong>55%</strong>
              </div>
              <div className="aging-item">
                <div className="aging-track"><span className="aging-fill age-orange" style={{ width: '28%' }} /><b>3–7d</b></div><strong>28%</strong>
              </div>
              <div className="aging-item">
                <div className="aging-track"><span className="aging-fill age-red" style={{ width: '17%' }} /><b>8+d</b></div><strong>17%</strong>
              </div>

              <div className="sla-note">SLA heatmap and aging buckets are illustrative sample data.</div>
            </article>
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>OpsPulse · Enterprise IT Operations Platform</span>
          <span>React + Django REST API · Database connected</span>
        </footer>
      </main>

      {toast && <div className="toast-message" role="status">{toast}</div>}
    </div>
  )
}

export default App
