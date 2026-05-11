export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="nav-logo-mark" style={{ width: 22, height: 22, borderRadius: 6 }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
            DT Handel &amp; Consulting GmbH
          </span>
        </div>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <a href="https://www.dt-handel.com">dt-handel.com</a>
          <a href="https://www.it-service247.de">it-service247.de</a>
          <a href="https://www.i-papierlos.de">i-papierlos.de</a>
        </div>
        <div>© 2025 · Hamburg · Deutschland</div>
      </div>
    </footer>
  )
}
