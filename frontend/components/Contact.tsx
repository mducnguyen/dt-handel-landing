import Reveal from './ui/Reveal'
import Icon from './ui/Icon'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-bg" />
      <div className="container contact-inner">
        <Reveal>
          <span className="section-tag" style={{ justifyContent: 'center' }}>Lassen Sie uns sprechen</span>
          <h2>
            Bereit für Ihren nächsten<br />
            <span style={{ color: 'var(--accent)', fontStyle: 'italic', fontWeight: 500 }}>digitalen Schritt?</span>
          </h2>
          <p style={{ fontSize: 18, color: 'var(--fg-2)', maxWidth: 580, margin: '0 auto', lineHeight: 1.55 }}>
            Kontaktieren Sie uns für unsere Beratung und Dienstleistungen. Wir sind überzeugt,
            dass Sie mit unseren Lösungen zufrieden sein werden.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href="tel:+4915560268247">
              <Icon name="phone" size={16} />
              +49 155 6026 8247
            </a>
            <a className="btn btn-ghost" href="mailto:service@dt-handel.com">
              <Icon name="mail" size={16} />
              service@dt-handel.com
            </a>
          </div>
          <div className="contact-meta">
            <div className="cm-card">
              <div className="l">Hotline</div>
              <div className="v">+49 155 6026 8247</div>
              <div className="s">Mo–Fr · 9–18 Uhr</div>
            </div>
            <div className="cm-card">
              <div className="l">E-Mail</div>
              <div className="v">service@dt-handel.com</div>
              <div className="s">Antwort innerhalb von 24 Std.</div>
            </div>
            <div className="cm-card">
              <div className="l">Adresse</div>
              <div className="v">Hamburg, Deutschland</div>
              <div className="s">
                Norder Ohe 1a · 22395 Hamburg<br />
                6.OG Wendenstraße 379 · 20537 Hamburg
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
