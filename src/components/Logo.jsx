// Logo da Amanda (imagem original), separado em camadas para animar:
// o "D" aparece, as moedas caem e empilham, a estrelinha brilha.
// O texto do logo só aparece suavemente e depois fica parado.
// Camadas geradas por scripts/logo-camadas.py a partir de design/logo-original.png
import d from '../assets/logo/d.webp'
import moedas from '../assets/logo/moedas.webp'
import brilho from '../assets/logo/brilho.webp'
import texto from '../assets/logo/texto.webp'
const SRC = { d, moedas, brilho, texto }
const CAMADAS = [
  ['d', { left: 11.02, top: 1.87, width: 73.33 }],
  ['moedas', { left: 45.71, top: 24.27, width: 21.36 }],
  ['brilho', { left: 62.72, top: 16.27, width: 7.76 }],
  ['texto', { left: 1.63, top: 60.27, width: 96.73 }],
]

export default function Logo() {
  return (
    <div className="logo-img" role="img" aria-label="Dinheiro da Sandra">
      {CAMADAS.map(([nome, p]) => (
        <img key={nome} className={`camada camada-${nome}`} src={SRC[nome]} alt="" draggable="false"
          style={{ left: p.left + '%', top: p.top + '%', width: p.width + '%' }} />
      ))}
    </div>
  )
}
