import Reveal from './ui/Reveal'

export default function Intro() {
  return (
    <section className="section-pad" id="ueber-uns">
      <div className="container intro">
        <Reveal>
          <span className="section-tag">Über uns</span>
          <h2 className="section-title">
            Vorreiter für umfassende IT-Lösungen — mit Herz für Microsoft.
          </h2>
          <div className="intro-text" style={{ marginTop: 32 }}>
            <p>
              Die <strong>DT Handel &amp; Consulting GmbH</strong> ist stolz darauf, ein Vorreiter
              in der Bereitstellung umfassender IT-Lösungen zu sein, mit besonderer Expertise
              im Bereich der Produkte und Dienstleistungen von{' '}
              <span className="hl-accent">Microsoft</span>.
            </p>
            <p>
              Mit einem erfahrenen und technologiebegeisterten Team verpflichten wir uns,
              Unternehmen auf ihrem Weg der digitalen Transformation zu begleiten und die
              Arbeitsleistung nachhaltig zu optimieren.
            </p>
            <p>
              Wir liefern maßgeschneiderte Lösungen — von{' '}
              <strong>mittelständischen Unternehmen</strong> bis hin zu{' '}
              <strong>großen Konzernen</strong>. Hier sind wir nicht nur ein Dienstleister,
              sondern bauen langfristige Partnerschaften auf, die auf Vertrauen und einem
              hohen Qualitätsanspruch basieren.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="intro-aside">
            <div className="aside-card">
              <div className="aside-rings" />
              <span className="section-tag" style={{ color: 'var(--accent-2)' }}>
                <span style={{ background: 'var(--accent-2)', width: 18, height: 1, display: 'inline-block' }} />
                Mission
              </span>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600,
                letterSpacing: '-0.02em', lineHeight: 1.15, margin: '16px 0 20px',
              }}>
                Effizienter Einsatz fortschrittlicher Technologie als Schlüssel zu
                nachhaltigem Wachstum.
              </h3>
              <p style={{ color: 'var(--fg-2)', fontSize: 15 }}>
                Wir erforschen kontinuierlich neue Technologien und entwickeln optimierte
                Softwarelösungen — nützliche Innovationen, die die Produktivität steigern und
                Weiterentwicklung fördern.
              </p>
              <div style={{
                marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--line-soft)',
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16,
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.06em' }}>FOKUS</div>
                  <div style={{ fontSize: 14, marginTop: 4 }}>Microsoft-Ökosystem</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', letterSpacing: '0.06em' }}>BRANCHEN</div>
                  <div style={{ fontSize: 14, marginTop: 4 }}>Finanzen · Bildung · Produktion · Handel</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
