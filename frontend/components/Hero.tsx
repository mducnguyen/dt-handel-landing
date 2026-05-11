'use client'
import { useState, useEffect } from 'react'
import Icon from './ui/Icon'
import Counter from './ui/Counter'
import Reveal from './ui/Reveal'

function HeroPanel() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % 5), 1400)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="hero-panel">
      <div className="hp-header">
        <span className="hp-dot r" />
        <span className="hp-dot y" />
        <span className="hp-dot g" />
        <span className="hp-title">~/dt-handel/migration · entra-id-sync</span>
        <span style={{ color: 'var(--accent-2)' }}>● live</span>
      </div>
      <div className="hp-body">
        <div className="hp-line">
          <span className="pfx">$</span>
          <span><span className="info">dt</span> migrate ad → entra-id --tenant kunde.de</span>
        </div>
        {step >= 1 && (
          <div className="hp-line">
            <span className="pfx">→</span>
            <span className="muted">verbinde mit Active Directory… <span className="ok">ok</span></span>
          </div>
        )}
        {step >= 2 && (
          <div className="hp-line">
            <span className="pfx">→</span>
            <span className="muted">analysiere 2.448 Identitäten… <span className="ok">ok</span></span>
          </div>
        )}
        {step >= 3 && (
          <div className="hp-line">
            <span className="pfx">→</span>
            <span className="muted">sync nach Microsoft Entra ID</span>
          </div>
        )}
        {step >= 4 && (
          <div className="hp-line">
            <span className="pfx">✓</span>
            <span className="ok">Übergang abgeschlossen · 0 Ausfallzeit</span>
          </div>
        )}
        <div className="hp-progress">
          <div className="hp-progress-bar" />
        </div>
        <div className="hp-line" style={{ marginTop: 14 }}>
          <span className="pfx">$</span>
          <span>_<span className="cursor" /></span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-grid-bg" />
      <div className="hero-glow" />
      <div className="container hero-inner">
        <div>
          <span className="hero-eyebrow">
            <span className="dot" />
            DT HANDEL &amp; CONSULTING GMBH · HAMBURG
          </span>
          <h1>
            Verlässliche <span className="accent">IT-Lösungen.</span>
            <br />
            Perfekter Service.
          </h1>
          <p className="lead">
            Wir begleiten Unternehmen auf ihrem Weg der digitalen Transformation —
            mit tiefer Expertise im Microsoft-Ökosystem, skalierbarer Cloud-Infrastruktur
            und Software, die wirklich Zeit spart.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#contact">
              Kostenlose Erstberatung
              <Icon name="arrow-right" size={16} />
            </a>
            <a className="btn btn-ghost" href="#paket">
              Servicepaket ansehen
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="n"><Counter to={20} suffix="+" /></div>
              <div className="l">Jahre Erfahrung</div>
            </div>
            <div className="hero-stat">
              <div className="n"><Counter to={120} suffix="+" /></div>
              <div className="l">Projekte umgesetzt</div>
            </div>
            <div className="hero-stat">
              <div className="n"><Counter to={4} /></div>
              <div className="l">MS-Zertifikate</div>
            </div>
            <div className="hero-stat">
              <div className="n">24<span style={{ color: 'var(--fg-3)' }}>/</span>7</div>
              <div className="l">Hotline-Support</div>
            </div>
          </div>
        </div>
        <Reveal delay={100}>
          <HeroPanel />
        </Reveal>
      </div>
    </header>
  )
}
