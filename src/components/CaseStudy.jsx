import ContractRiskMockup from '../mockups/contractRisk/ContractRiskMockup'

const mockups = {
  'contract-risk': ContractRiskMockup,
}

const images = Object.fromEntries(
  Object.entries(
    import.meta.glob('../../case-studies/*/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG}', {
      eager: true,
      as: 'url',
    })
  ).map(([path, src]) => [path.split('/').slice(-2).join('/'), src])
)

export default function CaseStudy({ study }) {
  return (
    <article className="case-study">
      <header className="case-study-header">
        <a href="#work" className="back-link">Back home</a>
        <p className="section-label">Case study · {study.year}</p>
        <h1>{study.title}</h1>
        <p className="page-intro">{study.summary}</p>

        <dl className="case-study-meta">
          {study.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {study.sections.map((s) => {
        const src = s.image && images[`${study.slug}/${s.image.file}`]
        const Mockup = s.mockup && mockups[s.mockup]

        return (
          <section key={s.heading} className="case-study-section">
            <h2>{s.heading}</h2>
            <div className="case-study-body">
              {s.body.map((p, i) => <p key={i}>{p}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              )}
              {src && (
                <figure>
                  <img src={src} alt={s.image.caption ?? ''} />
                  {s.image.caption && <figcaption>{s.image.caption}</figcaption>}
                </figure>
              )}
            </div>
            {Mockup && (
              <div className="case-study-mockup">
                <Mockup />
              </div>
            )}
          </section>
        )
      })}

      <a href="#work" className="back-link case-study-footer">Back home</a>
    </article>
  )
}
