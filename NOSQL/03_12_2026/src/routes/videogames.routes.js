const express = require("express");
const router = express.Router();

const {
	getAllVideogames,
	createVideogame,
} = require("../controllers/videogames.controller");

router.get("/", getAllVideogames)
router.post("/", createVideogame);

module.exports = router;
