const http = require('http');
const fs = require('fs');
const path = require('path');

// works whether index.html sits next to this file or inside "public"
const file = ['index.html', 'public/index.html']
  .map(f => path.join(__dirname, f))
  .find(f => fs.existsSync(f));
if (!file) throw new Error('index.html is missing. Upload it next to server.js.');
const page = fs.readFileSync(file);
const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/' || url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(page);
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Page not found');
}).listen(port, '0.0.0.0', () => console.log('Stumble Pules running on port ' + port));
