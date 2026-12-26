export default function Marquee({ items, speed = 28 }) {
  // duplicate for seamless loop
  const doubled = [...items, ...items]
  return (
    <div className="marquee" aria-label="Community highlights ticker">
      <div className="marquee-track" style={{ '--marquee-duration': `${speed}s` }}>
        {doubled.map((item, i) => (
          <span className="marquee-item" key={`${item}-${i}`} aria-hidden={i >= items.length ? 'true' : undefined}>
            <span className="marquee-spark" aria-hidden="true">✦</span>
            <span className="marquee-text">{item}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
