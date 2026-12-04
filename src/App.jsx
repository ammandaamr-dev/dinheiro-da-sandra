import { useEffect, useState } from 'react'
import { useRota } from './lib/router.js'
import { useDados, novoId } from './lib/store.jsx'
import Inicio from './pages/Inicio.jsx'
import Fluxo from './pages/Fluxo.jsx'
import Anotacoes from './pages/Anotacoes.jsx'
import Corrigir from './pages/Corrigir.jsx'
import Copia from './pages/Copia.jsx'

const rascunhoNovo = () => ({ id: novoId(), criadoEm: new Date().toISOString(), valorTexto: '', categoria: '', descricao: '', classificacao: '', salvo: false })

export default function App() {
  const rota = useRota()
  const { falha } = useDados()
  const [caminho, qs = ''] = rota.split('?')
  const query = Object.fromEntries(new URLSearchParams(qs))
  const partes = caminho.split('/').filter(Boolean)
  const [rascunho, setRascunho] = useState(rascunhoNovo)

  // Ao voltar para o início, o próximo registro começa do zero.
  useEffect(() => { if (partes.length === 0) setRascunho(rascunhoNovo()) }, [caminho]) // eslint-disable-line

  let tela
  if (partes[0] === 'recebi' || partes[0] === 'gastei') {
    tela = <Fluxo key={partes[0]} tipo={partes[0] === 'recebi' ? 'entrada' : 'saida'} passo={partes[1] || '1'} rascunho={rascunho} setRascunho={setRascunho} query={query} />
  } else if (partes[0] === 'anotacoes') tela = <Anotacoes filtro={partes[1] || ''} />
  else if (partes[0] === 'corrigir') tela = <Corrigir id={partes[1]} />
  else if (partes[0] === 'copia') tela = <Copia />
  else tela = <Inicio />

  return <>
    {falha && <p className="faixa-erro" role="alert">Sandra, este navegador não deixou guardar as anotações. Abra o aplicativo pelo ícone da tela inicial ou fora da “janela anônima”.</p>}
    <div key={caminho} className="palco">{tela}</div>
  </>
}
