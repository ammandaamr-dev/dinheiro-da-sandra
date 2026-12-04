import { useId } from 'react'

// Logo da Amanda redesenhado em SVG para poder animar:
// o "D" rosa se desenha, as moedas caem e empilham, a estrelinha brilha
// e a faixa dourada corre por baixo do nome. O texto fica parado.
const OURO = [['0', '#A66A00'], ['.2', '#D4AF37'], ['.38', '#FFF5BC'], ['.44', '#FFFFFF'], ['.52', '#FFD700'], ['.76', '#D4AF37'], ['.9', '#FFF5BC'], ['1', '#A66A00']]

export function MonogramaD({ className = '' }) {
  const u = useId().replace(/:/g, '')
  const ouro = `o${u}`, rosa = `r${u}`, lado = `l${u}`
  return (
    <svg className={`mono ${className}`} viewBox="0 0 130 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={ouro} x1="0" y1="0" x2="1" y2=".4">{OURO.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
        <linearGradient id={lado} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D4AF37" /><stop offset="1" stopColor="#A66A00" /></linearGradient>
        <linearGradient id={rosa} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E7A0B2" /><stop offset=".45" stopColor="#CD7591" /><stop offset="1" stopColor="#A8475F" /></linearGradient>
      </defs>
      {/* barriga e cabeça do D (traço que se desenha) */}
      <path className="mono-traco t1" pathLength="1" d="M33 40C22 33 25 13 46 11H78C108 11 124 35 124 60C124 88 103 108 72 108H42" fill="none" stroke={`url(#${rosa})`} strokeWidth="8.5" strokeLinecap="round" />
      {/* haste inclinada */}
      <path className="mono-traco t2" pathLength="1" d="M63 16 46 104" fill="none" stroke={`url(#${rosa})`} strokeWidth="10" strokeLinecap="round" />
      {/* laço de baixo */}
      <path className="mono-traco t3" pathLength="1" d="M46 104C32 114 13 107 15 90 17 73 48 64 76 82" fill="none" stroke={`url(#${rosa})`} strokeWidth="5" strokeLinecap="round" />
      {/* moedas */}
      {[2, 1, 0].map((i) => (
        <g key={i} className={`mono-moeda m${i}`}>
          <g transform={`translate(0 ${i * -12})`}>
            <ellipse cx="94" cy="86" rx="20" ry="7" fill={`url(#${lado})`} />
            <rect x="74" y="79" width="40" height="7" fill={`url(#${lado})`} />
            <ellipse cx="94" cy="79" rx="20" ry="7" fill={`url(#${ouro})`} />
            <ellipse cx="94" cy="79" rx="13" ry="4" fill="none" stroke="#A66A00" strokeOpacity=".35" strokeWidth="1.2" />
          </g>
        </g>
      ))}
      {/* estrelinha */}
      <path className="mono-brilho" d="M106 30c1.3 6.4 3.1 8.2 9.4 9.4-6.3 1.2-8.1 3-9.4 9.4-1.3-6.4-3.1-8.2-9.4-9.4 6.3-1.2 8.1-3 9.4-9.4z" fill={`url(#${ouro})`} />
    </svg>
  )
}

export function Faixa({ className = '' }) {
  const u = useId().replace(/:/g, '')
  return (
    <svg className={`faixa ${className}`} viewBox="0 0 220 16" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs><linearGradient id={`f${u}`} x1="0" x2="1"><stop offset="0" stopColor="#A66A00" /><stop offset=".35" stopColor="#D4AF37" /><stop offset=".55" stopColor="#FFF5BC" /><stop offset=".7" stopColor="#FFD700" /><stop offset="1" stopColor="#D4AF37" /></linearGradient></defs>
      <path className="faixa-traco" pathLength="1" d="M3 13C50 2 110 2 150 6S205 9 217 3" fill="none" stroke={`url(#f${u})`} strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

export default function Logo() {
  return (
    <div className="logo-marca">
      <MonogramaD />
      <p className="logo-nome">
        <span className="logo-linha1">Dinheiro da</span>
        <span className="logo-linha2">Sandra</span>
        <Faixa />
      </p>
    </div>
  )
}
