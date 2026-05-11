'use client'
import { useState, useEffect } from 'react'
import Reveal from './ui/Reveal'
import Icon, { IconName } from './ui/Icon'

const features: { icon: IconName; t: string; d: string }[] = [
  { icon: 'search',   t: 'Intelligente Suche',   d: 'Volltext anhand von Schlüsselwörtern, Tags oder Metadaten — Dokumente in Sekunden.' },
  { icon: 'sparkle',  t: 'KI-Integration',        d: 'Inhalt wird automatisch erkannt und passenden Ordnern zugeordnet.' },
  { icon: 'cog',      t: 'Automatisierung',        d: 'Paperless-ngx vergibt automatisch Tags, Dokumenttypen, Metadaten.' },
  { icon: 'lock',     t: 'Sicherheit',             d: 'Daten werden lokal auf Servern organisiert und gespeichert.' },
  { icon: 'leaf',     t: 'Umweltfreundlich',       d: 'Weniger Papierverbrauch — geringere Kosten, aktiver Beitrag zum Umweltschutz.' },
  { icon: 'users',    t: 'Flexible Verwaltung',    d: 'Berechtigungen gezielt nach Abteilungen und Benutzergruppen.' },
]

const docs = [
  { name: 'Rechnung_2025_087.pdf', tag: 'Rechnung', date: '12.03.2025', amt: '€ 1.245,90' },
  { name: 'Vertrag_Kunde_DT.pdf',  tag: 'Vertrag',  date: '04.03.2025', amt: '' },
  { name: 'Lieferschein_4421.pdf', tag: 'Lieferung', date: '02.03.2025', amt: '' },
  { name: 'Quittung_Bahn.pdf',     tag: 'Beleg',    date: '28.02.2025', amt: '€ 89,40' },
]

function ProductMock() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % docs.length), 1800)
    return () => clearInterval(t)
  }, [])
  return (
    <div style={{ position: 'absolute', inset: 0, padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 4px 14px', borderBottom: '1px solid var(--line-soft)', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)' }}>
        <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'oklch(0.65 0.20 25)' }} />
        <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'oklch(0.80 0.17 80)' }} />
        <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'oklch(0.75 0.17 145)' }} />
        <span style={{ marginLeft: 10 }}>i-papierlos · Archiv</span>
        <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Icon name="search" size={12} /> rechnung 2025
        </span>
      </div>
      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {docs.map((d, i) => (
          <div key={d.name} style={{
            display: 'grid', gridTemplateColumns: '28px 1fr auto auto', gap: 12,
            alignItems: 'center', padding: '10px 12px', borderRadius: 8,
            background: i === active ? 'oklch(0.92 0.05 230 / 0.7)' : 'oklch(0.97 0.005 250 / 0.6)',
            border: `1px solid ${i === active ? 'var(--accent)' : 'var(--line-soft)'}`,
            transition: 'all .3s ease',
          }}>
            <div style={{ width: 24, height: 24, borderRadius: 5, background: i === active ? 'var(--accent)' : 'var(--bg-3)', color: i === active ? 'oklch(0.99 0.003 250)' : 'var(--fg-3)', display: 'grid', placeItems: 'center' }}>
              <Icon name="doc" size={13} />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{d.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-3)', marginTop: 2 }}>
                {d.date} · OCR ✓ · {d.amt ? <>Betrag: <span style={{ color: 'var(--accent-2)' }}>{d.amt}</span></> : 'kein Betrag'}
              </div>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, padding: '3px 8px', borderRadius: 4, background: 'var(--bg)', border: '1px solid var(--line-soft)', color: 'var(--fg-2)' }}>{d.tag}</span>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: i === active ? 'var(--accent-2)' : 'transparent' }} />
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 18, right: 18, bottom: 14, display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-3)' }}>
        <span>2.482 Dokumente · 14,3 GB</span>
        <span style={{ color: 'var(--accent-2)' }}>● synchronisiert</span>
      </div>
    </div>
  )
}

export default function Product() {
  return (
    <section className="product-section section-pad" id="produkt">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="section-tag">Produkt</span>
              <h2 className="section-title">
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55em', color: 'var(--accent)', display: 'block', letterSpacing: '0.06em', marginBottom: 8 }}>
                  i-papierlos<span style={{ color: 'var(--fg-3)' }}>.de</span>
                </span>
                Software-Papierlose Lösung — Dokumente intelligent verwalten.
              </h2>
            </div>
            <p className="section-kicker">
              Physische Dokumente scannen, hochladen, in PDF/A umwandeln — sicher lokal gespeichert,
              durchsuchbar dank OCR, automatisch sortiert dank KI.
            </p>
          </div>
        </Reveal>

        <div className="product-hero">
          <Reveal>
            <div className="product-mock"><ProductMock /></div>
          </Reveal>
          <Reveal delay={150}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: 20 }}>
                Von der Rechnung im Karton zum durchsuchbaren Archiv — in Sekunden.
              </h3>
              <p style={{ fontSize: 16, color: 'var(--fg-2)', lineHeight: 1.6, marginBottom: 24 }}>
                Eine leistungsstarke <strong style={{ color: 'var(--fg)' }}>OCR-Technologie</strong> wandelt
                gescannte Dokumente in durchsuchbare und auswählbare Texte um. Maschinelles Lernen weist
                automatisch Tags, Dokumenttypen und relevante Informationen zu.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 28 }}>
                {[
                  ['100% lokal', 'Daten verlassen Ihr Netzwerk nicht'],
                  ['Volltextsuche', 'Schlüsselwörter, Tags, Metadaten'],
                  ['KI-Tagging', 'Auto-Klassifizierung & Ordner'],
                  ['Mobil-App', 'iOS & Android'],
                ].map(([k, v]) => (
                  <div key={k} style={{ padding: '14px 16px', border: '1px solid var(--line)', borderRadius: 10, background: 'var(--bg-2)' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15 }}>{k}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--fg-3)', marginTop: 4 }}>{v}</div>
                  </div>
                ))}
              </div>
              <a className="btn btn-ghost" href="https://www.i-papierlos.de" target="_blank" rel="noreferrer">
                Mehr erfahren auf i-papierlos.de
                <Icon name="arrow-right" size={16} />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="feat-grid">
          {features.map((f, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="feat">
                <div className="feat-icon"><Icon name={f.icon} size={18} /></div>
                <h4>{f.t}</h4>
                <p>{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
