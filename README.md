# Dinheiro da Sandra

Aplicativo simples (PWA) para a Sandra anotar quanto **entrou**, quanto **saiu** e ver **quanto sobrou**.

- Os dados ficam só no aparelho (IndexedDB). Sem cadastro, sem envio para terceiros.
- Funciona sem internet depois do primeiro acesso.
- Cópia de segurança: botão discreto “Cópia de segurança” no fim da tela inicial.

## Desenvolvimento

```bash
npm install
npm run dev              # abre em http://localhost:5173
npm run test:unit        # contas em centavos
npm run build && npx vite preview --port 4173 &
node tests/e2e.mjs       # testes de aceite com Playwright
```

Publicação (GitHub Pages, branch `gh-pages`):

```bash
BASE_PATH=/dinheiro-da-sandra/ npm run build
# conteúdo de dist/ vai para o branch gh-pages
```
