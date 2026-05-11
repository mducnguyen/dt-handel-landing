import Image from 'next/image'

export default function Nav() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a className="nav-logo" href="#">
          <Image src="/Logo-DT.png" alt="DT Handel Logo" height={28} width={28} style={{ objectFit: 'contain', height: 28, width: 'auto' }} priority />
          <span>
            DT Handel{' '}
            <span style={{ color: 'var(--fg-3)', fontWeight: 400 }}>&amp; Consulting</span>
          </span>
        </a>
        <div className="nav-links">
          <a href="#leistungen">Leistungen</a>
          <a href="#azure">Azure</a>
          <a href="#produkt">i-papierlos</a>
          <a href="#paket">Servicepaket</a>
          <a href="#team">Team</a>
        </div>
        <a className="nav-cta" href="#contact">
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'oklch(0.99 0.003 250)', display: 'inline-block' }} />
          Beratung anfragen
        </a>
      </div>
    </nav>
  )
}
