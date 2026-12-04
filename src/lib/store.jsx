import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as db from './db.js'
import { totais } from './money.js'

const Ctx = createContext(null)
export const useDados = () => useContext(Ctx)

export function DadosProvider({ children }) {
  const [registros, setRegistros] = useState(null) // null = carregando
  const [falha, setFalha] = useState(false)

  const recarregar = useCallback(async () => {
    try { setRegistros(await db.listar()) } catch { setFalha(true); setRegistros([]) }
  }, [])
  useEffect(() => { recarregar() }, [recarregar])

  const salvar = useCallback(async (r) => {
    await db.salvar(r)
    setRegistros((lista) => [...(lista || []).filter((x) => x.id !== r.id), r])
    db.pedirArmazenamentoPersistente()
  }, [])
  const apagar = useCallback(async (id) => {
    await db.apagar(id)
    setRegistros((lista) => (lista || []).filter((x) => x.id !== id))
  }, [])
  const substituirTudo = useCallback(async (novos) => { await db.substituirTudo(novos); await recarregar() }, [recarregar])

  const ordenados = useMemo(() => [...(registros || [])].sort((a, b) => (b.data.localeCompare(a.data)) || String(b.criadoEm).localeCompare(String(a.criadoEm))), [registros])
  const soma = useMemo(() => totais(registros || []), [registros])
  const v = useMemo(() => ({ carregando: registros === null, falha, registros: ordenados, totais: soma, salvar, apagar, substituirTudo }), [registros, falha, ordenados, soma, salvar, apagar, substituirTudo])
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>
}

export const novoId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2))
