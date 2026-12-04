import { hojeISO } from './dates.js'

export function montarBackup(registros) {
  return JSON.stringify({ app: 'dinheiro-da-sandra', versao: 1, criadoEm: new Date().toISOString(), registros }, null, 1)
}
export const nomeArquivo = () => `dinheiro-da-sandra-copia-${hojeISO()}.json`

const ISO_DIA = /^\d{4}-\d{2}-\d{2}$/
export function lerBackup(texto) {
  let dados
  try { dados = JSON.parse(texto) } catch { throw new Error('Esse arquivo não é uma cópia do Dinheiro da Sandra.') }
  if (!dados || dados.app !== 'dinheiro-da-sandra' || !Array.isArray(dados.registros)) throw new Error('Esse arquivo não é uma cópia do Dinheiro da Sandra.')
  const ok = []
  for (const r of dados.registros) {
    if (!r || typeof r.id !== 'string' || !['entrada', 'saida'].includes(r.tipo)) continue
    if (!Number.isSafeInteger(r.valor) || r.valor <= 0) continue
    if (typeof r.data !== 'string' || !ISO_DIA.test(r.data)) continue
    ok.push({
      id: r.id, tipo: r.tipo, valor: r.valor,
      categoria: String(r.categoria ?? '').slice(0, 60), descricao: String(r.descricao ?? '').slice(0, 120),
      classificacao: r.tipo === 'saida' ? (r.classificacao === 'casa' ? 'casa' : 'pessoal') : null,
      data: r.data, criadoEm: String(r.criadoEm || new Date().toISOString()), atualizadoEm: r.atualizadoEm ? String(r.atualizadoEm) : undefined,
    })
  }
  return { registros: ok, criadoEm: dados.criadoEm }
}
