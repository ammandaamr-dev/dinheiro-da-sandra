# Separa o logo da Amanda (imagem original) em camadas transparentes para animar:
# d (letra D), moedas, brilho (estrelinha) e texto. A faixa dourada de baixo é removida.
# Uso: python3 scripts/logo-camadas.py caminho/da/imagem.png
import sys, json
import numpy as np
from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert('RGB')
a = np.asarray(im).astype(float)
bg = np.array([252, 246, 241.])
dist = np.abs(a - bg).max(axis=2)
alpha = np.clip((dist - 6) / 70, 0, 1)
col = np.clip(np.where(alpha[..., None] > 0, (a - bg * (1 - alpha[..., None])) / np.maximum(alpha[..., None], 1e-3), 0), 0, 255)
H, W = alpha.shape
yy, xx = np.mgrid[0:H, 0:W]
gold = (a[..., 1] - a[..., 2] > 35) & (a[..., 0] > 150)
pink = (a[..., 0] - a[..., 1] > 60) & (a[..., 2] > a[..., 1])
grow = lambda m: np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))) > 0
# Moedas e estrelinha: partes douradas soltas, achadas a partir de uma "semente"
# e crescendo só por pixels ligados. Todo o resto (inclusive a ponta do laço
# que chega perto das moedas) continua na letra D.
solido = alpha > 0.25
def crescer(sementes, dentro):
    m = np.zeros_like(dentro)
    for (x, y) in sementes: m[y, x] = True
    m &= dentro
    while True:
        novo = grow(m) & dentro
        if (novo == m).all(): return m
        m = novo
douradinho = solido & (a[..., 1] - a[..., 2] > 45)
coins_core = crescer([(680, 470), (690, 520), (700, 560)], douradinho & (yy > 400) & (yy < 620) & (xx > 595))
star_core = crescer([(755, 410)], douradinho & (yy < 450) & (xx > 700))
outros = grow(solido & ~coins_core & ~star_core)
borda = lambda m: grow(grow(m)) & (alpha > 0) & ~pink & ~(outros & ~m)
coins = borda(coins_core) & (xx > 595)
star = borda(star_core) & ~coins
# sem a faixa dourada: some só o que é dourado embaixo do nome (o "S" rosa desce até ali e fica inteiro)
faixa = grow(grow((a[..., 1] - a[..., 2] > 25) & (yy > 940))) & (yy > 930) & ~pink
alpha[faixa] = 0
X0, Y0, X1, Y1 = 265, 250, 1000, 1000
camadas = {
    'd': np.where(coins | star | (yy >= 700), 0, alpha),
    'moedas': alpha * coins,
    'brilho': alpha * star,
    'texto': np.where(yy < 700, 0, alpha),
}
pos = {}
for nome, m in camadas.items():
    rgba = np.dstack([col, m * 255]).astype(np.uint8)[Y0:Y1, X0:X1].copy()
    rgba[rgba[..., 3] < 4] = 0
    ys, xs = np.where(rgba[..., 3] > 0)
    x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    Image.fromarray(rgba[y0:y1, x0:x1], 'RGBA').save(f'src/assets/logo/{nome}.webp', 'WEBP', quality=88, method=6)
    w, h = X1 - X0, Y1 - Y0
    pos[nome] = dict(left=round(x0 / w * 100, 2), top=round(y0 / h * 100, 2), width=round((x1 - x0) / w * 100, 2))
print(json.dumps(pos))
