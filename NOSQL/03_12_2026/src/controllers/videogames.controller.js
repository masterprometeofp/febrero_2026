const Videogame = require("../models/videogame.model");

// CRUD -> CREATE READ UPDATE DELETE
// Obtener todos los videojuegos
const getAllVideogames = async (req, res) => {
	try {
		const videogames = await Videogame.find();
		return res.status(200).json(videogames);
	} catch (error) {
		return res
			.status(500)
			.json({ message: "No se han podido encontrar los videojuegos" });
	}
};

// Crear un videojuego en la DB
const createVideogame = async (req, res) => {
	try {
		const newVideogame = new Videogame(req.body);
		await newVideogame.save();
		return res.status(201).json(newVideogame);
	} catch (error) {
		return res
			.status(500)
			.json({ message: "No se ha podido crear el videojuego" });
	}
};

module.exports = { getAllVideogames, createVideogame };
