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
star = grow(gold & (xx > 722) & (xx < 800) & (yy > 360) & (yy < 440)) & ~pink & (xx > 718)
coins = grow(gold & (xx > 590) & (xx < 770) & (yy > 425) & (yy < 590)) & ~pink & ~star
alpha[yy >= 973] = 0  # sem a faixa dourada
X0, Y0, X1, Y1 = 265, 250, 1000, 975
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
    Image.fromarray(rgba[y0:y1, x0:x1], 'RGBA').save(f'public/logo/{nome}.webp', 'WEBP', quality=88, method=6)
    w, h = X1 - X0, Y1 - Y0
    pos[nome] = dict(left=round(x0 / w * 100, 2), top=round(y0 / h * 100, 2), width=round((x1 - x0) / w * 100, 2))
print(json.dumps(pos))
