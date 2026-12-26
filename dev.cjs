// Local preview only. Never serve the research archive or project root.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, 'detay');
const types = {html:'text/html; charset=utf-8', js:'text/javascript; charset=utf-8',
  css:'text/css; charset=utf-8', png:'image/png', svg:'image/svg+xml', ttf:'font/ttf'};
const clients = new Set();
const live = `<script>
const events = new EventSource('/events');
events.onmessage = ({data}) => {
  if (data.endsWith('.css')) {
    const sheet = document.querySelector('link[rel=stylesheet]');
    if (new URL(sheet.href).pathname === '/' + data) sheet.href = '/' + data + '?' + Date.now();
  }
  else location.reload();
};
</script>`;
let timer;
fs.watch(root, {recursive:true}, (_, file) => {
  const name = file?.split(path.sep).join('/');
  clearTimeout(timer);
  timer = setTimeout(() => {
    for (const client of clients) client.write('data: ' + (/^styles\/[\w-]+\.css$/.test(name) ? name : 'reload') + '\n\n');
  }, 120);
});
http.createServer((req,res) => {
  if (!['localhost:5180','127.0.0.1:5180'].includes(req.headers.host)) return res.writeHead(403).end();
  const url = req.url.split('?')[0];
  res.setHeader('Cache-Control','no-cache');
  if (url === '/events') {
    res.writeHead(200, {'Content-Type':'text/event-stream'});
    res.write(': connected\n\n');
    clients.add(res);
    res.on('close', () => clients.delete(res));
    return;
  }
  const match = /^\/((?:[\w-]+\/)*[\w-]+\.(html|js|css|png|svg|ttf))$/.exec(url === '/' ? '/index.html' : url);
  if (!match) return res.writeHead(404).end();
  fs.readFile(path.join(root,match[1]), (err,data) => {
    if (err) return res.writeHead(404).end();
    res.setHeader('Content-Type',types[match[2]]);
    res.end(match[2] === 'html' ? data.toString().replace('</body>',live+'</body>') : data);
  });
}).listen(5180,'127.0.0.1',()=>console.log('http://localhost:5180'));
