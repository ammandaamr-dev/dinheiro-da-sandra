import { useState } from 'react'
import { Tela, Botao, CampoDinheiro, Opcoes, CampoTexto, useAviso } from '../components/ui.jsx'
import { Icon, CATEGORIAS } from '../components/Icons.jsx'
import { useDados } from '../lib/store.jsx'
import { centavosParaCampo, validarValor } from '../lib/money.js'
import { hojeISO } from '../lib/dates.js'
import { voltar } from '../lib/router.js'

export default function Corrigir({ id }) {
  const { registros, salvar, carregando } = useDados()
  const original = registros.find((r) => r.id === id)
  if (carregando) return null
  if (!original) return <Tela titulo="Sandra, não encontrei essa anotação."><p className="vazio">Ela pode ter sido apagada.</p></Tela>
  return <Formulario original={original} salvar={salvar} />
}

function Formulario({ original, salvar }) {
  const aviso = useAviso()
  const [f, setF] = useState({ ...original, valorTexto: centavosParaCampo(original.valor) })
  const [erros, setErros] = useState({})
  const [salvando, setSalvando] = useState(false)
  const set = (p) => setF((x) => ({ ...x, ...p }))
  const opcoes = f.tipo === 'entrada' ? CATEGORIAS.entrada : CATEGORIAS[f.classificacao || 'casa']

  const gravar = async () => {
    if (salvando) return
    const v = validarValor(f.valorTexto)
    const e = {}
    if (v.erro) e.valor = v.erro
    if (!f.data || f.data > '2999-12-31' || f.data < '1900-01-01') e.data = 'Sandra, escolha uma data.'
    if (f.tipo === 'saida' && !f.classificacao) e.classificacao = 'Sandra, escolha se foi da casa ou pessoal.'
    if (!f.categoria && !f.descricao.trim()) e.categoria = 'Sandra, escolha uma opção ou escreva com suas palavras.'
    setErros(e)
    if (Object.keys(e).length) return
    setSalvando(true)
    try {
      await salvar({
        id: f.id, tipo: f.tipo, valor: v.centavos, categoria: f.categoria || 'Outro', descricao: f.descricao.trim(),
        classificacao: f.tipo === 'saida' ? f.classificacao : null, data: f.data, criadoEm: f.criadoEm, atualizadoEm: new Date().toISOString(),
      })
      aviso('Prontinho, Sandra! A anotação foi corrigida.')
      voltar('/anotacoes')
    } catch { setSalvando(false); setErros({ geral: 'Não consegui salvar. Tente de novo, por favor.' }) }
  }

  return (
    <Tela titulo="Sandra, o que você quer corrigir?" voltarPara="/anotacoes"
      rodape={<><Botao tom="ouro" icone="ok" onClick={gravar} disabled={salvando}>{salvando ? 'Salvando…' : 'Salvar correção'}</Botao><Botao tom="neutro" icone="voltar" onClick={() => voltar('/anotacoes')}>Cancelar</Botao></>}>
      <h2 className="rotulo-secao">Valor</h2>
      <CampoDinheiro rotulo="Valor em reais" valor={f.valorTexto} onChange={(v) => set({ valorTexto: v })} erro={erros.valor} onEnter={gravar} />

      <h2 className="rotulo-secao">Esse dinheiro…</h2>
      <div className="alternar" role="group" aria-label="Tipo">
        <button type="button" aria-pressed={f.tipo === 'entrada'} onClick={() => f.tipo !== 'entrada' && set({ tipo: 'entrada', classificacao: null, categoria: '' })}><Icon name="mais" size={32} />Entrou</button>
        <button type="button" aria-pressed={f.tipo === 'saida'} onClick={() => f.tipo !== 'saida' && set({ tipo: 'saida', classificacao: 'casa', categoria: '' })}><Icon name="menos" size={32} />Saiu (gasto)</button>
      </div>

      {f.tipo === 'saida' && <>
        <h2 className="rotulo-secao">O gasto foi…</h2>
        <div className="alternar" role="group" aria-label="Classificação">
          <button type="button" aria-pressed={f.classificacao === 'casa'} onClick={() => f.classificacao !== 'casa' && set({ classificacao: 'casa', categoria: '' })}><Icon name="casa" size={32} />Da casa</button>
          <button type="button" aria-pressed={f.classificacao === 'pessoal'} onClick={() => f.classificacao !== 'pessoal' && set({ classificacao: 'pessoal', categoria: '' })}><Icon name="bolsa" size={32} />Pessoal</button>
        </div>
        <p className="erro" role="alert">{erros.classificacao || ''}</p>
      </>}

      <h2 className="rotulo-secao">{f.tipo === 'entrada' ? 'De onde veio' : 'Com o quê'}</h2>
      <Opcoes legenda="Categoria" opcoes={opcoes} tom={f.tipo === 'entrada' ? 'ouro' : 'rosa'} valor={f.categoria} onEscolher={(c) => set({ categoria: f.categoria === c ? '' : c })} />
      <CampoTexto rotulo="Detalhe (não é obrigatório)" valor={f.descricao} onChange={(v) => set({ descricao: v })} />
      <p className="erro" role="alert">{erros.categoria || ''}</p>

      <div className="campo-texto">
        <label htmlFor="data">Data</label>
        <input id="data" type="date" value={f.data} max={hojeISO(new Date(Date.now() + 366 * 86400000))} onChange={(e) => set({ data: e.target.value })} />
      </div>
      <p className="erro" role="alert">{erros.data || erros.geral || ''}</p>
    </Tela>
  )
}
