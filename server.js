const http = require('http');
const fs = require('fs');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    fs.readFile('index.html', (err, data) => {

        if (err) {
            res.writeHead(404);
            res.write("File Not Found");
            return res.end();
        }

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.write(data);

        res.end();

    });

});

server.listen(port, () => {
    console.log("Server Running");
});