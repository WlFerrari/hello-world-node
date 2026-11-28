const http = require('node:http');

const server = http.createServer((request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Hello World</title><body><h1>Hello World!</h1></body></html>');
});

const port = process.env.PORT || 3000;
server.listen(port, '0.0.0.0', () => {
  process.stdout.write(`Aplicação disponível na porta ${port}\n`);
});
