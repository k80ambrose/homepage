import { useMemo, useState } from 'react'
import { contracts, AGENCIES, RISK_FACTORS, TOOL_NAME } from './data'

const money = (m) => `$${m.toFixed(1)}M`
const BANDS = ['High', 'Medium', 'Low']

function Badge({ band }) {
  return <span className={`crm-badge crm-badge-${band.toLowerCase()}`}>{band}</span>
}

function Bar({ value }) {
  return (
    <span className="crm-bar" aria-hidden="true">
      <span style={{ width: `${value}%` }} />
    </span>
  )
}

function Portfolio({ onOpen }) {
  const total = contracts.reduce((a, c) => a + c.ceiling, 0)
  const counts = Object.fromEntries(BANDS.map((b) => [b, contracts.filter((c) => c.band === b).length]))
  const expiring = contracts.filter((c) => c.monthsLeft <= 6).length
  const byAgency = AGENCIES.map((a) => {
    const list = contracts.filter((c) => c.agency === a)
    const avg = list.length ? Math.round(list.reduce((s, c) => s + c.score, 0) / list.length) : 0
    return { agency: a, n: list.length, avg }
  }).filter((x) => x.n)
  const top = [...contracts].sort((a, b) => b.score - a.score).slice(0, 4)

  return (
    <div className="crm-screen">
      <div className="crm-kpis">
        <div><span>Contracts tracked</span><strong>{contracts.length}</strong></div>
        <div><span>Total ceiling</span><strong>{money(total)}</strong></div>
        <div><span>High risk</span><strong>{counts.High}</strong></div>
        <div><span>Ending ≤ 6 mo</span><strong>{expiring}</strong></div>
      </div>

      <div className="crm-grid2">
        <div className="crm-card">
          <h4>Risk distribution</h4>
          <div className="crm-stack">
            {BANDS.map((b) => (
              <span key={b} className={`crm-seg crm-seg-${b.toLowerCase()}`} style={{ flex: counts[b] || 0.0001 }}>
                {counts[b] > 0 && counts[b]}
              </span>
            ))}
          </div>
          <div className="crm-legend">
            {BANDS.map((b) => <span key={b}><i className={`crm-dot crm-seg-${b.toLowerCase()}`} />{b}</span>)}
          </div>
          <h4 style={{ marginTop: '1.25rem' }}>Average score by agency</h4>
          <ul className="crm-rows">
            {byAgency.map((x) => (
              <li key={x.agency}>
                <span>{x.agency}</span><Bar value={x.avg} /><span className="crm-num">{x.avg}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="crm-card">
          <h4>Needs attention</h4>
          <ul className="crm-rows crm-click">
            {top.map((c) => (
              <li key={c.id} onClick={() => onOpen(c.id)}>
                <span><b>{c.program}</b><small>{c.id} · {c.agency}</small></span>
                <Badge band={c.band} /><span className="crm-num">{c.score}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function ContractList({ onOpen }) {
  const [q, setQ] = useState('')
  const [band, setBand] = useState('All')
  const [sort, setSort] = useState('score')
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return contracts
      .filter((c) => band === 'All' || c.band === band)
      .filter((c) => !needle || `${c.id} ${c.program} ${c.agency}`.toLowerCase().includes(needle))
      .sort((a, b) => (sort === 'score' ? b.score - a.score : a.monthsLeft - b.monthsLeft))
  }, [q, band, sort])

  return (
    <div className="crm-screen">
      <div className="crm-toolbar">
        <input placeholder="Search ID, program, agency" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={band} onChange={(e) => setBand(e.target.value)}>
          {['All', ...BANDS].map((b) => <option key={b}>{b}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="score">Sort: risk score</option>
          <option value="months">Sort: time remaining</option>
        </select>
      </div>
      <div className="crm-table-wrap">
        <table className="crm-table">
          <thead>
            <tr><th>ID</th><th>Program</th><th>Agency</th><th>Status</th><th className="crm-num">Ceiling</th><th className="crm-num">Mo. left</th><th>Risk</th></tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id} onClick={() => onOpen(c.id)}>
                <td className="crm-mono">{c.id}</td>
                <td>{c.program}</td>
                <td>{c.agency}</td>
                <td>{c.status}</td>
                <td className="crm-num">{money(c.ceiling)}</td>
                <td className="crm-num">{c.monthsLeft}</td>
                <td><Badge band={c.band} /> <span className="crm-num">{c.score}</span></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={7} className="crm-empty">No matching contracts</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Sparkline({ values }) {
  const w = 160, h = 40
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * w},${h - (v / 100) * h}`).join(' ')
  return (
    <svg className="crm-spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label="Risk score, last six months">
      <polyline points={pts} fill="none" />
    </svg>
  )
}

function Detail({ id, onBack }) {
  const c = contracts.find((x) => x.id === id) ?? contracts[0]
  const burn = Math.round((c.obligated / c.ceiling) * 100)
  return (
    <div className="crm-screen">
      <button className="crm-back" onClick={onBack}>← All contracts</button>
      <div className="crm-detail-head">
        <div>
          <small className="crm-mono">{c.id}</small>
          <h3>{c.program}</h3>
          <small>{c.agency} · {c.status} · {c.lead}</small>
        </div>
        <div className="crm-score"><Badge band={c.band} /><strong>{c.score}</strong><small>risk score</small></div>
      </div>

      <div className="crm-grid2">
        <div className="crm-card">
          <h4>Risk factors</h4>
          <ul className="crm-rows">
            {RISK_FACTORS.map((f) => (
              <li key={f.key}><span>{f.label}</span><Bar value={c.factors[f.key]} /><span className="crm-num">{c.factors[f.key]}</span></li>
            ))}
          </ul>
        </div>
        <div className="crm-card">
          <h4>Financials</h4>
          <dl className="crm-dl">
            <div><dt>Ceiling</dt><dd>{money(c.ceiling)}</dd></div>
            <div><dt>Obligated</dt><dd>{money(c.obligated)} ({burn}%)</dd></div>
            <div><dt>Months remaining</dt><dd>{c.monthsLeft}</dd></div>
          </dl>
          <h4 style={{ marginTop: '1.25rem' }}>Score trend (6 mo)</h4>
          <Sparkline values={c.history} />
        </div>
      </div>
    </div>
  )
}

const TABS = [
  ['portfolio', 'Portfolio'],
  ['contracts', 'Contracts'],
  ['detail', 'Contract detail'],
]

export default function ContractRiskMockup() {
  const [tab, setTab] = useState('portfolio')
  const [openId, setOpenId] = useState(contracts[0].id)
  const open = (id) => { setOpenId(id); setTab('detail') }

  return (
    <div className="crm">
      <div className="crm-chrome">
        <span className="crm-brand">{TOOL_NAME}</span>
        <nav>
          {TABS.map(([k, label]) => (
            <button key={k} className={tab === k ? 'is-active' : ''} onClick={() => setTab(k)}>{label}</button>
          ))}
        </nav>
        <span className="crm-demo">Demo data</span>
      </div>
      {tab === 'portfolio' && <Portfolio onOpen={open} />}
      {tab === 'contracts' && <ContractList onOpen={open} />}
      {tab === 'detail' && <Detail id={openId} onBack={() => setTab('contracts')} />}
    </div>
  )
}
