import Reveal from './ui/Reveal'

const capabilities = [
  'Implementierung fortschrittlicher interner und Cloud-basierter Netzwerke — nahtlos integriert zwischen On-Premises- und Cloud-Infrastrukturen.',
  'Flexible und skalierbare Netzwerklösungen, die den wachsenden Anforderungen von Unternehmen gerecht werden.',
  'Schutz Ihrer Netzwerke vor Sicherheitsrisiken durch moderne Sicherheitswerkzeuge.',
  'Optimierung der Arbeitsleistung & Senkung der Betriebskosten.',
  'Schnelle und professionelle Unterstützung bei Planung, Umsetzung und Betrieb Ihrer IT-Infrastruktur.',
]

const lines: [number, number, number, number][] = [
  [200, 160, 60, 60], [200, 160, 340, 60],
  [200, 160, 60, 260], [200, 160, 340, 260],
  [200, 160, 200, 30], [200, 160, 200, 290],
]

const nodes = [
  { x: 60,  y: 60,  l: 'Cloud',    t: '☁' },
  { x: 340, y: 60,  l: 'Server',   t: 'S' },
  { x: 60,  y: 260, l: 'Office',   t: 'O' },
  { x: 340, y: 260, l: 'Remote',   t: 'R' },
  { x: 200, y: 30,  l: 'Firewall', t: 'F' },
  { x: 200, y: 290, l: 'Backup',   t: 'B' },
]

function NetworkDiagram() {
  return (
    <div style={{ position: 'relative', border: '1px solid var(--line)', borderRadius: 18, background: 'linear-gradient(180deg, oklch(1 0 0 / 0.9), oklch(0.97 0.005 250 / 0.9))', padding: 32, aspectRatio: '5 / 4' }}>
      <svg viewBox="0 0 400 320" width="100%" height="100%">
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.58 0.17 245)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="oklch(0.58 0.17 245)" stopOpacity="0" />
          </radialGradient>
        </defs>
        {lines.map(([x1, y1, x2, y2], i) => (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="oklch(0.88 0.008 250)" strokeWidth="1" strokeDasharray="3 3" />
            <circle r="3" fill="oklch(0.58 0.17 245)">
              <animateMotion dur={`${2 + i * 0.25}s`} repeatCount="indefinite" begin={`${i * 0.3}s`}
                path={`M${x1},${y1} L${x2},${y2}`} />
            </circle>
          </g>
        ))}
        <circle cx="200" cy="160" r="70" fill="url(#hubGlow)" />
        <circle cx="200" cy="160" r="38" fill="oklch(0.97 0.005 250)" stroke="oklch(0.58 0.17 245)" strokeWidth="1.5" />
        <text x="200" y="158" textAnchor="middle" fontFamily="var(--font-display)" fontSize="14" fontWeight="600" fill="oklch(0.58 0.17 245)">DT HUB</text>
        <text x="200" y="174" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="oklch(0.42 0.012 250)" letterSpacing="0.1em">SECURED</text>
        {nodes.map((n) => (
          <g key={n.l}>
            <circle cx={n.x} cy={n.y} r="22" fill="oklch(0.93 0.007 250)" stroke="oklch(0.88 0.008 250)" />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="12" fill="oklch(0.62 0.16 145)">{n.t}</text>
            <text x={n.x} y={n.y + 38} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="oklch(0.58 0.010 250)" letterSpacing="0.1em">{n.l.toUpperCase()}</text>
          </g>
        ))}
      </svg>
      <div style={{ position: 'absolute', bottom: 16, left: 32, right: 32, display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)' }}>
        <span>uptime <span style={{ color: 'var(--accent-2)' }}>99.97%</span></span>
        <span>latency <span style={{ color: 'var(--accent)' }}>12ms</span></span>
        <span>nodes <span style={{ color: 'var(--fg)' }}>6 online</span></span>
      </div>
    </div>
  )
}

export default function Network() {
  return (
    <section className="network-band section-pad" id="netzwerk">
      <div className="container">
        <div className="network-row">
          <Reveal>
            <div>
              <span className="section-tag">Kapazitäten</span>
              <h2 className="section-title">Netzwerkaufbau und -Betrieb.</h2>
              <p style={{ marginTop: 20, fontSize: 16, color: 'var(--fg-2)', lineHeight: 1.6 }}>
                Mit einem erfahrenen und gründlich geschulten Team gewährleisten wir den verlässlichen
                Betrieb Ihrer IT-Infrastruktur — vom ersten Switch bis zur Cloud-Anbindung.
              </p>
              <ul className="network-list">
                {capabilities.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <NetworkDiagram />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
