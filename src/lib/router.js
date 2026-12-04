import { useEffect, useState } from 'react'

// Navegação por "#/caminho". Cada tela entra no histórico, então o botão
// "voltar" do celular volta uma etapa, como a Sandra espera.
const ler = () => (location.hash.replace(/^#/, '') || '/')
const depth = () => history.state?.depth || 0
let depoisDeVoltar = null

export function useRota() {
  const [rota, setRota] = useState(ler)
  useEffect(() => {
    const on = () => {
      if (depoisDeVoltar && depth() === 0) { const p = depoisDeVoltar; depoisDeVoltar = null; ir(p); return }
      setRota(ler())
    }
    window.addEventListener('popstate', on)
    window.addEventListener('hashchange', on)
    window.addEventListener('rota', on)
    return () => { window.removeEventListener('popstate', on); window.removeEventListener('hashchange', on); window.removeEventListener('rota', on) }
  }, [])
  return rota
}

const avisar = () => window.dispatchEvent(new Event('rota'))
export function ir(caminho, { trocar = false } = {}) {
  const url = '#' + caminho
  if (trocar) history.replaceState({ depth: depth() }, '', url)
  else history.pushState({ depth: depth() + 1 }, '', url)
  avisar()
}
export function voltar(seNaoDer = '/') {
  if (depth() > 0) history.back()
  else ir(seNaoDer, { trocar: true })
}
// Volta até o início; se "entao" for dado, abre essa tela por cima do início.
export function irParaInicio(entao) {
  const d = depth()
  if (d > 0) { depoisDeVoltar = entao || null; history.go(-d) }
  else { ir('/', { trocar: true }); if (entao) ir(entao) }
}
