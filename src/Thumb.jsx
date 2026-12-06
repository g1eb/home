// Drawn preview images, one motif per project. Swap any of them for a real
// screenshot by setting `image` on the project in data.js.

const EMBER = '#FF4500'
const PINK = '#FF5FA2'
const PEACH = '#FFB48A'
const PAPER = '#FFF4EC'

// Small deterministic pseudo-random so thumbnails are identical on every render.
const rand = (seed) => {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

const hex = (cx, cy, r) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')

function Town() {
  const r = 26
  const w = Math.sqrt(3) * r
  const cells = []
  const fills = { 7: EMBER, 9: PINK, 12: PEACH, 15: EMBER, 4: PINK }
  let n = 0
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const cx = 48 + col * w + (row % 2 ? w / 2 : 0)
      const cy = 40 + row * r * 1.5
      cells.push(
        <polygon key={n} points={hex(cx, cy, r - 2)} fill={fills[n] || 'none'}
          fillOpacity={fills[n] ? 0.9 : 0} stroke={PAPER} strokeOpacity=".35" strokeWidth="1.5" />,
      )
      n++
    }
  }
  return <>{cells}</>
}

function Cat() {
  return (
    <g transform="translate(160 108)">
      <polygon points="-52,-22 -44,-70 -12,-44" fill={PINK} />
      <polygon points="52,-22 44,-70 12,-44" fill={PINK} />
      <circle r="52" fill={EMBER} />
      <ellipse cx="-20" cy="-6" rx="7" ry="11" fill="#130065" />
      <ellipse cx="20" cy="-6" rx="7" ry="11" fill="#130065" />
      <polygon points="-6,12 6,12 0,20" fill={PAPER} />
      <g stroke={PAPER} strokeWidth="2" strokeLinecap="round" opacity=".8">
        <line x1="-30" y1="18" x2="-66" y2="12" /><line x1="-30" y1="24" x2="-64" y2="30" />
        <line x1="30" y1="18" x2="66" y2="12" /><line x1="30" y1="24" x2="64" y2="30" />
      </g>
    </g>
  )
}

function Heatmap({ seed }) {
  const next = rand(seed)
  const cells = []
  for (let c = 0; c < 15; c++) {
    for (let r = 0; r < 7; r++) {
      const v = next()
      cells.push(
        <rect key={`${c}-${r}`} x={34 + c * 17} y={42 + r * 17} width="13" height="13" rx="3"
          fill={v > 0.75 ? EMBER : v > 0.45 ? PINK : PAPER} fillOpacity={v > 0.45 ? 0.35 + v * 0.65 : 0.12} />,
      )
    }
  }
  return <>{cells}</>
}

function Sequencer() {
  const next = rand(7)
  const pads = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 8; c++) {
      const on = next() > 0.62
      pads.push(
        <rect key={`${r}-${c}`} x={38 + c * 31} y={36 + r * 33} width="26" height="26" rx="6"
          fill={on ? (r % 2 ? PINK : EMBER) : PAPER} fillOpacity={on ? 1 : 0.12} />,
      )
    }
  }
  return <>{pads}<rect x="131" y="28" width="26" height="140" rx="6" fill="none" stroke={PAPER} strokeOpacity=".7" strokeWidth="2" /></>
}

function Cloud() {
  const words = [
    ['words', 160, 104, 46, EMBER], ['cloud', 96, 66, 26, PAPER], ['text', 236, 70, 30, PINK],
    ['count', 232, 142, 24, PAPER], ['often', 82, 140, 28, PEACH], ['rare', 160, 44, 15, PAPER],
    ['size', 150, 164, 17, PINK], ['weight', 276, 108, 14, PAPER], ['more', 48, 100, 14, PAPER],
  ]
  return (
    <g fontFamily="Ubuntu, sans-serif" fontWeight="700" textAnchor="middle">
      {words.map(([w, x, y, s, f]) => (
        <text key={w} x={x} y={y} fontSize={s} fill={f} fillOpacity={f === PAPER ? 0.55 : 1}>{w}</text>
      ))}
    </g>
  )
}

function Text({ label }) {
  const next = rand(label.length * 13)
  return (
    <g fontFamily="Ubuntu, sans-serif" fontWeight="700">
      {label.split('').map((ch, i) => {
        const lift = next()
        return (
          <text key={i} x={46 + i * 34} y={120 - lift * 62} fontSize={44} fill={i % 3 === 0 ? EMBER : i % 3 === 1 ? PAPER : PINK}
            fillOpacity={0.35 + (1 - lift) * 0.65} transform={`rotate(${(lift - 0.5) * 24} ${46 + i * 34} ${120 - lift * 62})`}>{ch}</text>
        )
      })}
    </g>
  )
}

function Datetime({ variant }) {
  const parts = variant ? ['2016', '07', '10'] : ['12', '27', '17']
  return (
    <g fontFamily="Ubuntu, sans-serif" fontWeight="700" textAnchor="middle">
      {parts.map((p, i) => {
        const w = variant && i === 0 ? 96 : 68
        const x = variant ? [38, 146, 226][i] : 46 + i * 80
        return (
          <g key={i}>
            <rect x={x} y="62" width={w} height="76" rx="10" fill={PAPER} fillOpacity={i === 1 ? 1 : 0.12} />
            <text x={x + w / 2} y="114" fontSize="38" fill={i === 1 ? EMBER : PAPER}>{p}</text>
            <polygon points={`${x + w / 2 - 7},52 ${x + w / 2 + 7},52 ${x + w / 2},43`} fill={PAPER} fillOpacity=".5" />
            <polygon points={`${x + w / 2 - 7},148 ${x + w / 2 + 7},148 ${x + w / 2},157`} fill={PAPER} fillOpacity=".5" />
          </g>
        )
      })}
    </g>
  )
}

function Range() {
  return (
    <>
      <line x1="40" y1="100" x2="280" y2="100" stroke={PAPER} strokeOpacity=".2" strokeWidth="10" strokeLinecap="round" />
      <line x1="104" y1="100" x2="222" y2="100" stroke={EMBER} strokeWidth="10" strokeLinecap="round" />
      <circle cx="104" cy="100" r="17" fill={PAPER} />
      <circle cx="222" cy="100" r="17" fill={PAPER} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={40 + i * 30} y1="134" x2={40 + i * 30} y2={i % 4 === 0 ? 150 : 142} stroke={PAPER} strokeOpacity=".4" strokeWidth="2" />
      ))}
    </>
  )
}

function Notes() {
  return (
    <>
      <rect x="92" y="30" width="150" height="150" rx="10" fill={PINK} transform="rotate(6 167 105)" />
      <rect x="78" y="26" width="150" height="150" rx="10" fill={PAPER} />
      {[54, 78, 102, 126].map((y, i) => (
        <line key={y} x1="98" y1={y} x2={[208, 190, 200, 150][i]} y2={y} stroke="#130065" strokeOpacity={i === 0 ? 0.9 : 0.35} strokeWidth={i === 0 ? 7 : 5} strokeLinecap="round" />
      ))}
      <circle cx="204" cy="152" r="9" fill={EMBER} />
    </>
  )
}

function Ram() {
  const next = rand(21)
  return (
    <>
      {Array.from({ length: 5 }, (_, r) => {
        const used = 3 + Math.floor(next() * 9)
        return Array.from({ length: 12 }, (_, c) => (
          <rect key={`${r}-${c}`} x={40 + c * 20.5} y={40 + r * 26} width="15" height="18" rx="3"
            fill={c < used ? (c > 8 ? EMBER : PINK) : PAPER} fillOpacity={c < used ? 1 : 0.12} />
        ))
      })}
    </>
  )
}

function Tab({ minimal }) {
  return (
    <>
      <path d="M36 62 q0 -14 14 -14 h70 q10 0 14 10 l6 14 h144 v96 q0 8 -8 8 h-232 q-8 0 -8 -8 z" fill={PAPER} fillOpacity=".12" />
      <rect x="36" y="72" width="248" height="104" rx="8" fill={PAPER} fillOpacity=".1" />
      <circle cx="56" cy="60" r="5" fill={minimal ? PINK : EMBER} />
      <line x1="70" y1="60" x2="112" y2="60" stroke={PAPER} strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
      {minimal ? (
        <>
          <rect x="84" y="108" width="152" height="30" rx="15" fill={PAPER} />
          <circle cx="104" cy="123" r="6" fill="none" stroke={EMBER} strokeWidth="3" />
          <line x1="108.5" y1="127.5" x2="113" y2="132" stroke={EMBER} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <text x="160" y="126" textAnchor="middle" fontFamily="Ubuntu, sans-serif" fontWeight="700" fontSize="46" fill={PAPER}>10:34</text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={98 + i * 26} y="142" width="18" height="18" rx="5" fill={[EMBER, PINK, PEACH, PINK, EMBER][i]} />
          ))}
        </>
      )}
    </>
  )
}

function Scroll() {
  return (
    <>
      <rect x="128" y="34" width="64" height="104" rx="32" fill="none" stroke={PAPER} strokeOpacity=".75" strokeWidth="4" />
      <rect x="155" y="54" width="10" height="24" rx="5" fill={EMBER} />
      <polygon points="160,8 172,24 148,24" fill={PINK} />
      <polygon points="160,166 172,150 148,150" fill={PAPER} fillOpacity=".5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="40" y={40 + i * 26} width={[56, 40, 62, 34, 50][i]} height="12" rx="6" fill={PAPER} fillOpacity={i === 1 ? 0.6 : 0.14} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={[224, 240, 218, 246, 230][i]} y={40 + i * 26} width={[56, 40, 62, 34, 50][i]} height="12" rx="6" fill={PAPER} fillOpacity={i === 3 ? 0.6 : 0.14} />
      ))}
    </>
  )
}

const MOTIFS = {
  town: <Town />,
  cat: <Cat />,
  heatmap: <Heatmap seed={3} />,
  heatmap2: <Heatmap seed={88} />,
  heatmap3: <Heatmap seed={41} />,
  heatmap4: <Heatmap seed={150} />,
  scroll: <Scroll />,
  sequencer: <Sequencer />,
  cloud: <Cloud />,
  text: <Text label="React!?" />,
  text2: <Text label="Angular" />,
  datetime: <Datetime />,
  datetime2: <Datetime variant />,
  range: <Range />,
  notes: <Notes />,
  ram: <Ram />,
  tab: <Tab />,
  tab2: <Tab minimal />,
}

export default function Thumb({ kind, image, title }) {
  if (image) {
    return <img className="card__thumb" src={image} alt={`Screenshot of ${title}`} loading="lazy" />
  }
  return (
    <svg className="card__thumb" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="200" fill="#1B0A5C" fillOpacity="0.28" />
      {MOTIFS[kind]}
    </svg>
  )
}
