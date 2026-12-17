const mongoose = require("mongoose");
const Videogame = require("../models/videogame.model");

const steamCover = (appId) =>
	`https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/library_600x900.jpg`;

const videogames = [
	{
		title: "Elden Ring",
		cover: steamCover(1245620),
		pegi: 16,
		developer: "FromSoftware",
		multiplayer: true,
		year: 2022,
	},
	{
		title: "Elden Ring Nightreign",
		cover: steamCover(2622380),
		pegi: 16,
		developer: "FromSoftware",
		multiplayer: true,
		year: 2025,
	},
	{
		title: "Baldur's Gate 3",
		cover: steamCover(1086940),
		pegi: 18,
		developer: "Larian Studios",
		multiplayer: true,
		year: 2023,
	},
	{
		title: "Cyberpunk 2077",
		cover: steamCover(1091500),
		pegi: 18,
		developer: "CD Projekt Red",
		multiplayer: false,
		year: 2020,
	},
	{
		title: "Hades II",
		cover: steamCover(1145350),
		pegi: 12,
		developer: "Supergiant Games",
		multiplayer: false,
		year: 2025,
	},
	{
		title: "Helldivers 2",
		cover: steamCover(553850),
		pegi: 18,
		developer: "Arrowhead Game Studios",
		multiplayer: true,
		year: 2024,
	},
	{
		title: "Black Myth: Wukong",
		cover: steamCover(2358720),
		pegi: 16,
		developer: "Game Science",
		multiplayer: false,
		year: 2024,
	},
	{
		title: "Hollow Knight: Silksong",
		cover: steamCover(1030300),
		pegi: 7,
		developer: "Team Cherry",
		multiplayer: false,
		year: 2025,
	},
	{
		title: "Clair Obscur: Expedition 33",
		cover: steamCover(1903340),
		pegi: 16,
		developer: "Sandfall Interactive",
		multiplayer: false,
		year: 2025,
	},
	{
		title: "Monster Hunter Wilds",
		cover: steamCover(2246340),
		pegi: 16,
		developer: "Capcom",
		multiplayer: true,
		year: 2025,
	},
	{
		title: "Split Fiction",
		cover: steamCover(2001120),
		pegi: 16,
		developer: "Hazelight Studios",
		multiplayer: true,
		year: 2025,
	},
	{
		title: "It Takes Two",
		cover: steamCover(1426210),
		pegi: 12,
		developer: "Hazelight Studios",
		multiplayer: true,
		year: 2021,
	},
	{
		title: "Kingdom Come: Deliverance II",
		cover: steamCover(1771300),
		pegi: 18,
		developer: "Warhorse Studios",
		multiplayer: false,
		year: 2025,
	},
	{
		title: "Street Fighter 6",
		cover: steamCover(1364780),
		pegi: 12,
		developer: "Capcom",
		multiplayer: true,
		year: 2023,
	},
	{
		title: "Lies of P",
		cover: steamCover(1627720),
		pegi: 16,
		developer: "Round8 Studio",
		multiplayer: false,
		year: 2023,
	},
	{
		title: "Doom: The Dark Ages",
		cover: steamCover(3017860),
		pegi: 18,
		developer: "id Software",
		multiplayer: false,
		year: 2025,
	},
	{
		title: "Marvel Rivals",
		cover: steamCover(2767030),
		pegi: 12,
		developer: "NetEase Games",
		multiplayer: true,
		year: 2024,
	},
	{
		title: "Resident Evil 4",
		cover: steamCover(2050650),
		pegi: 18,
		developer: "Capcom",
		multiplayer: false,
		year: 2023,
	},
	{
		title: "Hogwarts Legacy",
		cover: steamCover(990080),
		pegi: 16,
		developer: "Avalanche Software",
		multiplayer: false,
		year: 2023,
	},
	{
		title: "Indiana Jones and the Great Circle",
		cover: steamCover(2677660),
		pegi: 16,
		developer: "MachineGames",
		multiplayer: false,
		year: 2024,
	},
	{
		title: "Silent Hill 2",
		cover: steamCover(2124490),
		pegi: 18,
		developer: "Bloober Team",
		multiplayer: false,
		year: 2024,
	},
	{
		title: "Path of Exile 2",
		cover: steamCover(2694490),
		pegi: 18,
		developer: "Grinding Gear Games",
		multiplayer: true,
		year: 2024,
	},
];

const videogamesDocuments = videogames.map(
	(videogame) => new Videogame(videogame),
);

mongoose
	.connect("mongodb://localhost:27017/videogamesDB")
	.then(async () => {
		const allVideogames = await Videogame.find();
		if (allVideogames.length) {
			await Videogame.collection.drop();
		}
	})
	.catch((error) => console.log(error))
	.then(async () => {
		await Videogame.insertMany(videogamesDocuments);
	})
	.catch((error) => console.log(error))
	.finally(() => mongoose.disconnect());
