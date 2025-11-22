import * as http from "node:http";

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {})

    if (req.url === '/' && req.method === 'GET') {
        res.end('Here the root page!')
        return;
    }

    if (req.url === '/sam' && req.method === 'GET') {
        res.end('Hello from Sam!')
        return;
    }

    res.statusCode = 404;
    res.end('Not Found!');
})

server.listen(PORT, () => {
    console.log(`Listening on ${PORT}`);
});
