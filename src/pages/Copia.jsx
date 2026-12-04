import { useEffect, useRef, useState } from 'react'
import { Tela, Botao, Confirmar, useAviso } from '../components/ui.jsx'
import { Icon } from '../components/Icons.jsx'
import { useDados } from '../lib/store.jsx'
import { montarBackup, nomeArquivo, lerBackup } from '../lib/backup.js'
import { lerConfig, gravarConfig } from '../lib/db.js'
import { dataAmigavel, hojeISO } from '../lib/dates.js'
import { brl, totais } from '../lib/money.js'

let pedidoInstalar = null
if (typeof window !== 'undefined') window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); pedidoInstalar = e })

export default function Copia() {
  const { registros, substituirTudo } = useDados()
  const aviso = useAviso()
  const [ultima, setUltima] = useState(null)
  const [restaurar, setRestaurar] = useState(null)
  const [erro, setErro] = useState('')
  const [podeInstalar, setPodeInstalar] = useState(!!pedidoInstalar)
  const arquivo = useRef(null)
  useEffect(() => { lerConfig('ultimaCopia').then(setUltima).catch(() => {}) }, [])

  const marcarCopia = async () => { const agora = new Date().toISOString(); await gravarConfig('ultimaCopia', agora).catch(() => {}); setUltima(agora) }
  const blob = () => new Blob([montarBackup(registros)], { type: 'application/json' })

  const baixar = async () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob()); a.download = nomeArquivo()
    document.body.appendChild(a); a.click(); a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
    await marcarCopia()
    aviso('Cópia salva na pasta de downloads do aparelho.')
  }
  const arquivoCompartilhar = () => new File([blob()], nomeArquivo(), { type: 'application/json' })
  const podeEnviar = typeof navigator !== 'undefined' && !!navigator.canShare && (() => { try { return navigator.canShare({ files: [arquivoCompartilhar()] }) } catch { return false } })()
  const enviar = async () => {
    try {
      await navigator.share({ files: [arquivoCompartilhar()], title: 'Cópia do Dinheiro da Sandra' })
      await marcarCopia()
    } catch (e) { if (e?.name !== 'AbortError') aviso('Não deu para enviar. Tente “Salvar cópia no aparelho”.') }
  }
  const escolheu = async (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    setErro('')
    try {
      if (f.size > 20 * 1024 * 1024) throw new Error('Esse arquivo é grande demais para ser uma cópia.')
      setRestaurar(lerBackup(await f.text()))
    } catch (err) { setErro(err.message) }
  }
  const confirmarRestaurar = async () => {
    const r = restaurar
    setRestaurar(null)
    try { await substituirTudo(r.registros); aviso(`Pronto! ${r.registros.length} anotações foram recuperadas.`) }
    catch { setErro('Não consegui recuperar. Tente de novo.') }
  }
  const instalar = async () => { if (!pedidoInstalar) return; pedidoInstalar.prompt(); await pedidoInstalar.userChoice.catch(() => {}); pedidoInstalar = null; setPodeInstalar(false) }

  return (
    <Tela titulo="Cópia de segurança" className="tela-copia">
      <div className="aviso-caixa">
        <Icon name="escudo" size={40} />
        <p>Suas anotações ficam guardadas <strong>só neste aparelho</strong>, e não são enviadas para ninguém. Se o aplicativo for apagado, o celular for trocado ou os dados do navegador forem limpos, <strong>as anotações podem se perder</strong>. Por isso, de vez em quando, guarde uma cópia.</p>
      </div>
      <p className="texto-medio">{ultima ? `Última cópia: ${dataAmigavel(hojeISO(new Date(ultima)))}.` : 'Você ainda não guardou nenhuma cópia.'} Você tem {registros.length} {registros.length === 1 ? 'anotação' : 'anotações'}.</p>

      <h2 className="rotulo-secao">Guardar uma cópia</h2>
      {podeEnviar && <Botao tom="ouro" icone="enviar" className="btn-largo" onClick={enviar}>Enviar cópia (WhatsApp, e-mail…)</Botao>}
      <Botao tom={podeEnviar ? 'neutro' : 'ouro'} icone="baixar" className="btn-largo" onClick={baixar}>Salvar cópia no aparelho</Botao>
      <p className="ajuda">Dica: envie a cópia para você mesma no WhatsApp. Assim ela fica guardada fora do celular.</p>

      <h2 className="rotulo-secao">Recuperar anotações</h2>
      <p className="ajuda">Use só se você trocou de celular ou perdeu as anotações. As anotações de agora serão trocadas pelas da cópia.</p>
      <input ref={arquivo} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={escolheu} data-testid="arquivo" />
      <Botao tom="neutro" icone="abrir" className="btn-largo" onClick={() => arquivo.current?.click()}>Abrir uma cópia</Botao>
      <p className="erro" role="alert">{erro}</p>

      {podeInstalar && <>
        <h2 className="rotulo-secao">Colocar na tela do celular</h2>
        <Botao tom="neutro" icone="instalar" className="btn-largo" onClick={instalar}>Instalar o aplicativo</Botao>
      </>}

      <Confirmar aberto={!!restaurar} titulo="Sandra, deseja trocar suas anotações pelas da cópia?" sim="Sim, trocar" nao="Não, voltar" onSim={confirmarRestaurar} onNao={() => setRestaurar(null)}>
        {restaurar && <p className="dialogo-item">A cópia tem <strong>{restaurar.registros.length} anotações</strong> e o saldo dela é <strong>{brl(totais(restaurar.registros).sobrou)}</strong>.{restaurar.criadoEm ? ` Ela foi feita em ${dataAmigavel(hojeISO(new Date(restaurar.criadoEm)))}.` : ''}</p>}
      </Confirmar>
    </Tela>
  )
}
