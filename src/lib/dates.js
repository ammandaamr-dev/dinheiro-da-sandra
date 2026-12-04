const pad = (n) => String(n).padStart(2, '0')
export const hojeISO = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const parse = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d) }
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado']

export function dataAmigavel(iso, hoje = new Date()) {
  const d = parse(iso)
  const h = parse(hojeISO(hoje))
  const diff = Math.round((h - d) / 86400000)
  const base = `${d.getDate()} de ${MESES[d.getMonth()]}` + (d.getFullYear() !== h.getFullYear() ? ` de ${d.getFullYear()}` : '')
  if (diff === 0) return `Hoje, ${base}`
  if (diff === 1) return `Ontem, ${base}`
  return base
}
export function diaDaSemana(iso) { return DIAS[parse(iso).getDay()] }
export function mesAno(iso) { const d = parse(iso); return `${MESES[d.getMonth()][0].toUpperCase()}${MESES[d.getMonth()].slice(1)} de ${d.getFullYear()}` }
export const chaveMes = (iso) => iso.slice(0, 7)
