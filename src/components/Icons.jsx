// Ícones desenhados à mão (traço), sempre usados ao lado de uma palavra.
const P = {
  casa: <><path d="M3.5 11 12 4l8.5 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5.5h4V20" /></>,
  bolsa: <><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></>,
  mais: <><path d="M12 5v14M5 12h14" /></>,
  menos: <><path d="M5 12h14" /></>,
  lista: <><rect x="5" y="3.5" width="14" height="17" rx="2.5" /><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4.5" /></>,
  voltar: <><path d="M15 5l-7 7 7 7" /></>,
  ok: <><path d="M5 12.5l4.5 4.5L19 7.5" /></>,
  lapis: <><path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z" /><path d="M13.5 7l3 3" /></>,
  lixo: <><path d="M4.5 7h15" /><path d="M9.5 7V4.5h5V7" /><path d="M6.5 7l1 13h9l1-13" /><path d="M10 11v5.5M14 11v5.5" /></>,
  escudo: <><path d="M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6z" /><path d="M9 12l2.2 2.2L15.5 10" /></>,
  // entradas
  salario: <><rect x="3" y="6.5" width="18" height="11" rx="2" /><circle cx="12" cy="12" r="2.6" /><path d="M6.5 9.5v5M17.5 9.5v5" /></>,
  venda: <><path d="M3.5 12.5 11 5h7.5v7.5L11 20z" /><circle cx="15" cy="8.5" r="1.4" /></>,
  presente: <><rect x="4" y="9" width="16" height="11" rx="1.5" /><path d="M3.5 9h17M12 9v11" /><path d="M12 9c-1-3.5-5.5-4.5-5.5-2S10 9 12 9c2 0 5.5 0 5.5-2S13 5.5 12 9z" /></>,
  cofre: <><path d="M5 11.5c0-3.3 3.1-5.5 7-5.5 3.2 0 5.7 1.4 6.6 3.5H20v4h-1.6c-.4 1-1.2 1.9-2.2 2.5V19h-3v-2.2h-2.4V19h-3v-3.2C6.2 14.8 5 13.3 5 11.5z" /><path d="M10 6.3V4.5h4" /><circle cx="15.5" cy="10.5" r=".6" fill="currentColor" /></>,
  outro: <><circle cx="6" cy="12" r="1.4" fill="currentColor" /><circle cx="12" cy="12" r="1.4" fill="currentColor" /><circle cx="18" cy="12" r="1.4" fill="currentColor" /></>,
  // casa
  mercado: <><path d="M3 4.5h2.5l2.2 10.5h10.5l2-7.5H6.5" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>,
  agua: <><path d="M12 3.5c3.5 4.5 6 7.7 6 10.7a6 6 0 0 1-12 0c0-3 2.5-6.2 6-10.7z" /><path d="M9 14.5a3 3 0 0 0 3 3" /></>,
  luz: <><path d="M9 17.5h6M10 20.5h4" /><path d="M8.5 14.5C7 13.3 6 11.5 6 9.5a6 6 0 0 1 12 0c0 2-1 3.8-2.5 5l-.5 3h-6z" /></>,
  gas: <><path d="M12 3c1 3.5 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.5 1.3-4.2 2.5-5.3.3 1.8 1.2 2.8 2.3 3.3C11 9 11 6 12 3z" /></>,
  aluguel: <><circle cx="8" cy="12" r="4" /><path d="M12 12h9M18 12v3M21 12v2.5" /></>,
  // pessoal
  farmacia: <><rect x="3.5" y="8" width="17" height="8" rx="4" transform="rotate(-45 12 12)" /><path d="M9.2 9.2l5.6 5.6" /></>,
  roupas: <><path d="M8.5 4 4 6.5 5.5 11 7.5 10v10h9V10l2 1 1.5-4.5L15.5 4c-.5 1.5-1.8 2.5-3.5 2.5S9 5.5 8.5 4z" /></>,
  cabelo: <><circle cx="6.5" cy="17" r="2.8" /><circle cx="17.5" cy="17" r="2.8" /><path d="M8.5 15 18 4M15.5 15 6 4" /></>,
  passeio: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" /></>,
  transporte: <><rect x="5" y="3.5" width="14" height="14" rx="2.5" /><path d="M5 11h14M8 17.5V20M16 17.5V20" /><circle cx="8.5" cy="14.3" r=".8" fill="currentColor" /><circle cx="15.5" cy="14.3" r=".8" fill="currentColor" /></>,
  instalar: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M12 7v7M9 11.5l3 3 3-3" /></>,
  enviar: <><path d="M4 12 20 4l-4 16-4-6.5z" /><path d="M12 13.5 20 4" /></>,
  abrir: <><path d="M4 7.5V18a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 18V9.5A1.5 1.5 0 0 0 18.5 8H11L9 5.5H5.5A1.5 1.5 0 0 0 4 7v.5" /><path d="M12 16.5v-5M9.5 14l2.5-2.5 2.5 2.5" /></>,
  baixar: <><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" /><path d="M5 19.5h14" /></>,
}

export function Icon({ name, size = 40, className = '' }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {P[name] || P.outro}
    </svg>
  )
}

// Ícone dentro de um "medalhão": ouro para entradas, rosa para gastos.
export function Medal({ name, tone = 'ouro', size = 'md' }) {
  return <span className={`medal medal-${tone} medal-${size}`} aria-hidden="true"><Icon name={name} size={size === 'lg' ? 44 : 36} /></span>
}

export const CATEGORIAS = {
  entrada: [['Salário', 'salario'], ['Venda', 'venda'], ['Presente', 'presente'], ['Saldo inicial', 'cofre'], ['Outro', 'outro']],
  casa: [['Mercado', 'mercado'], ['Água', 'agua'], ['Luz', 'luz'], ['Gás', 'gas'], ['Aluguel', 'aluguel'], ['Outro', 'outro']],
  pessoal: [['Farmácia', 'farmacia'], ['Roupas', 'roupas'], ['Cabelo', 'cabelo'], ['Passeio', 'passeio'], ['Transporte', 'transporte'], ['Outro', 'outro']],
}
export function iconeDe(r) {
  const lista = r.tipo === 'entrada' ? CATEGORIAS.entrada : CATEGORIAS[r.classificacao] || CATEGORIAS.pessoal
  return (lista.find(([n]) => n === r.categoria) || [null, r.tipo === 'entrada' ? 'mais' : r.classificacao === 'casa' ? 'casa' : 'bolsa'])[1]
}
export function rotulo(r) {
  if (r.categoria && r.categoria !== 'Outro') return r.descricao ? `${r.categoria} · ${r.descricao}` : r.categoria
  return r.descricao || (r.tipo === 'entrada' ? 'Dinheiro recebido' : 'Gasto')
}
