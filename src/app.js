import { createServer } from 'node:http';

export function greet(name = 'world') {
  return `Hello, ${name}!`;
}

export function createApp() {
  return createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const send = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(body));
    };
    if (url.pathname === '/health') {
      return send(200, { status: 'ok', commit: process.env.COMMIT_SHA ?? 'unknown' });
    }
    if (url.pathname === '/') {
      return send(200, { message: greet(url.searchParams.get('name') ?? undefined) });
    }
    return send(404, { error: 'not found' });
  });
}
