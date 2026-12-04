// Logo da Amanda (imagem original), separado em camadas para animar:
// o "D" aparece, as moedas caem e empilham, a estrelinha brilha.
// O texto do logo só aparece suavemente e depois fica parado.
// Camadas geradas por scripts/logo-camadas.py a partir de design/logo-original.png
const BASE = import.meta.env.BASE_URL + 'logo/'
const CAMADAS = [
  ['d', { left: 11.02, top: 1.93, width: 73.33 }],
  ['moedas', { left: 44.22, top: 25.1, width: 22.86 }],
  ['brilho', { left: 61.9, top: 16.55, width: 8.84 }],
  ['texto', { left: 1.63, top: 62.34, width: 96.73 }],
]

export default function Logo() {
  return (
    <div className="logo-img" role="img" aria-label="Dinheiro da Sandra">
      {CAMADAS.map(([nome, p]) => (
        <img key={nome} className={`camada camada-${nome}`} src={`${BASE}${nome}.webp`} alt="" draggable="false"
          style={{ left: p.left + '%', top: p.top + '%', width: p.width + '%' }} />
      ))}
    </div>
  )
}
