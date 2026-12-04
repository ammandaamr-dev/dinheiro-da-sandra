// Armazenamento no próprio aparelho (IndexedDB). Nada sai do celular.
const NOME = 'dinheiro-da-sandra'
const VERSAO = 1
let dbPromise

function abrir() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(NOME, VERSAO)
      req.onupgradeneeded = () => {
        const db = req.result
        if (!db.objectStoreNames.contains('registros')) db.createObjectStore('registros', { keyPath: 'id' })
        if (!db.objectStoreNames.contains('config')) db.createObjectStore('config', { keyPath: 'chave' })
      }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
      req.onblocked = () => reject(new Error('blocked'))
    })
  }
  return dbPromise
}

async function tx(stores, modo, fn) {
  const db = await abrir()
  return new Promise((resolve, reject) => {
    const t = db.transaction(stores, modo)
    let out
    Promise.resolve(fn(t)).then((v) => { out = v })
    t.oncomplete = () => resolve(out)
    t.onerror = () => reject(t.error)
    t.onabort = () => reject(t.error || new Error('abort'))
  })
}
const req2p = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error) })

export const listar = () => tx('registros', 'readonly', (t) => req2p(t.objectStore('registros').getAll()))
export const salvar = (registro) => tx('registros', 'readwrite', (t) => { t.objectStore('registros').put(registro) })
export const apagar = (id) => tx('registros', 'readwrite', (t) => { t.objectStore('registros').delete(id) })
export const substituirTudo = (registros) => tx('registros', 'readwrite', (t) => {
  const s = t.objectStore('registros'); s.clear(); for (const r of registros) s.put(r)
})
export const lerConfig = (chave) => tx('config', 'readonly', (t) => req2p(t.objectStore('config').get(chave))).then((r) => r?.valor)
export const gravarConfig = (chave, valor) => tx('config', 'readwrite', (t) => { t.objectStore('config').put({ chave, valor }) })

// Pede ao navegador para não apagar os dados sozinho quando faltar espaço.
export async function pedirArmazenamentoPersistente() {
  try { if (navigator.storage?.persist && !(await navigator.storage.persisted())) await navigator.storage.persist() } catch {}
}
