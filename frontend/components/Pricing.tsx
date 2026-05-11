import Reveal from './ui/Reveal'
import Icon from './ui/Icon'

const items = [
  { t: 'Business-E-Mail', d: '5 Microsoft 365 Konten mit eigener Domain @IhreFirma.de — professionell, sicher.' },
  { t: 'Moderne Telefonie', d: '2 Telefonleitungen über Placetel mit Webex-App — keine Festnetzgeräte, flexibel & mobil.' },
  { t: 'Firmenwebsite', d: 'CMS-Website, SEO-optimiert für Google, inkl. Hosting, Domain und 1 Jahr Betriebskosten.' },
  { t: 'i-papierlos', d: 'Nutzung der Software (Wert: 250 €/Monat) mit bis zu 15 Benutzerkonten.' },
  { t: 'IT-Beratung inklusive', d: '5 Stunden kostenlose Online-Beratung pro Monat über das Ticket-System.' },
]

export default function Pricing() {
  return (
    <section className="section-pad" id="paket">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="section-tag">IT-Servicepaket</span>
              <h2 className="section-title">Rundum-IT für kleine Unternehmen — alles inklusive.</h2>
            </div>
            <p className="section-kicker">
              Einfach, effektiv, kostengünstig. Eine einzige monatliche Pauschale für alles,
              was Sie für reibungslosen Geschäftsbetrieb brauchen.
            </p>
          </div>
        </Reveal>

        <div className="pricing">
          <Reveal>
            <div className="price-card">
              <span className="price-tag">Beliebtestes Paket</span>
              <div className="price-amount">650<sub>€ / Monat</sub></div>
              <p style={{ color: 'var(--fg-2)', fontSize: 15, marginTop: 12, maxWidth: 380 }}>
                Komplettpaket für kleine Unternehmen in Deutschland — unschlagbarer Preis, alles drin.
              </p>
              <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--line-soft)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.08em', marginBottom: 14, textTransform: 'uppercase' }}>
                  Exklusive Vorteile
                </div>
                <ul style={{ listStyle: 'none', display: 'grid', gap: 10 }}>
                  {[
                    'Kostenloser Einrichtungsservice',
                    'Technischer Support während der gesamten Laufzeit',
                    'Strategieberatung zur Digitalisierung',
                    'Skalierbar bei Unternehmenswachstum',
                  ].map((b) => (
                    <li key={b} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--fg-2)' }}>
                      <span style={{ color: 'var(--accent-2)' }}>◆</span> {b}
                    </li>
                  ))}
                </ul>
              </div>
              <a className="btn btn-primary" href="#contact" style={{ marginTop: 32, width: '100%', justifyContent: 'center' }}>
                Jetzt unverbindlich beraten lassen
                <Icon name="arrow-right" size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, letterSpacing: '-0.015em', marginBottom: 6 }}>
                Was ist im Paket enthalten?
              </h3>
              <p style={{ color: 'var(--fg-3)', fontSize: 14, marginBottom: 24 }}>
                Fünf Bausteine, die Ihr digitales Tagesgeschäft tragen.
              </p>
              <ul className="price-features">
                {items.map((f) => (
                  <li key={f.t}>
                    <span className="pf-check"><Icon name="check" size={12} /></span>
                    <div>
                      <div className="pf-title">{f.t}</div>
                      <div className="pf-desc">{f.d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
