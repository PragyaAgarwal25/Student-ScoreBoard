function Header({ total, pass, fail, avg }) {
  return (
    <header className="header">
      <h1 className="header-title">🎓 Student Scoreboard</h1>
      <p className="header-subtitle">Manage students · Update scores · Track pass/fail status</p>

      <div className="stats-grid">
        <div className="stat-card total">
          <p className="stat-label">Total</p>
          <p className="stat-value total">{total}</p>
        </div>
        <div className="stat-card pass">
          <p className="stat-label">Passed</p>
          <p className="stat-value pass">{pass}</p>
        </div>
        <div className="stat-card fail">
          <p className="stat-label">Failed</p>
          <p className="stat-value fail">{fail}</p>
        </div>
        <div className="stat-card avg">
          <p className="stat-label">Average</p>
          <p className="stat-value avg">{avg}%</p>
        </div>
      </div>
    </header>
  )
}

export default Header
