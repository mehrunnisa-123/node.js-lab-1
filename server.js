const http = require('http');

const server = http.createServer(function(req, res) {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    const msg = 'Welcome to my server! Built by [Mehrunnisa]';
    
    res.end(msg); 
});

server.listen(3000, function() {
    console.log('Server is running at http://localhost:3000');
});