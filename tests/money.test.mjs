import assert from 'node:assert/strict'
import { limparDigitado, paraCentavos, brl, validarValor, totais, centavosParaCampo } from '../src/lib/money.js'
const casos = [['100', 10000], ['100,5', 10050], ['100,50', 10050], ['30.50', 3050], ['1.000', 100000], ['1.000,25', 100025], ['0,99', 99], ['R$ 20,00', 2000], ['12,345', 1234], [',5', 50], ['10.', 1000]]
for (const [t, c] of casos) assert.equal(paraCentavos(t), c, t)
assert.equal(paraCentavos(''), null); assert.equal(paraCentavos('abc'), null)
assert.ok(validarValor('0').erro); assert.ok(validarValor('0,00').erro); assert.ok(validarValor('').erro); assert.ok(validarValor('-5').centavos === 500)
assert.equal(limparDigitado('10.'), '10,'); assert.equal(limparDigitado('007'), '7'); assert.equal(limparDigitado('1,2,3'), '1,23')
const n = (s) => s.replace(/\u00a0/g, ' '); assert.equal(n(brl(5000)), 'R$ 50,00'); assert.equal(n(brl(-2000)), '−R$ 20,00'); assert.equal(n(brl(123456789)), 'R$ 1.234.567,89')
assert.equal(centavosParaCampo(3050), '30,50'); assert.equal(centavosParaCampo(3000), '30')
const t = totais([{ tipo: 'entrada', valor: 10000 }, { tipo: 'saida', valor: 3000, classificacao: 'casa' }, { tipo: 'saida', valor: 2000, classificacao: 'pessoal' }])
assert.deepEqual(t, { entrou: 10000, saiu: 5000, sobrou: 5000, casa: 3000, pessoal: 2000 })
console.log('money ok')
