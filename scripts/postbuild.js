// Depois do build: carimba a versão no service worker e lista os arquivos
// que ele deve guardar para o app abrir sem internet.
import fs from 'node:fs'
import path from 'node:path'
const dist = new URL('../dist/', import.meta.url).pathname
const lista = []
const andar = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) andar(p); else lista.push(path.relative(dist, p).split(path.sep).join('/')) } }
andar(dist)
const assets = lista.filter((f) => f !== 'sw.js' && f !== 'index.html' && !f.endsWith('.svg') || f === 'icons/icon.svg')
const sw = path.join(dist, 'sw.js')
fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace('__BUILD_ID__', Date.now().toString(36)).replace('__ASSETS__', JSON.stringify(assets)))
console.log('sw: ' + assets.length + ' arquivos para uso offline')
