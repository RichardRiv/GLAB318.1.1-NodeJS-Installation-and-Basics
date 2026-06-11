const http = require('http');
const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/html');

	switch (req.url) {
		case '/':
			res.write('Hello World!');
			break;
		case '/jeremy':
			res.write('<h1 style="color: blue">Hello Jeremy!</h1>');
			break;
		case '/brian':
			res.write('<h1 style="color: blue">Hello Brian!</h1>');
			break;
		default:
			res.statusCode = 404;
			res.write('<h1 style="color: red">Hello World!</h1>');
			res.write('<p>I wonder what else we can send...</p>');
			break;
	}
	res.end();
});

server.listen(port, hostname, () => {
	console.log(`Server running at http://${hostname}:${port}/`);
});
