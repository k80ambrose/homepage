// Fully fictional demo data for the contract-risk mockup.
// No real contracts, PIIDs, agencies, vendors or people. IDs use a DEMO- prefix
// and agency names are invented so nothing can be mistaken for a real record.
// Swap field names here once the real (sanitized) field list is settled.

export const TOOL_NAME = 'Codename' // placeholder — real tool name withheld pending review

export const AGENCIES = [
  'Agency Alpha',
  'Agency Bravo',
  'Agency Charlie',
  'Agency Delta',
  'Agency Echo',
]

export const RISK_FACTORS = [
  { key: 'funding', label: 'Funding runway' },
  { key: 'schedule', label: 'Schedule variance' },
  { key: 'staffing', label: 'Staffing gaps' },
  { key: 'recompete', label: 'Recompete timing' },
  { key: 'mods', label: 'Modification churn' },
]

const PROGRAMS = [
  'Data Modernization', 'Cloud Migration', 'Analytics Support', 'Cyber Operations',
  'Logistics Platform', 'Digital Services', 'Mission Engineering', 'Training Systems',
  'Records Management', 'Enterprise IT', 'Health Informatics', 'Grants Portal',
]
const STATUSES = ['Active', 'Active', 'Active', 'Option pending', 'Closeout']
const LEADS = ['Lead A', 'Lead B', 'Lead C', 'Lead D', 'Lead E', 'Lead F']

// Small seeded PRNG so the data is stable between renders and builds.
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

export function riskBand(score) {
  if (score >= 70) return 'High'
  if (score >= 40) return 'Medium'
  return 'Low'
}

function build() {
  const r = rng(42)
  const pick = (arr) => arr[Math.floor(r() * arr.length)]
  return PROGRAMS.map((program, i) => {
    const factors = Object.fromEntries(
      RISK_FACTORS.map((f) => [f.key, Math.round(r() * 100)])
    )
    const score = Math.round(
      Object.values(factors).reduce((a, b) => a + b, 0) / RISK_FACTORS.length
    )
    const ceiling = Math.round((5 + r() * 95) * 10) / 10 // $M
    const obligated = Math.round(ceiling * (0.2 + r() * 0.75) * 10) / 10
    const monthsLeft = 2 + Math.floor(r() * 34)
    const history = Array.from({ length: 6 }, (_, k) =>
      Math.max(5, Math.min(95, score + Math.round((r() - 0.5) * 30) - (5 - k) * 2))
    )
    history[5] = score
    return {
      id: `DEMO-${String(1001 + i * 7).padStart(4, '0')}`,
      program,
      agency: pick(AGENCIES),
      lead: pick(LEADS),
      status: pick(STATUSES),
      ceiling,
      obligated,
      monthsLeft,
      factors,
      score,
      band: riskBand(score),
      history,
    }
  })
}

export const contracts = build()
