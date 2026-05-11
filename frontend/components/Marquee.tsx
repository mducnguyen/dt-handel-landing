const items = [
  'natur-strohhalme', 'i-papierlos', 'notrufhelden', 'kaiart',
  'vitalset', 'intermedpflegedienst', 'dt-handel', 'baeckereihafencity',
  'floridis', 'it-service247', 'wartmann-umzuege', 'vegetable-straws',
]

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...items, ...items].map((it, i) => (
          <span key={i} className="marquee-item">
            <span className="mi-mark" />
            {it}.de
          </span>
        ))}
      </div>
    </div>
  )
}
