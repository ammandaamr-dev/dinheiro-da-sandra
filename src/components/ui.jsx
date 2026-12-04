import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react'
import { Icon } from './Icons.jsx'
import { limparDigitado, paraCentavos, brl } from '../lib/money.js'
import { voltar } from '../lib/router.js'

export function Tela({ titulo, children, voltarPara, semVoltar, rodape, className = '' }) {
  const h = useRef(null)
  const m = useRef(null)
  // Ao mudar de tela, o foco vai para a pergunta (leitores de tela leem em voz alta),
  // a não ser que um campo já tenha recebido o foco para digitar.
  useEffect(() => {
    window.scrollTo(0, 0)
    if (!m.current?.contains(document.activeElement)) h.current?.focus({ preventScroll: true })
  }, [titulo])
  return (
    <main ref={m} className={`tela ${className}`}>
      {!semVoltar && (
        <button type="button" className="btn-voltar" onClick={() => voltar(voltarPara)}>
          <Icon name="voltar" size={32} /> Voltar
        </button>
      )}
      <h1 ref={h} tabIndex={-1} className="pergunta">{titulo}</h1>
      {children}
      {rodape && <div className="rodape-acoes">{rodape}</div>}
    </main>
  )
}

export function Botao({ children, tom = 'neutro', icone, className = '', ...p }) {
  return (
    <button type="button" className={`btn btn-${tom} ${className}`} {...p}>
      {icone && <Icon name={icone} size={36} />}
      <span>{children}</span>
    </button>
  )
}

export function CampoDinheiro({ valor, onChange, erro, onEnter, rotulo }) {
  const id = useId()
  const c = paraCentavos(valor)
  return (
    <div className="campo-dinheiro">
      <label htmlFor={id} className="sr-only">{rotulo}</label>
      <div className={`dinheiro-caixa ${erro ? 'tem-erro' : ''}`}>
        <span className="prefixo" aria-hidden="true">R$</span>
        <input
          id={id} inputMode="decimal" size={6} autoComplete="off" enterKeyHint="next" placeholder="0,00"
          value={valor} aria-invalid={!!erro} aria-describedby={`${id}-ajuda ${id}-erro`}
          onChange={(e) => onChange(limparDigitado(e.target.value))}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.() } }}
          autoFocus
        />
      </div>
      <p id={`${id}-ajuda`} className="ajuda">{c ? <>Ficou assim: <strong>{brl(c)}</strong></> : 'Use a vírgula para os centavos. Exemplo: 25,50'}</p>
      <p id={`${id}-erro`} className="erro" role="alert">{erro || ''}</p>
    </div>
  )
}

export function Opcoes({ opcoes, valor, onEscolher, tom, legenda }) {
  return (
    <fieldset className="opcoes">
      <legend className="sr-only">{legenda}</legend>
      {opcoes.map(([nome, icone]) => (
        <button key={nome} type="button" className={`opcao opcao-${tom}`} aria-pressed={valor === nome} onClick={() => onEscolher(nome)}>
          <span className={`medal medal-${tom === 'ouro' ? 'ouro' : 'rosa'}`} aria-hidden="true"><Icon name={icone} size={36} /></span>
          <span>{nome}</span>
          {valor === nome && <span className="marca" aria-hidden="true"><Icon name="ok" size={28} /></span>}
        </button>
      ))}
    </fieldset>
  )
}

export function CampoTexto({ rotulo, valor, onChange, ...p }) {
  const id = useId()
  return (
    <div className="campo-texto">
      <label htmlFor={id}>{rotulo}</label>
      <input id={id} value={valor} maxLength={120} autoComplete="off" onChange={(e) => onChange(e.target.value)} {...p} />
    </div>
  )
}

// Caixa de confirmação acessível (usa <dialog>, que prende o foco e fecha com Esc).
export function Confirmar({ aberto, titulo, children, sim, nao, onSim, onNao }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (aberto && !d.open) d.showModal()
    if (!aberto && d.open) d.close()
  }, [aberto])
  return (
    <dialog ref={ref} className="dialogo" onCancel={(e) => { e.preventDefault(); onNao() }} aria-labelledby="dlg-t">
      <h2 id="dlg-t">{titulo}</h2>
      {children}
      <div className="dialogo-acoes">
        <Botao tom="perigo" icone="lixo" onClick={onSim}>{sim}</Botao>
        <Botao tom="neutro" icone="voltar" onClick={onNao} autoFocus>{nao}</Botao>
      </div>
    </dialog>
  )
}

const AvisoCtx = createContext(() => {})
export const useAviso = () => useContext(AvisoCtx)
export function AvisoProvider({ children }) {
  const [aviso, setAviso] = useState(null)
  const t = useRef()
  const mostrar = useCallback((texto, acao) => {
    clearTimeout(t.current)
    setAviso({ texto, acao, k: Date.now() })
    t.current = setTimeout(() => setAviso(null), acao ? 12000 : 5000)
  }, [])
  return (
    <AvisoCtx.Provider value={mostrar}>
      {children}
      <div className="aviso-area" role="status" aria-live="polite">
        {aviso && (
          <div className="aviso" key={aviso.k}>
            <span>{aviso.texto}</span>
            {aviso.acao && <button type="button" onClick={() => { aviso.acao.fn(); setAviso(null) }}>{aviso.acao.rotulo}</button>}
          </div>
        )}
      </div>
    </AvisoCtx.Provider>
  )
}
