import { useEffect, useState } from 'react'
import { useDados } from '../lib/store.jsx'
import { brl } from '../lib/money.js'
import { Icon } from '../components/Icons.jsx'
import { Moedas, Casa3D, Bolsa3D, Emblema } from '../components/Ilustracoes.jsx'
import { ir } from '../lib/router.js'
import { lerConfig } from '../lib/db.js'
import { diaDaSemana, dataAmigavel, hojeISO } from '../lib/dates.js'

// Número que "corre" até o valor certo ao abrir (rápido, e parado depois).
// Guarda o último saldo mostrado: depois de anotar, o número anda do antigo ao novo.
const ultimo = { current: 0 }
function useContagem(alvo) {
  const [v, setV] = useState(ultimo.current)
  const de = ultimo
  useEffect(() => {
    const calmo = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const inicio = de.current
    if (calmo || inicio === alvo) { setV(alvo); de.current = alvo; return }
    const t0 = performance.now(), dur = 700
    let raf
    const passo = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3)
      setV(Math.round(inicio + (alvo - inicio) * e))
      if (k < 1) raf = requestAnimationFrame(passo); else de.current = alvo
    }
    raf = requestAnimationFrame(passo)
    return () => { cancelAnimationFrame(raf); de.current = alvo }
  }, [alvo])
  return v
}

export default function Inicio() {
  const { totais: t, registros, carregando } = useDados()
  const [lembrarCopia, setLembrarCopia] = useState(false)
  useEffect(() => {
    if (registros.length < 10) return setLembrarCopia(false)
    lerConfig('ultimaCopia').then((d) => setLembrarCopia(!d || Date.now() - new Date(d).getTime() > 30 * 86400000)).catch(() => {})
  }, [registros.length])
  const sobrou = useContagem(carregando ? 0 : t.sobrou)
  const vazio = !carregando && registros.length === 0
  const hoje = hojeISO()
  const dia = diaDaSemana(hoje)

  return (
    <main className="tela inicio">
      <header className="topo-marca surge" style={{ '--d': 0 }}>
        <Emblema className="emblema" />
        <p className="logo" aria-label="Dinheiro da Sandra">
          <span className="logo-dinheiro" aria-hidden="true">Dinheiro</span>
          <span className="logo-sandra" aria-hidden="true">da Sandra</span>
        </p>
        <span className="enfeite" aria-hidden="true" />
      </header>
      <div className="saudacao surge" style={{ '--d': 0.5 }}>
        <h1 className="ola" tabIndex={-1}>Olá, Sandra!</h1>
        <p className="hoje">{dia[0].toUpperCase() + dia.slice(1)}, {dataAmigavel(hoje).replace('Hoje, ', '')}</p>
      </div>

      <section className="cartao-saldo surge" style={{ '--d': 1 }} aria-labelledby="saldo-t">
        <div className="cartao-topo">
          <h2 id="saldo-t">Quanto sobrou</h2>
          <Moedas className="moedas" />
        </div>
        <p className={`valor-grande ${t.sobrou < 0 ? 'negativo' : ''}`} data-testid="sobrou" aria-live="off">
          {carregando ? '…' : brl(sobrou)}
        </p>
        {t.sobrou < 0 && <p className="nota-negativo">Saiu mais dinheiro do que entrou.</p>}
        <div className="par-mini">
          <section className="mini mini-entrou" aria-labelledby="entrou-t">
            <h2 id="entrou-t"><span className="ponto" aria-hidden="true" />Entrou</h2>
            <p className="valor-medio" data-testid="entrou">{brl(t.entrou)}</p>
          </section>
          <section className="mini mini-saiu" aria-labelledby="saiu-t">
            <h2 id="saiu-t"><span className="ponto" aria-hidden="true" />Saiu</h2>
            <p className="valor-medio" data-testid="saiu">{brl(t.saiu)}</p>
          </section>
        </div>
      </section>

      <nav className="atalhos surge" style={{ '--d': 2 }} aria-label="O que você quer fazer?">
        <button type="button" className="atalho atalho-ouro" onClick={() => ir('/recebi/1')}>
          <span className="bola" aria-hidden="true"><Icon name="mais" size={52} /></span>
          <span className="atalho-nome">Recebi dinheiro</span>
        </button>
        <button type="button" className="atalho atalho-rosa" onClick={() => ir('/gastei/1')}>
          <span className="bola" aria-hidden="true"><Icon name="menos" size={52} /></span>
          <span className="atalho-nome">Gastei dinheiro</span>
        </button>
        <button type="button" className="atalho atalho-branco" onClick={() => ir('/anotacoes')}>
          <span className="bola" aria-hidden="true"><Icon name="lista" size={44} /></span>
          <span className="atalho-nome">Ver minhas anotações</span>
        </button>
      </nav>

      {vazio && (
        <button type="button" className="dica surge" style={{ '--d': 3 }} onClick={() => ir('/recebi/1?inicial=1')}>
          <span className="dica-icone" aria-hidden="true"><Icon name="cofre" size={36} /></span>
          <span>
            <span className="dica-titulo">Para começar</span>
            <span className="dica-texto">Anote o dinheiro que você já tem hoje.</span>
          </span>
          <Icon name="voltar" size={28} className="seta" />
        </button>
      )}

      <section className="surge" style={{ '--d': 3 }} aria-labelledby="gastos-t">
        <h2 id="gastos-t" className="subtitulo">Meus gastos</h2>
        <div className="blocos">
          <button type="button" className="bloco" onClick={() => ir('/anotacoes/casa')} data-testid="card-casa">
            <Casa3D className="bloco-ilustra" />
            <span className="bloco-texto"><span className="bloco-nome">Gastos da casa</span>
            <span className="valor-medio">{brl(t.casa)}</span></span>
          </button>
          <button type="button" className="bloco" onClick={() => ir('/anotacoes/pessoal')} data-testid="card-pessoal">
            <Bolsa3D className="bloco-ilustra" />
            <span className="bloco-texto"><span className="bloco-nome">Gastos pessoais</span>
            <span className="valor-medio">{brl(t.pessoal)}</span></span>
          </button>
        </div>
      </section>

      {lembrarCopia && (
        <p className="lembrete-copia">Faz tempo que você não guarda uma cópia das anotações. <button type="button" className="link" onClick={() => ir('/copia')}>Guardar cópia agora</button></p>
      )}
      <footer className="rodape-discreto surge" style={{ '--d': 4 }}>
        <button type="button" className="link" onClick={() => ir('/copia')}><Icon name="escudo" size={26} /> Cópia de segurança</button>
      </footer>
    </main>
  )
}
