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

// Obtener un videojuego en base a su id
const getVideogameByID = async (req, res) => {
	try {
		const { id } = req.params;
		const videogame = await Videogame.findById(id);
		if (!videogame) {
			return res.status(404).json({ message: "No se encuentra el videojuego" });
		}
		return res.status(200).json(videogame);
	} catch (error) {
		return res
			.status(500)
			.json({ message: "No se ha podido encontrar el videojuego" });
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

// Actualizar videojuego
const updateVideogame = async (req, res) => {
	try {
		const { id } = req.params;
		const updatedVideogame = await Videogame.findByIdAndUpdate(id, req.body, {
			returnDocument: "after",
			runValidators: true,
		});
		if (!updatedVideogame) {
			return res.status(404).json({ message: "No se encuentra el videojuego" });
		}
		return res.status(200).json(updatedVideogame);
	} catch (error) {}
};

// Obtener un videojuego en base a su id
const deleteVideogame = async (req, res) => {
	try {
		const { id } = req.params;
		const deletedVideogame = await Videogame.findByIdAndDelete(id);
		if (!deletedVideogame) {
			return res.status(404).json({ message: "No se encuentra el videojuego" });
		}
		return res.status(200).json(deletedVideogame);
	} catch (error) {
		return res
			.status(500)
			.json({ message: "No se ha podido borrar el videojuego" });
	}
};

module.exports = {
	getAllVideogames,
	getVideogameByID,
	createVideogame,
	updateVideogame,
	deleteVideogame,
};
