const express = require("express");
const connect = require("./src/config/connect");

const server = express();
const PORT = 8080;

server.use(express.json());
connect()

server.listen(PORT, () => {
	console.log(`Servidor levantado en http://localhost:${PORT}`);
});
