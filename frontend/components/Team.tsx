import Image from 'next/image'
import Reveal from './ui/Reveal'

const team = [
  {
    name: 'David Duong', role: 'CEO', initials: 'DD', mail: 'david.duong@dt-handel.com',
    photo: '/DavidDuong.png',
    bullets: [
      '20+ Jahre Erfahrung in Webentwicklung & Systemadministration',
      '10+ Jahre Projektmanagement in Telekommunikation & E-Government',
    ],
  },
  {
    name: 'Quynh Trang Le', role: 'Sales Manager', initials: 'QL', mail: 'le@dt-handel.com',
    photo: '/QuynhTrangLe.png',
    bullets: [
      '10+ Jahre Marketing & Vertrieb im IT-Bereich',
      'Spezialistin für Microsoft 365 und Azure',
    ],
  },
  {
    name: 'Tam Le', role: 'Sales & Marketing', initials: 'TL', mail: 'tam.le@dt-handel.com',
    photo: '/TamLe.png',
    bullets: [
      'Sinologie · Medien- und Informationswissenschaften',
      'Meta Certified Digital Marketing Associate',
      'Vertriebs- & Marketingstrategien für Online-Sichtbarkeit',
    ],
  },
  {
    name: 'Nguyen Anh Minh', role: 'Administrator', initials: 'NM', mail: 'minh.nguyen@dt-handel.com',
    photo: '/NguyenAnhMinh.png',
    bullets: [
      'Medieninformatik · HAW Hamburg',
      'Mehrere Programmiersprachen, Hardware, Sys-Admin',
      'Senior-Experte für Microsoft 365 und Azure',
    ],
  },
]

export default function Team() {
  return (
    <section className="section-pad" id="team">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="section-tag">Teamstärke</span>
              <h2 className="section-title">Die Grundlage unseres Erfolgs sind Menschen.</h2>
            </div>
            <p className="section-kicker">
              Technologie ist nicht nur ein Werkzeug, sondern die treibende Kraft für Unternehmen.
              Unser IT-Expertenteam bietet innovative und effiziente Lösungen.
            </p>
          </div>
        </Reveal>
        <div className="team-grid">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 80} className="h-full">
              <div className="team-card">
                <div className="team-photo">
                  <Image src={m.photo} alt={m.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div className="team-body">
                  <div className="role">{m.role}</div>
                  <h4>{m.name}</h4>
                  <ul>
                    {m.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <span className="mail">{m.mail}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
