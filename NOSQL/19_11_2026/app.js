const http = require("http");

const server = http.createServer((req, res) => {
	if (req.url === "/") {
		res.setHeader("Content-Type", "text/plain");
		res.statusCode = 200;
		res.end("Bienvenidos a mi servidor");
	} else if (req.url === "/about") {
		res.setHeader("Content-Type", "application/json");
		res.statusCode = 200;
		const usuario = {
			name: "Pepe",
			edad: 65,
			profesion: "Carpintero",
			anterioresTrabajos: ["Chatarrero", "Camarero", "Pintor", "Albañil"],
		};
		res.end(JSON.stringify(usuario));

	} else if(req.url === "/movies"){
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify([
  {
    "id": 1,
    "title": "Wuthering Heights",
    "year": 2026,
    "releaseDate": "2026-02-13",
    "poster": "https://placehold.co/500x750?text=Wuthering+Heights",
    "director": "Emerald Fennell",
    "distributor": "Warner Bros. Pictures",
    "synopsis": "An orphan taken in at Wuthering Heights falls in love with the daughter of the house, but class barriers and a misunderstood confession tear them apart. Years later he returns, and their bond keeps shaping both of their lives.",
    "cast": ["Margot Robbie", "Jacob Elordi", "Hong Chau", "Shazad Latif", "Alison Oliver", "Martin Clunes", "Ewan Mitchell"]
  },
  {
    "id": 2,
    "title": "Project Hail Mary",
    "year": 2026,
    "releaseDate": "2026-03-20",
    "poster": "https://placehold.co/500x750?text=Project+Hail+Mary",
    "director": "Phil Lord, Christopher Miller",
    "distributor": "Amazon MGM Studios",
    "synopsis": "A former molecular biologist wakes up with no memory aboard an interstellar spacecraft and has to piece together his mission: saving Earth from a microorganism that is slowly dimming the Sun.",
    "cast": ["Ryan Gosling", "Sandra Hüller", "James Ortiz", "Lionel Boyce", "Ken Leung", "Milana Vayntrub", "Priya Kansara"]
  },
  {
    "id": 3,
    "title": "The Super Mario Galaxy Movie",
    "year": 2026,
    "releaseDate": "2026-04-01",
    "poster": "https://placehold.co/500x750?text=Super+Mario+Galaxy",
    "director": "Aaron Horvath, Michael Jelenic",
    "distributor": "Universal Pictures",
    "synopsis": "Bowser Jr. kidnaps Rosalina to drain her cosmic powers and fuel a cannon capable of destroying the universe, so Mario and Luigi head into outer space to stop him.",
    "cast": ["Chris Pratt", "Anya Taylor-Joy", "Charlie Day", "Jack Black", "Keegan-Michael Key", "Benny Safdie", "Donald Glover"]
  },
  {
    "id": 4,
    "title": "Michael",
    "year": 2026,
    "releaseDate": "2026-04-24",
    "poster": "https://placehold.co/500x750?text=Michael",
    "director": "Antoine Fuqua",
    "distributor": "Lionsgate Films",
    "synopsis": "A biopic following Michael Jackson from his early years with the Jackson 5 in the 1960s through his rise as a solo superstar, up to the Bad World Tour at the end of the 1980s.",
    "cast": ["Jaafar Jackson", "Nia Long", "Juliano Valdi", "KeiLyn Durrel Jones", "Laura Harrier", "Jessica Sula", "Mike Myers"]
  },
  {
    "id": 5,
    "title": "The Devil Wears Prada 2",
    "year": 2026,
    "releaseDate": "2026-05-01",
    "poster": "https://placehold.co/500x750?text=The+Devil+Wears+Prada+2",
    "director": "David Frankel",
    "distributor": "20th Century Studios",
    "synopsis": "Twenty years after leaving her job as Miranda Priestly's assistant, Andy Sachs returns to Runway as features editor and ends up helping Miranda defend the magazine against a changing media industry and corporate threats.",
    "cast": ["Meryl Streep", "Anne Hathaway", "Emily Blunt", "Stanley Tucci", "Justin Theroux", "Kenneth Branagh", "Lucy Liu"]
  },
  {
    "id": 6,
    "title": "The Mandalorian and Grogu",
    "year": 2026,
    "releaseDate": "2026-05-22",
    "poster": "https://placehold.co/500x750?text=The+Mandalorian+and+Grogu",
    "director": "Jon Favreau",
    "distributor": "Walt Disney Studios Motion Pictures",
    "synopsis": "The New Republic recruits bounty hunter Din Djarin and his apprentice Grogu to rescue Rotta the Hutt, a mission that pulls them into a conflict with the dangerous Hutt Twins.",
    "cast": ["Pedro Pascal", "Sigourney Weaver", "Jeremy Allen White", "Brendan Wayne", "Lateef Crowder", "Jonny Coyne", "Martin Scorsese"]
  },
  {
    "id": 7,
    "title": "Toy Story 5",
    "year": 2026,
    "releaseDate": "2026-06-19",
    "poster": "https://placehold.co/500x750?text=Toy+Story+5",
    "director": "Andrew Stanton",
    "distributor": "Walt Disney Studios Motion Pictures",
    "synopsis": "Woody, Buzz, Jessie and the rest of the toys face a brand-new kind of rival for Bonnie's attention: Lily, a frog-themed tablet.",
    "cast": ["Tom Hanks", "Tim Allen", "Joan Cusack", "Conan O'Brien", "Greta Lee", "Scarlett Spears", "Shelby Rabara"]
  },
  {
    "id": 8,
    "title": "Supergirl",
    "year": 2026,
    "releaseDate": "2026-06-26",
    "poster": "https://placehold.co/500x750?text=Supergirl",
    "director": "Craig Gillespie",
    "distributor": "Warner Bros. Pictures",
    "synopsis": "Kara Zor-El crosses the galaxy with her dog Krypto to track down Krem, the outlaw who poisoned him, and recover the antidote before it is too late.",
    "cast": ["Milly Alcock", "Matthias Schoenaerts", "Eve Ridley", "David Krumholtz", "Emily Beecham", "David Corenswet", "Jason Momoa"]
  },
  {
    "id": 9,
    "title": "The Odyssey",
    "year": 2026,
    "releaseDate": "2026-07-17",
    "poster": "https://placehold.co/500x750?text=The+Odyssey",
    "director": "Christopher Nolan",
    "distributor": "Universal Pictures",
    "synopsis": "After the Trojan War, the Greek king Odysseus embarks on a long and perilous journey home, facing mythical creatures along the way as he fights to return to his wife, Penelope.",
    "cast": ["Matt Damon", "Tom Holland", "Anne Hathaway", "Robert Pattinson", "Lupita Nyong'o", "Samantha Morton", "Zendaya"]
  },
  {
    "id": 10,
    "title": "Spider-Man: Brand New Day",
    "year": 2026,
    "releaseDate": "2026-07-31",
    "poster": "https://placehold.co/500x750?text=Spider-Man+Brand+New+Day",
    "director": "Destin Daniel Cretton",
    "distributor": "Sony Pictures Releasing",
    "synopsis": "With the whole world having forgotten who he is, Peter Parker protects New York on his own as Spider-Man while confronting a new telepathic threat.",
    "cast": ["Tom Holland", "Zendaya", "Sadie Sink", "Jacob Batalon", "Jon Bernthal", "Florence Pugh", "Tramell Tillman"]
  },
  {
    "id": 11,
    "title": "The Hunger Games: Sunrise on the Reaping",
    "year": 2026,
    "releaseDate": "2026-11-20",
    "poster": "https://placehold.co/500x750?text=Sunrise+on+the+Reaping",
    "director": "Francis Lawrence",
    "distributor": "Lionsgate",
    "synopsis": "Twenty-four years before the original saga, 16-year-old Haymitch Abernathy is selected for the 50th Hunger Games, a special edition in which every district must send twice as many tributes.",
    "cast": ["Joseph Zada", "Jesse Plemons", "Ralph Fiennes", "Glenn Close", "Kieran Culkin", "Elle Fanning", "Mckenna Grace"]
  },
  {
    "id": 12,
    "title": "Avengers: Doomsday",
    "year": 2026,
    "releaseDate": "2026-12-18",
    "poster": "https://placehold.co/500x750?text=Avengers+Doomsday",
    "director": "Anthony Russo, Joe Russo",
    "distributor": "Walt Disney Studios Motion Pictures",
    "synopsis": "As the multiverse begins to collapse, heroes from three different universes join forces to face Doctor Doom.",
    "cast": ["Robert Downey Jr.", "Chris Evans", "Chris Hemsworth", "Pedro Pascal", "Paul Rudd", "Anthony Mackie", "Florence Pugh"]
  },
  {
    "id": 13,
    "title": "Dune: Part Three",
    "year": 2026,
    "releaseDate": "2026-12-18",
    "poster": "https://placehold.co/500x750?text=Dune+Part+Three",
    "director": "Denis Villeneuve",
    "distributor": "Warner Bros. Pictures",
    "synopsis": "Nearly two decades after seizing control of the Imperium, a ruthless Emperor Paul Atreides deals with the consequences of his rule as old allies resurface, new enemies rise and a conspiracy forms around Chani.",
    "cast": ["Timothée Chalamet", "Zendaya", "Jason Momoa", "Florence Pugh", "Rebecca Ferguson", "Isaach de Bankolé", "Charlotte Rampling"]
  }
]))
    }else {
		res.statusCode = 404;
		res.end("Ruta no encontrada");
	}
});

server.listen(8080, () => {
	console.log("Servidor levantado en http://localhost:8080");
});
