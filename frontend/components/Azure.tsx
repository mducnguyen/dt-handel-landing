import Reveal from './ui/Reveal'
import Icon, { IconName } from './ui/Icon'

const items: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'cloud',
    title: 'Flexible & effektive Implementierung',
    body: 'Wir gestalten Azure-Lösungen nach Ihrem Bedarf — Cloud-Infrastruktur, Azure Virtual Machines, Datenbanken mit Azure SQL Database.',
  },
  {
    icon: 'lock',
    title: 'Erhöhte Sicherheit',
    body: 'Schutz mit Sicherheitswerkzeugen wie Azure Security Center und Azure Sentinel — proaktive Erkennung, sofortige Reaktion.',
  },
  {
    icon: 'chart',
    title: 'Kostenoptimierung',
    body: 'Effektive Nutzung von Azure Cost Management — Cloud-Kosten überwachen, Verbrauch optimieren, Budget einhalten.',
  },
]

export default function Azure() {
  return (
    <section className="section-pad" id="azure">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="section-tag">Microsoft Azure</span>
              <h2 className="section-title">Cloud-Lösungen, die mit Ihnen wachsen.</h2>
            </div>
            <p className="section-kicker">
              Wir implementieren und verwalten Microsoft Azure für die digitale Transformation —
              jahrelange Erfahrung, gesenkte Betriebskosten, erhöhte Sicherheit.
            </p>
          </div>
        </Reveal>
        <div className="azure-cards">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="azure-card">
                <span className="icon-tile"><Icon name={it.icon} size={22} /></span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, letterSpacing: '-0.015em', marginTop: 18, marginBottom: 10 }}>{it.title}</h3>
                <p style={{ color: 'var(--fg-2)', fontSize: 14.5, lineHeight: 1.6 }}>{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={300}>
          <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ padding: 28, borderRadius: 16, border: '1px solid var(--line)', background: 'var(--bg-2)' }}>
              <span className="section-tag" style={{ color: 'var(--accent-2)' }}>
                <span style={{ background: 'var(--accent-2)', width: 18, height: 1, display: 'inline-block' }} />
                Praktische Erfahrung
              </span>
              <p style={{ marginTop: 14, fontSize: 15, color: 'var(--fg-2)' }}>
                Zahlreiche Azure-Projekte für Unternehmen in{' '}
                <strong style={{ color: 'var(--fg)' }}>Finanzen</strong>,{' '}
                <strong style={{ color: 'var(--fg)' }}>Produktion</strong> und{' '}
                <strong style={{ color: 'var(--fg)' }}>Handel</strong> erfolgreich umgesetzt.
              </p>
            </div>
            <div style={{ padding: 28, borderRadius: 16, border: '1px solid var(--line)', background: 'var(--bg-2)' }}>
              <span className="section-tag">Serviceverpflichtung</span>
              <p style={{ marginTop: 14, fontSize: 15, color: 'var(--fg-2)' }}>
                International anerkannte Zertifizierungen{' '}
                <strong style={{ color: 'var(--fg)' }}>AZ-900</strong>,{' '}
                <strong style={{ color: 'var(--fg)' }}>AZ-104</strong>,{' '}
                <strong style={{ color: 'var(--fg)' }}>MD-102</strong> — Engagement &amp; tiefes Fachwissen.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
