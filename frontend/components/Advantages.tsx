import Reveal from './ui/Reveal'
import Icon, { IconName } from './ui/Icon'

const items: { n: string; icon: IconName; title: string; body: string }[] = [
  {
    n: '01', icon: 'bolt',
    title: 'Effizienz in der Implementierung',
    body: 'Nahtlose Integration von Microsoft 365 in bestehende IT-Infrastrukturen — Teams, SharePoint, OneDrive — ohne Unterbrechung des Geschäftsbetriebs.',
  },
  {
    n: '02', icon: 'shield',
    title: 'Höchste Sicherheitsstandards',
    body: 'Umfassender Schutz vor Datenverlust und Cyberangriffen mit Microsoft Defender und erweiterten Sicherheitsfeatures.',
  },
  {
    n: '03', icon: 'cog',
    title: 'Optimierung von Arbeitsabläufen',
    body: 'Mit Planner, Power Automate und Forms automatisieren wir Prozesse — Zeitersparnis und niedrigere Betriebskosten.',
  },
  {
    n: '04', icon: 'chart',
    title: 'Erfahrung aus vielen Branchen',
    body: 'Erfolgreich implementiert in Finanzen, Bildung, Produktion und Handel — Ergebnisse, die strategische Ziele erreichen.',
  },
]

export default function Advantages() {
  return (
    <section className="section-pad" id="leistungen">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="section-tag">Vorteile</span>
              <h2 className="section-title">Warum Microsoft 365 mit uns</h2>
            </div>
            <p className="section-kicker">
              Vier Säulen, auf denen unsere Microsoft-365-Projekte stehen — von der ersten
              Implementierung bis zum täglichen Betrieb.
            </p>
          </div>
        </Reveal>
        <div className="adv-grid">
          {items.map((it, i) => (
            <Reveal key={it.n} delay={i * 80}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="icon-tile"><Icon name={it.icon} size={20} /></span>
                  <span className="card-num">{it.n}</span>
                </div>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
