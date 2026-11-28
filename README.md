# Hello World em Node.js

Aplicação web simples que responde `Hello World!` na porta 3000.

## Executar localmente

Requer Node.js 22 ou superior.

```bash
npm start
```

Acesse http://localhost:3000.

## Executar com Docker

```bash
docker build -t hello-world-node .
docker run --rm -p 3000:3000 hello-world-node
```

Acesse http://localhost:3000.

## Publicação automática

O workflow do GitHub Actions publica uma imagem no GitHub Container Registry quando há um push na branch `main`. Ele também pode ser iniciado manualmente pela aba Actions.
