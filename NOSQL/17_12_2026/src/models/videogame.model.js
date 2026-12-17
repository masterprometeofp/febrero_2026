const mongoose = require("mongoose");

const PEGI = [3, 7, 12, 16, 18];

const videogameSchema = new mongoose.Schema(
	{
		title: { type: String, required: true, trim: true },
		cover: { type: String, required: true, trim: true },
		pegi: { type: Number, enum: PEGI, default: 3 },
		developer: { type: String, required: false, trim: true },
		multiplayer: { type: Boolean, required: false, default: false },
		year: { type: Number, required: false, min: 1980, max: 2035 },
	},
	{
		timestamps: true,
		versionKey: false
	},
);

const Videogame = mongoose.model("Videogame", videogameSchema);
module.exports = Videogame
