import { useEffect, useState } from 'react'
import { useDados } from '../lib/store.jsx'
import { brl } from '../lib/money.js'
import { Icon } from '../components/Icons.jsx'
import { ir } from '../lib/router.js'
import { lerConfig } from '../lib/db.js'

export default function Inicio() {
  const { totais: t, registros, carregando } = useDados()
  const [lembrarCopia, setLembrarCopia] = useState(false)
  useEffect(() => {
    if (registros.length < 10) return setLembrarCopia(false)
    lerConfig('ultimaCopia').then((d) => setLembrarCopia(!d || Date.now() - new Date(d).getTime() > 30 * 86400000)).catch(() => {})
  }, [registros.length])
  const vazio = !carregando && registros.length === 0

  return (
    <main className="tela inicio">
      <header className="marca-topo">
        <span className="marca-selo" aria-hidden="true">S</span>
        <p className="marca-nome">Dinheiro da Sandra</p>
      </header>
      <h1 className="ola" tabIndex={-1}>Olá, Sandra!</h1>

      <section className="cartao-saldo" aria-labelledby="saldo-t">
        <div className="cartao-saldo-miolo">
          <h2 id="saldo-t">Quanto sobrou</h2>
          <p className={`valor-grande ${t.sobrou < 0 ? 'negativo' : ''}`} data-testid="sobrou">{carregando ? '…' : brl(t.sobrou)}</p>
          {t.sobrou < 0 && <p className="nota-negativo">Saiu mais dinheiro do que entrou.</p>}
        </div>
      </section>

      <div className="par-cartoes">
        <section className="cartao-mini mini-entrou" aria-labelledby="entrou-t">
          <h2 id="entrou-t">Entrou</h2>
          <p className="valor-medio" data-testid="entrou">{brl(t.entrou)}</p>
        </section>
        <section className="cartao-mini mini-saiu" aria-labelledby="saiu-t">
          <h2 id="saiu-t">Saiu</h2>
          <p className="valor-medio" data-testid="saiu">{brl(t.saiu)}</p>
        </section>
      </div>

      {vazio && (
        <div className="dica">
          <p>Para começar, anote quanto dinheiro você tem hoje.</p>
          <button type="button" className="link-dica" onClick={() => ir('/recebi/1?inicial=1')}>Anotar o dinheiro que já tenho</button>
        </div>
      )}

      <div className="acoes-principais">
        <button type="button" className="btn btn-grande btn-ouro" onClick={() => ir('/recebi/1')}>
          <span className="sinal" aria-hidden="true">+</span><span>Recebi dinheiro</span>
        </button>
        <button type="button" className="btn btn-grande btn-rosa" onClick={() => ir('/gastei/1')}>
          <span className="sinal" aria-hidden="true">−</span><span>Gastei dinheiro</span>
        </button>
      </div>

      <h2 className="subtitulo">Meus gastos</h2>
      <div className="par-cartoes">
        <button type="button" className="cartao-grupo" onClick={() => ir('/anotacoes/casa')} data-testid="card-casa">
          <span className="medal medal-rosa medal-lg" aria-hidden="true"><Icon name="casa" size={44} /></span>
          <span className="grupo-nome">Gastos da casa</span>
          <span className="valor-medio">{brl(t.casa)}</span>
        </button>
        <button type="button" className="cartao-grupo" onClick={() => ir('/anotacoes/pessoal')} data-testid="card-pessoal">
          <span className="medal medal-rosa medal-lg" aria-hidden="true"><Icon name="bolsa" size={44} /></span>
          <span className="grupo-nome">Gastos pessoais</span>
          <span className="valor-medio">{brl(t.pessoal)}</span>
        </button>
      </div>

      <button type="button" className="btn btn-neutro btn-largo" onClick={() => ir('/anotacoes')}>
        <Icon name="lista" size={36} /><span>Ver minhas anotações</span>
      </button>

      {lembrarCopia && (
        <p className="lembrete-copia">Faz tempo que você não guarda uma cópia das anotações. <button type="button" className="link" onClick={() => ir('/copia')}>Guardar cópia agora</button></p>
      )}
      <footer className="rodape-discreto">
        <button type="button" className="link" onClick={() => ir('/copia')}><Icon name="escudo" size={26} /> Cópia de segurança</button>
      </footer>
    </main>
  )
}
