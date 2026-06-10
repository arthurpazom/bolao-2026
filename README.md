# Bolao 2026 Online

Este projeto tem frontend, backend e banco persistente em JSON.

## Rodar localmente

```bash
npm start
```

Abra `http://localhost:3000`.

## Acessar de varios celulares

Todos precisam abrir o mesmo endereco publico do servidor. Para ficar 24h online, hospede em um servico que mantenha Node.js rodando, como Render, Railway, Fly.io ou uma VPS.

## Placares online

O backend consulta automaticamente:

`https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard`

Variaveis uteis:

- `PORT`: porta do servidor.
- `POLL_MS`: intervalo de consulta, padrao 5 minutos.
- `RESULTS_URL`: URL alternativa de resultados em JSON.

Se a fonte online falhar ou mudar formato, use o painel `Controle` para inserir placares manualmente.
