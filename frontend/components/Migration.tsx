import Reveal from './ui/Reveal'

const steps = [
  {
    n: '01',
    title: 'Active Directory → Entra ID',
    body: 'Migration traditioneller AD-Systeme zur Microsoft Entra ID — Identitäts- und Zugriffsmanagement optimieren, Sicherheit verbessern.',
  },
  {
    n: '02',
    title: 'SharePoint On-Prem → Cloud',
    body: 'Daten- und Anwendungsmigration ohne Unterbrechung der Geschäftstätigkeit — Zusammenarbeit und Datenverwaltung in der Cloud.',
  },
  {
    n: '03',
    title: 'Hybrid-Lösungen',
    body: 'On-Premises- und Cloud-Systeme kombiniert — maximale Flexibilität, Systemkontinuität, optimale Kosten und Leistung.',
  },
]

function MigDiagram() {
  return (
    <div className="mig-diagram">
      <span className="label" style={{ top: 18, left: 20 }}>ON-PREMISES</span>
      <span className="label" style={{ top: 18, right: 20 }}>MICROSOFT CLOUD</span>
      <svg viewBox="0 0 480 320" width="100%" height="100%" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="boxGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="oklch(0.95 0.006 250)" />
            <stop offset="1" stopColor="oklch(0.97 0.005 250)" />
          </linearGradient>
        </defs>

        {[
          { y: 60, label: 'Active Directory', tag: 'AD' },
          { y: 140, label: 'SharePoint Srv.', tag: 'SP' },
          { y: 220, label: 'Datei-Server', tag: 'FS' },
        ].map((b, i) => (
          <g key={i}>
            <rect x="20" y={b.y} width="140" height="56" rx="10" fill="url(#boxGrad)" stroke="oklch(0.88 0.008 250)" />
            <rect x="30" y={b.y + 14} width="28" height="28" rx="6" fill="oklch(0.92 0.05 230)" />
            <text x="44" y={b.y + 32} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="oklch(0.58 0.17 245)">{b.tag}</text>
            <text x="70" y={b.y + 26} fontFamily="var(--font-body)" fontSize="13" fill="oklch(0.20 0.012 250)" fontWeight="500">{b.label}</text>
            <text x="70" y={b.y + 44} fontFamily="var(--font-mono)" fontSize="9" fill="oklch(0.58 0.010 250)" letterSpacing="0.06em">LEGACY</text>
          </g>
        ))}

        {[
          { y: 60, label: 'Microsoft Entra', tag: 'ID' },
          { y: 140, label: 'SharePoint Online', tag: 'SP' },
          { y: 220, label: 'OneDrive', tag: 'OD' },
        ].map((b, i) => (
          <g key={i}>
            <rect x="320" y={b.y} width="140" height="56" rx="10" fill="url(#boxGrad)" stroke="oklch(0.58 0.17 245)" />
            <rect x="330" y={b.y + 14} width="28" height="28" rx="6" fill="oklch(0.85 0.18 130 / 0.2)" stroke="oklch(0.85 0.18 130 / 0.5)" />
            <text x="344" y={b.y + 32} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="oklch(0.62 0.16 145)">{b.tag}</text>
            <text x="370" y={b.y + 26} fontFamily="var(--font-body)" fontSize="13" fill="oklch(0.20 0.012 250)" fontWeight="500">{b.label}</text>
            <text x="370" y={b.y + 44} fontFamily="var(--font-mono)" fontSize="9" fill="oklch(0.58 0.17 245)" letterSpacing="0.06em">CLOUD</text>
          </g>
        ))}

        {[88, 168, 248].map((y, i) => (
          <g key={y}>
            <path d={`M160 ${y} C 220 ${y}, 260 ${y}, 320 ${y}`} stroke="oklch(0.88 0.008 250)" strokeWidth="1" fill="none" />
            <circle r="4" fill="oklch(0.62 0.16 145)">
              <animateMotion dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" begin={`${i * 0.4}s`}>
                <mpath href={`#mp${i}`} />
              </animateMotion>
            </circle>
            <path id={`mp${i}`} d={`M160 ${y} C 220 ${y}, 260 ${y}, 320 ${y}`} fill="none" style={{ display: 'none' }} />
          </g>
        ))}

        <circle cx="240" cy="160" r="32" fill="oklch(0.97 0.005 250)" stroke="oklch(0.58 0.17 245)" strokeWidth="1.5" />
        <text x="240" y="158" textAnchor="middle" fontFamily="var(--font-display)" fontSize="12" fontWeight="600" fill="oklch(0.58 0.17 245)">DT</text>
        <text x="240" y="172" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="oklch(0.42 0.012 250)" letterSpacing="0.1em">MIGRATE</text>
      </svg>
      <div style={{ marginTop: 20, display: 'flex', gap: 16, flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-3)' }}>
        <span>● <span style={{ color: 'var(--accent-2)' }}>0 Ausfallzeit</span></span>
        <span>● Daten-Integritätsprüfung</span>
        <span>● Rollback-Plan</span>
      </div>
    </div>
  )
}

export default function Migration() {
  return (
    <section className="section-pad" id="migration">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="section-tag">Migration · IT-Services</span>
              <h2 className="section-title">Drei Wege zur modernen IT — ohne Stillstand.</h2>
            </div>
            <p className="section-kicker">
              Vom Legacy-System zur Cloud, ohne dass Ihr Geschäft anhalten muss. Unser Migrationsteam
              plant, testet und führt durch.
            </p>
          </div>
        </Reveal>
        <div className="migration">
          <div className="flow-steps">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="flow-step">
                  <span className="flow-step-n">{s.n}</span>
                  <div>
                    <h4>{s.title}</h4>
                    <p>{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <MigDiagram />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
