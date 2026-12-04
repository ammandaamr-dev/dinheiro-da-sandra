import { useEffect, useRef, useState } from 'react'
import { Tela, Botao, CampoDinheiro, Opcoes, CampoTexto } from '../components/ui.jsx'
import { Icon, CATEGORIAS, rotulo } from '../components/Icons.jsx'
import { Casa3D, Bolsa3D } from '../components/Ilustracoes.jsx'
import { validarValor, paraCentavos, brl } from '../lib/money.js'
import { dataAmigavel, hojeISO } from '../lib/dates.js'
import { ir, irParaInicio } from '../lib/router.js'
import { useDados } from '../lib/store.jsx'

// Fluxo passo a passo: uma pergunta por tela.
// tipo: 'entrada' (Recebi) ou 'saida' (Gastei). O rascunho vive no App,
// então voltar uma etapa nunca apaga o que já foi preenchido.
export default function Fluxo({ tipo, passo, rascunho: r, setRascunho, query }) {
  const base = tipo === 'entrada' ? '/recebi' : '/gastei'
  const total = tipo === 'entrada' ? 3 : 4
  const set = (p) => setRascunho((x) => ({ ...x, ...p }))
  const { salvar, totais } = useDados()

  useEffect(() => {
    if (query.inicial && !r.categoria) set({ categoria: 'Saldo inicial' })
  }, []) // eslint-disable-line

  // Proteções: não pular etapas nem salvar duas vezes
  const falta = passo !== 'pronto' && Number(passo) > 1 && !paraCentavos(r.valorTexto)
  const jaSalvo = r.salvo && passo !== 'pronto'
  useEffect(() => {
    if (jaSalvo) ir('/', { trocar: true })
    else if (falta) ir(`${base}/1`, { trocar: true })
  }, [jaSalvo, falta]) // eslint-disable-line
  if (falta || jaSalvo) return null

  const etapa = <p className="etapa">Etapa {passo} de {total}</p>

  if (passo === '1') return <PassoValor tipo={tipo} r={r} set={set} etapa={etapa} proximo={() => ir(tipo === 'entrada' && r.categoria === 'Saldo inicial' && query.inicial ? `${base}/3` : `${base}/2`)} />

  if (tipo === 'entrada' && passo === '2') return (
    <PassoCategoria titulo="Sandra, de onde veio esse dinheiro?" opcoes={CATEGORIAS.entrada} tom="ouro" r={r} set={set} etapa={etapa} proximo={() => ir(`${base}/3`)} />
  )

  if (tipo === 'saida' && passo === '2') return (
    <Tela titulo="Sandra, esse gasto foi da casa ou pessoal?">
      {etapa}
      <div className="escolha-dupla">
        {[['casa', Casa3D, 'Da casa'], ['pessoal', Bolsa3D, 'Pessoal']].map(([v, Ilustra, nome]) => (
          <button key={v} type="button" className="escolha-grande" aria-pressed={r.classificacao === v}
            onClick={() => { set(r.classificacao === v ? {} : { classificacao: v, categoria: '' }); ir(`${base}/3`) }}>
            <Ilustra className="escolha-ilustra" />
            <span>{nome}</span>
          </button>
        ))}
      </div>
    </Tela>
  )

  if (tipo === 'saida' && passo === '3') {
    if (!r.classificacao) { queueMicrotask(() => ir(`${base}/2`, { trocar: true })); return null }
    return <PassoCategoria titulo="Sandra, com o que você gastou?" opcoes={CATEGORIAS[r.classificacao]} tom="rosa" r={r} set={set} etapa={etapa} proximo={() => ir(`${base}/4`)} />
  }

  if ((tipo === 'entrada' && passo === '3') || (tipo === 'saida' && passo === '4')) {
    if (!r.categoria && !r.descricao.trim()) { queueMicrotask(() => ir(`${base}/${tipo === 'entrada' ? 2 : 3}`, { trocar: true })); return null }
    return <PassoConfirmar tipo={tipo} r={r} set={set} etapa={etapa} salvar={salvar} base={base} />
  }

  if (passo === 'pronto') return (
    <Tela titulo={tipo === 'entrada' ? 'Prontinho, Sandra! Seu dinheiro foi anotado.' : 'Prontinho, Sandra! Seu gasto foi anotado.'} semVoltar className="tela-pronto">
      <div className="pronto-selo" aria-hidden="true"><Icon name="ok" size={72} /><span className="chuva">{[[-90,-70],[85,-80],[-110,10],[115,0],[-70,85],[75,90],[0,-115],[0,115]].map(([x, y], i) => <i key={i} style={{ '--x': x + 'px', '--y': y + 'px' }} />)}</span></div>
      <p className="texto-grande">Agora sobrou <strong>{brl(totais.sobrou)}</strong>.</p>
      <Botao tom="ouro" className="btn-largo" onClick={() => irParaInicio()}>Voltar ao início</Botao>
    </Tela>
  )

  queueMicrotask(() => ir('/', { trocar: true }))
  return null
}

function PassoValor({ tipo, r, set, etapa, proximo }) {
  const [erro, setErro] = useState('')
  const continuar = () => {
    const v = validarValor(r.valorTexto)
    if (v.erro) return setErro(v.erro)
    setErro(''); proximo()
  }
  const titulo = tipo === 'entrada'
    ? (r.categoria === 'Saldo inicial' ? 'Sandra, quanto dinheiro você tem hoje?' : 'Sandra, quanto você recebeu?')
    : 'Sandra, quanto você gastou?'
  return (
    <Tela titulo={titulo} rodape={<Botao tom={tipo === 'entrada' ? 'ouro' : 'rosa'} className="btn-largo" onClick={continuar}>Continuar</Botao>}>
      {etapa}
      <CampoDinheiro rotulo="Valor em reais" valor={r.valorTexto} onChange={(v) => { set({ valorTexto: v }); if (erro) setErro('') }} erro={erro} onEnter={continuar} />
    </Tela>
  )
}

function PassoCategoria({ titulo, opcoes, tom, r, set, etapa, proximo }) {
  const [erro, setErro] = useState('')
  const continuar = () => {
    if (!r.categoria && !r.descricao.trim()) return setErro('Sandra, escolha uma opção ou escreva com suas palavras.')
    if (!r.categoria) set({ categoria: 'Outro' })
    proximo()
  }
  const outro = r.categoria === 'Outro'
  return (
    <Tela titulo={titulo} rodape={<Botao tom={tom} className="btn-largo" onClick={continuar}>Continuar</Botao>}>
      {etapa}
      <Opcoes legenda={titulo} opcoes={opcoes} tom={tom} valor={r.categoria} onEscolher={(c) => { set({ categoria: r.categoria === c ? '' : c }); setErro('') }} />
      <CampoTexto
        rotulo={outro || !r.categoria ? 'Ou escreva com suas palavras:' : 'Quer escrever mais algum detalhe? (não é obrigatório)'}
        placeholder={tom === 'ouro' ? 'Exemplo: aluguel do quartinho' : 'Exemplo: remédio da pressão'}
        valor={r.descricao} onChange={(v) => { set({ descricao: v }); setErro('') }}
        enterKeyHint="next" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); continuar() } }}
      />
      <p className="erro" role="alert">{erro}</p>
    </Tela>
  )
}

function PassoConfirmar({ tipo, r, set, etapa, salvar, base }) {
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')
  const trava = useRef(false)
  const valor = paraCentavos(r.valorTexto)
  const registro = {
    id: r.id, tipo, valor,
    categoria: r.categoria || 'Outro', descricao: r.descricao.trim(),
    classificacao: tipo === 'saida' ? r.classificacao : null,
    data: r.data || hojeISO(), criadoEm: r.criadoEm,
  }
  const gravar = async () => {
    if (trava.current) return // evita salvar duas vezes com cliques repetidos
    trava.current = true; setSalvando(true)
    try {
      await salvar(registro)
      set({ salvo: true })
      irParaInicio(`${base}/pronto`)
    } catch {
      trava.current = false; setSalvando(false)
      setErro('Sandra, não consegui anotar agora. Tente de novo, por favor.')
    }
  }
  return (
    <Tela titulo="Sandra, está tudo certinho?">
      {etapa}
      <dl className={`resumo resumo-${tipo}`}>
        <div><dt>Valor</dt><dd className="valor-medio">{brl(valor)}</dd></div>
        <div><dt>{tipo === 'entrada' ? 'De onde veio' : 'Com o quê'}</dt><dd>{rotulo(registro)}</dd></div>
        <div><dt>Tipo</dt><dd>{tipo === 'entrada' ? 'Dinheiro que entrou' : registro.classificacao === 'casa' ? 'Gasto da casa' : 'Gasto pessoal'}</dd></div>
        <div><dt>Data</dt><dd>{dataAmigavel(registro.data)}</dd></div>
      </dl>
      <p className="erro" role="alert">{erro}</p>
      <div className="rodape-acoes duas">
        <Botao tom={tipo === 'entrada' ? 'ouro' : 'rosa'} icone="ok" onClick={gravar} disabled={salvando} aria-busy={salvando}>{salvando ? 'Salvando…' : 'Salvar'}</Botao>
        <Botao tom="neutro" icone="voltar" onClick={() => history.back()} disabled={salvando}>Voltar</Botao>
      </div>
    </Tela>
  )
}
