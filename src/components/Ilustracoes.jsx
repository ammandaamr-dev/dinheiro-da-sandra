import { useId } from 'react'

// Ilustrações com volume (gradientes e brilhos), no ouro e rosa da Sandra.
const OURO = [['0', '#A66A00'], ['.2', '#D4AF37'], ['.38', '#FFF5BC'], ['.44', '#FFFFFF'], ['.52', '#FFD700'], ['.76', '#D4AF37'], ['.9', '#FFF5BC'], ['1', '#A66A00']]
const Ouro = ({ id, x2 = 1, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{OURO.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
)

export function Moedas({ className = '' }) {
  const u = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 160 140" aria-hidden="true" focusable="false">
      <defs>
        <Ouro id={`o${u}`} />
        <linearGradient id={`l${u}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D4AF37" /><stop offset="1" stopColor="#A66A00" /></linearGradient>
        <radialGradient id={`s${u}`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#CD7591" stopOpacity=".35" /><stop offset="1" stopColor="#CD7591" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="80" cy="128" rx="62" ry="10" fill={`url(#s${u})`} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(0 ${-i * 15})`}>
          <ellipse cx="62" cy="112" rx="40" ry="13" fill={`url(#l${u})`} />
          <rect x="22" y="104" width="80" height="8" fill={`url(#l${u})`} />
          <ellipse cx="62" cy="104" rx="40" ry="13" fill={`url(#o${u})`} />
          <ellipse cx="62" cy="104" rx="28" ry="8" fill="none" stroke="#A66A00" strokeOpacity=".35" strokeWidth="2" />
        </g>
      ))}
      <g className="moeda-solta">
        <circle cx="122" cy="52" r="28" fill={`url(#l${u})`} />
        <circle cx="120" cy="50" r="28" fill={`url(#o${u})`} />
        <circle cx="120" cy="50" r="20" fill="none" stroke="#A66A00" strokeOpacity=".4" strokeWidth="2.5" />
        <text x="120" y="58" textAnchor="middle" fontSize="22" fontWeight="800" fill="#7A4E00" fontFamily="Figtree Variable, sans-serif">R$</text>
      </g>
      <path d="M38 30l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFF5BC" className="brilho b1" />
      <path d="M146 100l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFD700" className="brilho b2" />
    </svg>
  )
}

export function Casa3D({ className = '' }) {
  const u = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 120 110" aria-hidden="true" focusable="false">
      <defs>
        <Ouro id={`o${u}`} x2="1" y2=".3" />
        <linearGradient id={`p${u}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FCD6DF" /><stop offset="1" stopColor="#F2A2B6" /></linearGradient>
        <linearGradient id={`d${u}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#DE8FA6" /><stop offset="1" stopColor="#CD7591" /></linearGradient>
      </defs>
      <ellipse cx="60" cy="102" rx="44" ry="6" fill="#CD7591" opacity=".2" />
      <rect x="24" y="48" width="72" height="52" rx="8" fill={`url(#p${u})`} />
      <rect x="24" y="48" width="72" height="10" fill="#E99AAE" opacity=".5" />
      <path d="M14 54 60 16l46 38c3 2.5 1.5 7-2.4 7H16.4c-3.9 0-5.4-4.5-2.4-7z" fill={`url(#o${u})`} />
      <path d="M22 52 60 21l38 31" fill="none" stroke="#FFFFFF" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="50" y="70" width="20" height="30" rx="5" fill={`url(#d${u})`} />
      <circle cx="65" cy="86" r="1.8" fill="#FFF5BC" />
      <rect x="32" y="66" width="13" height="13" rx="3" fill="#FFFFFF" opacity=".9" />
      <rect x="75" y="66" width="13" height="13" rx="3" fill="#FFFFFF" opacity=".9" />
      <rect x="77" y="22" width="10" height="20" rx="2" fill="#DE8FA6" />
    </svg>
  )
}

export function Bolsa3D({ className = '' }) {
  const u = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 120 110" aria-hidden="true" focusable="false">
      <defs>
        <Ouro id={`o${u}`} />
        <linearGradient id={`p${u}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FCD6DF" /><stop offset=".6" stopColor="#F2A2B6" /><stop offset="1" stopColor="#DE8FA6" /></linearGradient>
      </defs>
      <ellipse cx="60" cy="102" rx="42" ry="6" fill="#CD7591" opacity=".2" />
      <path d="M42 44V34a18 18 0 0 1 36 0v10" fill="none" stroke={`url(#o${u})`} strokeWidth="7" strokeLinecap="round" />
      <path d="M26 42h68l6 50a8 8 0 0 1-8 9H28a8 8 0 0 1-8-9z" fill={`url(#p${u})`} />
      <path d="M30 48h60" stroke="#FFFFFF" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="54" r="4" fill={`url(#o${u})`} />
      <circle cx="78" cy="54" r="4" fill={`url(#o${u})`} />
      <rect x="46" y="66" width="28" height="18" rx="5" fill={`url(#o${u})`} />
      <path d="M52 75h16" stroke="#A66A00" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

// Emblema da marca: moeda de ouro polido com o "S" da Sandra e um coração rosa.
export function Emblema({ className = '' }) {
  const u = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <Ouro id={`o${u}`} />
        <linearGradient id={`b${u}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D4AF37" /><stop offset="1" stopColor="#A66A00" /></linearGradient>
        <radialGradient id={`c${u}`} cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".6" stopColor="#FFF5BC" /><stop offset="1" stopColor="#F7E3A1" /></radialGradient>
      </defs>
      <circle cx="50" cy="53" r="44" fill={`url(#b${u})`} />
      <circle cx="50" cy="50" r="44" fill={`url(#o${u})`} />
      <circle cx="50" cy="50" r="35" fill={`url(#c${u})`} />
      <circle cx="50" cy="50" r="35" fill="none" stroke="#D4AF37" strokeWidth="2" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2
        return <circle key={i} cx={50 + Math.cos(a) * 39.5} cy={50 + Math.sin(a) * 39.5} r="1.3" fill="#FFF5BC" opacity=".8" />
      })}
      <text x="50" y="66" textAnchor="middle" fontSize="46" fontWeight="800" fill="#422D35" fontFamily="Figtree Variable, Figtree, sans-serif">S</text>
      <path d="M71 26c-2.6-3.3-7.6-1.4-7.2 2.6.3 3 3.9 5.4 7.2 7.6 3.3-2.2 6.9-4.6 7.2-7.6.4-4-4.6-5.9-7.2-2.6z" fill="#CD7591" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  )
}
