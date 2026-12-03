const mongoose = require("mongoose");

const connect = async () => {
	try {
		await mongoose.connect("mongodb://localhost:27017/videogamesDB");
		console.log("Conectado con MongoDB");
	} catch (error) {
		console.log("Error conectando la base de datos", error.message);
	}
};

module.exports = connect;
