import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = '/Users/dipadevice/Documents/Claude_Code/new-resources-component';

// Import Next.js request handler
process.chdir(ROOT);

const handler = (await import(path.join(ROOT, 'node_modules/next/dist/server/next-server.js'))).default;

const app = handler({
  dev: false,
  dir: ROOT,
  quiet: true,
});

const server = http.createServer((req, res) => {
  app.getRequestHandler()(req, res).catch(err => {
    console.error(err);
    res.statusCode = 500;
    res.end('Internal Server Error');
  });
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Server running at http://localhost:3000');
});
