function linePoints(values, width, height, padding) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  return values.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (values.length - 1)
    const y = padding + ((max - value) * (height - padding * 2)) / (max - min || 1)
    return `${x},${y}`
  }).join(' ')
}

export function RevenueChart({ values, labels }) {
  const width = 720
  const height = 260
  const points = linePoints(values, width, height, 24)
  return (
    <div className="chart-wrap" role="img" aria-label="Revenue trend chart">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {[0, 1, 2, 3, 4].map((line) => <line key={line} x1="24" x2="696" y1={24 + line * 53} y2={24 + line * 53} className="chart-grid" />)}
        <polyline points={points} className="chart-line" />
        {values.map((value, index) => {
          const [x, y] = points.split(' ')[index].split(',')
          return <circle key={index} cx={x} cy={y} r="4" className="chart-point"><title>{labels[index]}: ${value}K</title></circle>
        })}
      </svg>
      <div className="chart-labels">{labels.map((label) => <span key={label}>{label}</span>)}</div>
    </div>
  )
}

export function ChannelBars({ values }) {
  return (
    <div className="bar-chart" role="img" aria-label="Sales channel contribution">
      {values.map((item) => (
        <div className="bar-row" key={item.label}>
          <span>{item.label}</span>
          <div className="bar-track"><div className="bar-fill" style={{ width: `${item.value}%` }} /></div>
          <b>{item.value}%</b>
        </div>
      ))}
    </div>
  )
}
