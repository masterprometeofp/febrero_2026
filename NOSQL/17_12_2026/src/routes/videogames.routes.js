const express = require("express");
const router = express.Router();

const {
	getAllVideogames,
	getVideogameByID,
	createVideogame,
	updateVideogame,
	deleteVideogame,
} = require("../controllers/videogames.controller");

router.get("/", getAllVideogames);
router.get("/:id", getVideogameByID);
router.post("/", createVideogame);
router.put("/:id", updateVideogame);
router.delete("/:id", deleteVideogame);

module.exports = router;