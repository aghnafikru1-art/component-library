import { execSync } from 'child_process';
process.chdir('/Users/dipadevice/Documents/Claude_Code/new-resources-component');
const { createServer } = await import('next');
const nextApp = createServer({ dev: false, dir: '/Users/dipadevice/Documents/Claude_Code/new-resources-component' });
const handle = nextApp.getRequestHandler();
const http = (await import('http')).default;
const server = http.createServer((req, res) => handle(req, res));
server.listen(3000, () => console.log('Server running on port 3000'));
