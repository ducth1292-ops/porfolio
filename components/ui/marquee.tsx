export default function Marquee({
  items,
  reverse = false,
  outline = false,
  speed = 38,
  className = "",
}: {
  items: string[]
  reverse?: boolean
  outline?: boolean
  speed?: number
  className?: string
}) {
  const row = [...items, ...items, ...items, ...items]
  return (
    <div className={`marquee ${outline ? "marquee-outline" : ""} ${className}`}>
      <div
        className="marquee-track"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {row.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-star" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
