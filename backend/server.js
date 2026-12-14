const http = require('http');
const fs = require('fs');
const path = require('path');

const tasks = ['เรียน Git', 'ทำ branch frontend', 'ทำ branch backend'];

http.createServer((req, res) => {
  if (req.url === '/api/tasks') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify(tasks));
  }
  const file = req.url === '/' ? 'index.html' : req.url.slice(1);
  const full = path.join(__dirname, '..', 'frontend', file);
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    const type = file.endsWith('.css') ? 'text/css' : 'text/html';
    res.writeHead(200, { 'Content-Type': type + '; charset=utf-8' });
    res.end(data);
  });
}).listen(3000, () => console.log('Server: http://localhost:3000'));