# Testes automáticos

Servem para quem altera o código. Não são precisos para jogar.

1. `etapas.js` confirma o que acontece quando uma sala não abre.
2. `treino.js` percorre as 180 etapas e confirma as regras das rondas de treino.

É preciso ter Node.js e Playwright, uma ferramenta que comanda um navegador. Na pasta do projeto:

```bash
node testes/etapas.js
```

```bash
node testes/treino.js
```

Cada linha começa por `ok` ou `FALHA`. Os testes não dizem se as crianças gostam do jogo ou aprendem melhor.
