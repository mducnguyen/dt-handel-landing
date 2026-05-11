import Reveal from './ui/Reveal'

const items = [
  { n: '01', t: 'Microsoft-Expertise',    d: 'Tiefes Wissen über das Microsoft-Ökosystem für optimale Lösungen.' },
  { n: '02', t: 'Erfahrene Experten',     d: 'Anerkannte Zertifizierungen und Erfahrung in komplexen Projekten.' },
  { n: '03', t: 'Individuelle Lösungen',  d: 'Maßgeschneiderte Designs für spezifische Geschäftsanforderungen.' },
  { n: '04', t: 'Professionelle Prozesse',d: 'Strenges Projektmanagement — termingerecht & qualitativ hochwertig.' },
  { n: '05', t: 'Engagierte Unterstützung',d: 'Stets an Ihrer Seite, mit Fokus auf Ihren Erfolg.' },
  { n: '06', t: 'Preis-Leistung',         d: 'Hochwertige Lösungen zu wettbewerbsfähigen Kosten.' },
]

export default function WhyUs() {
  return (
    <section className="section-pad" id="warum-uns">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="section-tag">Warum uns wählen?</span>
              <h2 className="section-title">Gemeinsam zum Erfolg.</h2>
            </div>
            <p className="section-kicker">
              Sechs Gründe, warum Unternehmen DT Handel zu ihrer langfristigen, nachhaltigen
              IT-Partnerschaft machen.
            </p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="why-grid">
            {items.map((it) => (
              <div key={it.n} className="why-cell">
                <div className="why-num">{it.n} /06</div>
                <h4>{it.t}</h4>
                <p>{it.d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
