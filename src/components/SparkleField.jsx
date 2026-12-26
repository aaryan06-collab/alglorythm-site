export function Sparkle({ className = '', style, size = 28, color = '#D96C4F' }) {
  return (
    <span className={`sparkle ${className}`} style={style} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="12,0 14.2,9 24,12 14.2,15 12,24 9.8,15 0,12 9.8,9" fill={color} stroke="#221733" strokeWidth="1.2" />
      </svg>
    </span>
  )
}

export function OrbitRing({ className = '', style }) {
  return (
    <div className={`orbit-ring ${className}`} style={style} aria-hidden="true">
      <svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <ellipse cx="210" cy="90" rx="190" ry="70" fill="none" stroke="#221733" strokeWidth="3" />
        <ellipse cx="210" cy="90" rx="190" ry="70" fill="none" stroke="#6B4E8A" strokeWidth="2" strokeDasharray="10 8" opacity="0.75" />
        <circle cx="392" cy="115" r="7" fill="#D96C4F" stroke="#221733" strokeWidth="2" />
      </svg>
    </div>
  )
}

