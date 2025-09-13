const http = require('http');
http.createServer((_req,res)=>{res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:true,ts:Date.now()}));}).listen(3000);
console.log('API up on :3000');
