import Reveal from './ui/Reveal'

const products = [
  { k: 'Teams', v: 'Zusammenarbeit' },
  { k: 'SharePoint', v: 'Dokumente' },
  { k: 'OneDrive', v: 'Speicher' },
  { k: 'Defender', v: 'Sicherheit' },
  { k: 'Power Automate', v: 'Workflow' },
  { k: 'Planner', v: 'Projekt-Mgmt.' },
]

export default function Partner() {
  return (
    <section className="partner-band" id="partner">
      <div className="container">
        <div className="partner-row">
          <Reveal>
            <div>
              <span className="section-tag">Strategischer Partner</span>
              <h2 className="section-title" style={{ marginTop: 16 }}>
                Microsoft 365 — mit Engagement und tiefem Fachwissen.
              </h2>
              <p style={{ marginTop: 20, fontSize: 16, color: 'var(--fg-2)', maxWidth: 520, lineHeight: 1.6 }}>
                Wir sind stolz, ein strategischer Partner für die Bereitstellung von Microsoft 365-Lösungen
                zu sein. Mit umfassender Expertise entwickeln wir maßgeschneiderte Lösungen, die exakt
                auf die individuellen Anforderungen unserer Kunden abgestimmt sind.
              </p>
              <div className="certs">
                <span className="cert-chip"><strong>cert</strong> MS-900</span>
                <span className="cert-chip"><strong>cert</strong> AZ-900</span>
                <span className="cert-chip"><strong>cert</strong> AZ-104</span>
                <span className="cert-chip"><strong>cert</strong> MD-102</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div style={{ border: '1px solid var(--line)', borderRadius: 18, padding: 32, background: 'linear-gradient(180deg, oklch(1 0 0 / 0.9), oklch(0.97 0.005 250 / 0.9))' }}>
              <div className="partner-badge">
                <span className="ms-mark"><span /><span /><span /><span /></span>
                <span>Strategischer Microsoft-Partner · zertifiziert</span>
              </div>
              <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {products.map((m) => (
                  <div key={m.k} style={{ padding: '14px 16px', border: '1px solid var(--line-soft)', borderRadius: 10, background: 'var(--bg)' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600 }}>{m.k}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>{m.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
