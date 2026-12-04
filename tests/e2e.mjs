// Testes de aceite do Dinheiro da Sandra (Playwright, celular simulado).
// Rodar: npm run build && npx vite preview --port 4173 & node tests/e2e.mjs
import { createRequire } from 'node:module'
import fs from 'node:fs'
const require = createRequire(import.meta.url)
const { chromium, devices } = require('playwright')
const U = process.env.URL || 'http://localhost:4173/'
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
let ok = 0, falhas = 0
const checar = (cond, nome) => { if (cond) { ok++; console.log('✓', nome) } else { falhas++; console.log('✗', nome) } }
const n = (s) => (s || '').replace(/ /g, ' ').trim()

const b = await chromium.launch()
const ctx = await b.newContext({ ...devices['Pixel 7'], reducedMotion: 'reduce' })
const p = await ctx.newPage()
const erros = []
p.on('pageerror', (e) => erros.push(e.message))
const botao = (nome) => p.getByRole('button', { name: nome, exact: true })
const texto = async (id) => n(await p.getByTestId(id).textContent())
const inicio = async () => { await p.waitForTimeout(150); await p.goto(U).catch(() => p.goto(U)); await p.waitForSelector('[data-testid="sobrou"]') }

async function receber(valor, origem) {
  await p.getByRole('button', { name: /Recebi dinheiro/ }).click()
  await p.keyboard.type(valor)
  await botao('Continuar').click()
  await botao(origem).click()
  await botao('Continuar').click()
  await botao('Salvar').click()
  await p.getByText('Prontinho, Sandra! Seu dinheiro foi anotado.').waitFor()
  await botao('Voltar ao início').click()
  await p.waitForSelector('.inicio')
}
async function gastar(valor, classe, cat) {
  await p.getByRole('button', { name: /Gastei dinheiro/ }).click()
  await p.keyboard.type(valor)
  await botao('Continuar').click()
  await botao(classe).click()
  await botao(cat).click()
  await botao('Continuar').click()
  await botao('Salvar').click()
  await p.getByText('Prontinho, Sandra! Seu gasto foi anotado.').waitFor()
  await botao('Voltar ao início').click()
  await p.waitForSelector('.inicio')
}

await inicio()
// Começa zerado, sem registro fictício
checar(await texto('sobrou') === 'R$ 0,00' && await texto('entrou') === 'R$ 0,00', 'começa com saldo zero')
await p.getByRole('button', { name: /Ver minhas anotações/ }).click()
checar(await p.getByText('Você ainda não tem nenhuma anotação').isVisible(), 'lista vazia mostra mensagem')
await inicio()

// Valores inválidos
await p.getByRole('button', { name: /Recebi dinheiro/ }).click()
checar((await p.locator('input').getAttribute('inputmode')) === 'decimal', 'campo abre teclado numérico (inputmode decimal)')
await botao('Continuar').click()
checar(await p.getByText('Sandra, escreva um valor maior que zero.').isVisible(), 'valor vazio é recusado')
await p.keyboard.type('0,00'); await botao('Continuar').click()
checar(await p.getByText('Sandra, escreva um valor maior que zero.').isVisible(), 'valor zero é recusado')
await p.locator('input').fill('abc-')
checar((await p.locator('input').inputValue()) === '', 'letras e sinais não entram no campo')
await p.locator('input').fill('12,345')
checar((await p.locator('input').inputValue()) === '12,34', 'no máximo 2 casas de centavos')
// Voltar não perde o preenchimento
await p.locator('input').fill('100')
await botao('Continuar').click()
await botao('Salário').click()
await botao('Continuar').click()
await p.getByRole('button', { name: 'Voltar' }).last().click()
checar(await botao('Salário').getAttribute('aria-pressed') === 'true', 'voltar mantém a origem escolhida')
await p.getByRole('button', { name: 'Voltar' }).first().click()
checar((await p.locator('input').inputValue()) === '100', 'voltar mantém o valor digitado')
// Clique repetido no Salvar grava uma vez só
await botao('Continuar').click(); await botao('Continuar').click()
await botao('Salvar').dblclick().catch(() => {})
await p.getByText('Prontinho, Sandra!').first().waitFor()
await botao('Voltar ao início').click(); await p.waitForSelector('.inicio')
checar(await texto('entrou') === 'R$ 100,00', 'clique duplo no Salvar não duplica (Entrou R$ 100,00)')

// Critério de aceite principal
await gastar('30', 'Da casa', 'Mercado')
await gastar('20,00', 'Pessoal', 'Farmácia')
const t = { entrou: await texto('entrou'), saiu: await texto('saiu'), sobrou: await texto('sobrou') }
const casa = n(await p.getByTestId('card-casa').textContent()), pessoal = n(await p.getByTestId('card-pessoal').textContent())
checar(t.entrou === 'R$ 100,00' && t.saiu === 'R$ 50,00' && t.sobrou === 'R$ 50,00', `Entrou 100 / Saiu 50 / Sobrou 50 (${JSON.stringify(t)})`)
checar(casa.endsWith('R$ 30,00') && pessoal.endsWith('R$ 20,00'), 'Casa R$ 30,00 e Pessoal R$ 20,00')

// Reabrir mantém os registros
await p.reload(); await p.waitForSelector('[data-testid="sobrou"]'); await p.waitForTimeout(200)
checar(await texto('sobrou') === 'R$ 50,00', 'recarregar mantém os registros')
const p2 = await ctx.newPage(); await p2.goto(U); await p2.waitForTimeout(500)
checar(n(await p2.getByTestId('sobrou').textContent()) === 'R$ 50,00', 'abrir em outra aba mantém os registros'); await p2.close()

// Corrigir
await p.getByTestId('card-casa').click()
checar(await p.getByTestId('item').count() === 1, 'cartão Gastos da casa abre só os gastos da casa')
await p.getByRole('button', { name: /^Corrigir/ }).click()
await p.locator('input[inputmode="decimal"]').fill('45,50')
await botao('Salvar correção').click()
await p.waitForSelector('.tela-anotacoes')
await inicio()
checar(await texto('saiu') === 'R$ 65,50' && await texto('sobrou') === 'R$ 34,50' && n(await p.getByTestId('card-casa').textContent()).endsWith('R$ 45,50'), 'corrigir valor atualiza todos os totais')
// Corrigir data e trocar para pessoal
await p.getByTestId('card-casa').click()
await p.getByRole('button', { name: /^Corrigir/ }).click()
await botao('Pessoal').click(); await botao('Roupas').click()
await p.locator('#data').fill('2026-11-15')
await botao('Salvar correção').click()
await inicio()
checar(n(await p.getByTestId('card-casa').textContent()).endsWith('R$ 0,00') && n(await p.getByTestId('card-pessoal').textContent()).endsWith('R$ 65,50') && await texto('saiu') === 'R$ 65,50', 'mudar casa→pessoal move o total sem contar duas vezes')
await p.getByRole('button', { name: /Ver minhas anotações/ }).click()
checar(await p.getByText('Novembro de 2026').isVisible(), 'data corrigida aparece no mês certo')

// Apagar com confirmação
await p.getByRole('button', { name: /^Apagar Farmácia/ }).click()
checar(await p.getByText('Sandra, deseja apagar esta anotação?').isVisible(), 'pergunta antes de apagar')
await botao('Não, voltar').click()
checar(await p.getByTestId('item').count() === 3, '“Não, voltar” não apaga')
await p.getByRole('button', { name: /^Apagar Farmácia/ }).click()
await botao('Sim, apagar').click()
await p.waitForTimeout(200)
checar(await p.getByTestId('item').count() === 2, '“Sim, apagar” apaga')
await botao('Desfazer').click(); await p.waitForTimeout(200)
checar(await p.getByTestId('item').count() === 3, 'Desfazer traz a anotação de volta')
await p.getByRole('button', { name: /^Apagar Farmácia/ }).click(); await botao('Sim, apagar').click(); await p.waitForTimeout(200)
await inicio()
checar(await texto('saiu') === 'R$ 45,50' && await texto('sobrou') === 'R$ 54,50', 'apagar atualiza os totais')

// Saldo negativo
await gastar('200', 'Pessoal', 'Passeio')
checar(await texto('sobrou') === '−R$ 145,50' && await p.getByText('Saiu mais dinheiro do que entrou.').isVisible(), 'saldo negativo aparece com sinal de menos')

// Teclado: Tab chega nos botões principais e Enter funciona
await inicio()
let achou = false
for (let i = 0; i < 12 && !achou; i++) { await p.keyboard.press('Tab'); achou = /Recebi dinheiro/.test(await p.evaluate(() => document.activeElement?.textContent || '')) }
await p.keyboard.press('Enter')
checar(achou && await p.getByRole('heading', { name: 'Sandra, quanto você recebeu?' }).isVisible(), 'navegação por teclado (Tab + Enter)')
await p.keyboard.type('5'); await p.keyboard.press('Enter')
checar(await p.getByRole('heading', { name: 'Sandra, de onde veio esse dinheiro?' }).isVisible(), 'Enter no valor avança')
await inicio()

// Texto ampliado (200%) sem rolagem horizontal
for (const rota of ['', '#/anotacoes', '#/gastei/1', '#/copia']) {
  await p.goto(U + rota); await p.waitForTimeout(300)
  await p.addStyleTag({ content: 'html{font-size:275% !important}' })
  await p.waitForTimeout(100)
  const sw = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  checar(sw <= 1, `texto 200% sem rolagem horizontal em "${rota || 'início'}" (sobra ${sw}px)`)
}
// Tamanho mínimo dos botões
await inicio()
const menores = await p.evaluate(() => [...document.querySelectorAll('.btn')].filter((e) => e.getBoundingClientRect().height < 72).length)
checar(menores === 0, 'botões com pelo menos 72px de altura')
// Acessibilidade automática (axe)
for (const rota of ['', '#/anotacoes', '#/recebi/1', '#/copia']) {
  await p.goto(U + rota); await p.waitForTimeout(300)
  await p.evaluate(axeSrc)
  const r = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] }))
  checar(r.violations.length === 0, `axe sem problemas em "${rota || 'início'}"` + (r.violations.length ? ': ' + r.violations.map((v) => v.id + ' ' + v.nodes[0].target).join('; ') : ''))
}

// Backup e restauração
await p.goto(U + '#/copia'); await p.waitForTimeout(300)
const [down] = await Promise.all([p.waitForEvent('download'), botao('Salvar cópia no aparelho').click()])
const arq = await down.path()
const dados = JSON.parse(fs.readFileSync(arq, 'utf8'))
checar(dados.app === 'dinheiro-da-sandra' && dados.registros.length === 3 && dados.registros.every((r) => Number.isInteger(r.valor)), 'cópia baixada tem as 3 anotações em centavos')
await inicio()
await gastar('1000', 'Da casa', 'Aluguel')
await p.goto(U + '#/copia'); await p.waitForTimeout(300)
await p.getByTestId('arquivo').setInputFiles(arq)
await p.waitForTimeout(300)
checar(await p.getByText('Sandra, deseja trocar suas anotações pelas da cópia?').isVisible(), 'restaurar pede confirmação')
await botao('Sim, trocar').click(); await p.waitForTimeout(300)
await inicio()
checar(await texto('sobrou') === '−R$ 145,50', 'restaurar volta exatamente ao saldo da cópia')
await p.goto(U + '#/copia'); await p.waitForTimeout(200)
await p.getByTestId('arquivo').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"oi":1}') })
checar(await p.getByText('Esse arquivo não é uma cópia do Dinheiro da Sandra.').waitFor({ timeout: 3000 }).then(() => true, () => false), 'arquivo errado é recusado')

// Sem envio de dados para terceiros
const hosts = new Set()
p.on('request', (r) => hosts.add(new URL(r.url()).host))
await inicio(); await receber('1', 'Venda')
checar([...hosts].every((h) => h === new URL(U).host), 'nenhuma requisição para outros sites: ' + [...hosts].join(','))

// Offline depois do primeiro acesso
await p.goto(U); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(800)
await ctx.setOffline(true)
await p.reload(); await p.waitForSelector('[data-testid="sobrou"]', { timeout: 8000 }).catch(() => {})
checar(await texto('sobrou').catch(() => '') === '−R$ 144,50', 'abre sem internet e mostra os dados')
await gastar('4,50', 'Pessoal', 'Transporte').catch(() => {})
checar(await texto('sobrou').catch(() => '') === '−R$ 149,00', 'anota gasto sem internet')
await ctx.setOffline(false)

checar(erros.length === 0, 'sem erros no console da página ' + erros.join(' | '))
await b.close()
console.log(`\n${ok} verificações passaram, ${falhas} falharam.`)
process.exit(falhas ? 1 : 0)
