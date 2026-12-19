// Local test server that behaves like Vercel (static files from /public, /api/* functions, /admin page).
// Run:  DATABASE_URL="postgres://user:pass@host/db" node dev.js
const http = require('http'), fs = require('fs'), path = require('path');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  let name = null;
  if (u === '/admin') name = 'admin-page';
  else if (/^\/api\/[a-z-]+$/.test(u)) name = u.slice(5);
  if (name) {
    const f = path.join(__dirname, 'api', name + '.js');
    if (!fs.existsSync(f)) { res.statusCode = 404; return res.end('{}'); }
    return require(f)(req, res);
  }
  const file = path.join(__dirname, 'public', u === '/' ? 'index.html' : u);
  if (!file.startsWith(path.join(__dirname, 'public')) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end('Not found'); }
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  res.end(fs.readFileSync(file));
}).listen(3000, () => console.log('http://localhost:3000   admin: http://localhost:3000/admin'));
