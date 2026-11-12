// Drop a photo into /about at the repo root and it shows up here (first file alphabetically).
const [photo] = Object.values(
  import.meta.glob('../../about/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
    eager: true,
    as: 'url',
  })
)

// x: 0 = personal → 1 = professional
// y: 0 = serious (top) → 1 = silly (bottom)
const points = [
  { label: 'GitHub', href: 'https://github.com/k80ambrose', x: 0.85, y: 0.1 },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/k8ambrose/', x: 0.9, y: 0.35 },
  { label: 'Email', href: 'mailto:katiegambrose@gmail.com', x: 0.68, y: 0.25 },
  { label: 'Photography', href: '#photography', x: 0.3, y: 0.38 },
  { label: 'Spotify', href: 'https://open.spotify.com/user/katiegambrose?si=18c0034f6d304ba8', x: 0.15, y: 0.85 },
]

export default function About() {
  return (
    <section id="about">
      <h2 className="section-label">About</h2>

      <div className="about-intro">
        <div className="about-photo">
          {photo ? <img src={photo} alt="Kate Ambrose" /> : <span>photo</span>}
        </div>
        <p className="about-bio">
          {/* TODO: replace with real bio */}
          I'm a developer building for government, based in New York.
        </p>
      </div>

      <div className="about-map" role="list" aria-label="Where to find me, from personal to professional and serious to silly">
        <span className="axis-label axis-label--top">serious</span>
        <span className="axis-label axis-label--bottom">silly</span>
        <span className="axis-label axis-label--left">personal</span>
        <span className="axis-label axis-label--right">professional</span>

        {points.map((p) => (
          <a
            key={p.label}
            role="listitem"
            className={`map-point${p.x > 0.6 ? ' map-point--flip' : ''}`}
            href={p.href}
            target={p.href.startsWith('http') ? '_blank' : undefined}
            rel={p.href.startsWith('http') ? 'noreferrer' : undefined}
            style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
          >
            <span className="map-dot" />
            <span className="map-label">{p.label}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
