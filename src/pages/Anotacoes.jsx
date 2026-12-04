import { useMemo, useState } from 'react'
import { Tela, Botao, Confirmar, useAviso } from '../components/ui.jsx'
import { Icon, iconeDe, rotulo } from '../components/Icons.jsx'
import { useDados } from '../lib/store.jsx'
import { brl, totais } from '../lib/money.js'
import { dataAmigavel, mesAno, chaveMes } from '../lib/dates.js'
import { ir } from '../lib/router.js'

const FILTROS = [
  ['', 'Tudo'],
  ['entradas', 'Entradas'],
  ['casa', 'Gastos da casa'],
  ['pessoal', 'Gastos pessoais'],
]
const TITULOS = { '': 'Minhas anotações', entradas: 'Dinheiro que entrou', casa: 'Gastos da casa', pessoal: 'Gastos pessoais' }
const VAZIO = {
  '': 'Você ainda não tem nenhuma anotação. Quando anotar um dinheiro que recebeu ou gastou, ele aparece aqui.',
  entradas: 'Nenhum dinheiro recebido anotado ainda.',
  casa: 'Nenhum gasto da casa anotado ainda.',
  pessoal: 'Nenhum gasto pessoal anotado ainda.',
}

export default function Anotacoes({ filtro = '' }) {
  const { registros, apagar, salvar } = useDados()
  const aviso = useAviso()
  const [paraApagar, setParaApagar] = useState(null)

  const lista = useMemo(() => registros.filter((r) =>
    !filtro ? true : filtro === 'entradas' ? r.tipo === 'entrada' : r.tipo === 'saida' && r.classificacao === filtro), [registros, filtro])
  const meses = useMemo(() => {
    const m = new Map()
    for (const r of lista) { const k = chaveMes(r.data); if (!m.has(k)) m.set(k, []); m.get(k).push(r) }
    return [...m.entries()]
  }, [lista])
  const somaFiltro = lista.reduce((s, r) => s + r.valor, 0)

  const confirmarApagar = async () => {
    const r = paraApagar
    setParaApagar(null)
    try {
      await apagar(r.id)
      aviso('Anotação apagada.', { rotulo: 'Desfazer', fn: () => salvar(r).then(() => aviso('Pronto, a anotação voltou.')) })
    } catch { aviso('Não consegui apagar. Tente de novo.') }
  }

  return (
    <Tela titulo={TITULOS[filtro] ?? TITULOS['']} className="tela-anotacoes">
      <nav className="filtros" aria-label="Mostrar">
        {FILTROS.map(([f, nome]) => (
          <button key={f} type="button" className="filtro" aria-current={filtro === f ? 'page' : undefined}
            onClick={() => ir(f ? `/anotacoes/${f}` : '/anotacoes', { trocar: true })}>{nome}</button>
        ))}
      </nav>

      {filtro && lista.length > 0 && (
        <p className="total-filtro">Total: <strong>{brl(somaFiltro)}</strong></p>
      )}

      {lista.length === 0 && <p className="vazio">{VAZIO[filtro] ?? VAZIO['']}</p>}

      {meses.map(([k, itens]) => {
        const t = totais(itens)
        return (
          <section key={k} className="mes" aria-labelledby={`m-${k}`}>
            <h2 id={`m-${k}`} className="mes-titulo">{mesAno(itens[0].data)}</h2>
            {!filtro && <p className="mes-resumo">Entrou {brl(t.entrou)} · Saiu {brl(t.saiu)}</p>}
            <ul className="lista">
              {itens.map((r) => (
                <li key={r.id} className={`item item-${r.tipo}`} data-testid="item">
                  <div className="item-topo">
                    <span className={`medal medal-${r.tipo === 'entrada' ? 'ouro' : 'rosa'}`} aria-hidden="true"><Icon name={iconeDe(r)} size={36} /></span>
                    <div className="item-texto">
                      <p className="item-desc">{rotulo(r)}</p>
                      <p className="item-meta">{dataAmigavel(r.data)}</p>
                      <p className="item-meta">{r.tipo === 'entrada' ? 'Entrada' : r.classificacao === 'casa' ? 'Gasto da casa' : 'Gasto pessoal'}</p>
                    </div>
                    <p className={`item-valor ${r.tipo === 'entrada' ? 'pos' : 'neg'}`}>
                      <span className="sr-only">{r.tipo === 'entrada' ? 'Entrou' : 'Saiu'} </span>
                      <span aria-hidden="true">{r.tipo === 'entrada' ? '+ ' : '− '}</span>{brl(r.valor)}
                    </p>
                  </div>
                  <div className="item-acoes">
                    <Botao tom="neutro" icone="lapis" onClick={() => ir(`/corrigir/${r.id}`)} aria-label={`Corrigir ${rotulo(r)}, ${brl(r.valor)}`}>Corrigir</Botao>
                    <Botao tom="perigo-leve" icone="lixo" onClick={() => setParaApagar(r)} aria-label={`Apagar ${rotulo(r)}, ${brl(r.valor)}`}>Apagar</Botao>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      <Confirmar aberto={!!paraApagar} titulo="Sandra, deseja apagar esta anotação?" sim="Sim, apagar" nao="Não, voltar" onSim={confirmarApagar} onNao={() => setParaApagar(null)}>
        {paraApagar && <p className="dialogo-item">{rotulo(paraApagar)} · <strong>{brl(paraApagar.valor)}</strong><br />{dataAmigavel(paraApagar.data)}</p>}
      </Confirmar>
    </Tela>
  )
}
