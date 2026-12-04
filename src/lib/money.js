// Dinheiro sempre em centavos inteiros. Nada de ponto flutuante nas contas.
export const MAX_CENTAVOS = 99_999_999_99 // R$ 99.999.999,99

// Limpa o que a pessoa digita: só números e uma vírgula, no máximo 2 casas.
// Aceita ponto como vírgula (alguns teclados numéricos só têm ponto).
export function limparDigitado(texto) {
  let t = String(texto ?? '').replace(/[^\d,.]/g, '')
  if (t.includes(',')) {
    t = t.replace(/\./g, '') // com vírgula, pontos são separador de milhar
  } else {
    const i = t.lastIndexOf('.')
    if (i >= 0) {
      const depois = t.length - i - 1
      // "1.000" (3 dígitos depois) é milhar; "10.5" ou "10." é decimal
      t = depois === 3 && t.split('.').length >= 2 && t.indexOf('.') > 0
        ? t.replace(/\./g, '')
        : t.slice(0, i).replace(/\./g, '') + ',' + t.slice(i + 1)
    }
  }
  const k = t.indexOf(',')
  let int = k < 0 ? t : t.slice(0, k)
  const dec = k < 0 ? undefined : t.slice(k + 1)
  int = int.replace(/^0+(?=\d)/, '').slice(0, 8)
  if (dec === undefined) return int
  return (int || '0') + ',' + dec.replace(/,/g, '').slice(0, 2)
}

// "1.234,5" -> 123450 ; inválido -> null
export function paraCentavos(texto) {
  const t = limparDigitado(texto)
  if (!t || !/\d/.test(t)) return null
  const [int, dec = ''] = t.split(',')
  const c = Number(int || '0') * 100 + Number((dec + '00').slice(0, 2))
  return Number.isSafeInteger(c) ? c : null
}

// 123450 -> "1234,50" (para preencher o campo ao corrigir)
export function centavosParaCampo(c) {
  const v = Math.abs(c)
  const dec = v % 100
  return Math.floor(v / 100) + (dec ? ',' + String(dec).padStart(2, '0') : '')
}

const fmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
// 123450 -> "R$ 1.234,50" ; negativos com sinal de menos visível
export function brl(c) {
  const s = fmt.format(Math.abs(c) / 100).replace(/\s/g, '\u00a0') // R$ e número nunca se separam
  return c < 0 ? '−' + s : s
}

export function validarValor(texto) {
  const c = paraCentavos(texto)
  if (c === null || c <= 0) return { erro: 'Sandra, escreva um valor maior que zero.' }
  if (c > MAX_CENTAVOS) return { erro: 'Sandra, esse valor está grande demais. Confira os números.' }
  return { centavos: c }
}

export function totais(registros) {
  let entrou = 0, saiu = 0, casa = 0, pessoal = 0
  for (const r of registros) {
    if (r.tipo === 'entrada') entrou += r.valor
    else {
      saiu += r.valor
      if (r.classificacao === 'casa') casa += r.valor
      else pessoal += r.valor
    }
  }
  return { entrou, saiu, sobrou: entrou - saiu, casa, pessoal }
}
