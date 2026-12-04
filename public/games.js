// SAVEPOINT catalog. Prices in USD. `art` drives the generated cover tile.
window.GAMES = [
  {
    id: "gta6", title: "Grand Theft Auto VI", short: "GTA VI", studio: "Rockstar Games",
    genre: "Open World", platforms: ["PS5", "Xbox"], price: 69.99, sale: 59.49,
    rating: 4.9, released: "2026-11-19", badge: "New",
    art: { a: "#ff5a3c", b: "#ffb347", c: "#2b1a3a", motif: "sun" },
    blurb: "Lucia and Jason pull one job too many across the state of Leonida — from the neon strips of Vice City to the swamps beyond. The biggest open world Rockstar has built.",
    editions: [{ name: "Standard", add: 0 }, { name: "Deluxe", add: 20 }]
  },
  {
    id: "yotei", title: "Ghost of Yōtei", short: "YŌTEI", studio: "Sucker Punch",
    genre: "Action", platforms: ["PS5"], price: 69.99, rating: 4.7, released: "2025-10-02",
    art: { a: "#d8d2c4", b: "#b23a2e", c: "#1b1a1f", motif: "mountain" },
    blurb: "Hokkaido, 1603. Atsu hunts the six who took everything from her, across snowfields and wildflower plains beneath Mount Yōtei.",
    editions: [{ name: "Standard", add: 0 }, { name: "Digital Deluxe", add: 10 }]
  },
  {
    id: "re9", title: "Resident Evil Requiem", short: "REQUIEM", studio: "Capcom",
    genre: "Horror", platforms: ["PS5", "Xbox", "PC", "Switch 2"], price: 69.99, sale: 52.49,
    rating: 4.6, released: "2026-02-27",
    art: { a: "#7a0f17", b: "#2a0b0e", c: "#e8e1d6", motif: "drip" },
    blurb: "FBI analyst Grace Ashcroft returns to the ruins of Raccoon City. Survival horror the way it was meant to be — scarce ammo, long hallways, worse things behind doors.",
    editions: [{ name: "Standard", add: 0 }, { name: "Deluxe", add: 10 }]
  },
  {
    id: "silksong", title: "Hollow Knight: Silksong", short: "SILKSONG", studio: "Team Cherry",
    genre: "Platformer", platforms: ["PS5", "Xbox", "PC", "Switch 2"], price: 19.99,
    rating: 4.9, released: "2025-09-04", badge: "Indie pick",
    art: { a: "#f2ede3", b: "#c2343a", c: "#16151a", motif: "thread" },
    blurb: "Hornet is captured and hauled to Pharloom, a kingdom ruled by silk and song. Climb to the shining citadel — through hundreds of hand-drawn rooms and a lot of bosses.",
    editions: [{ name: "Standard", add: 0 }]
  },
  {
    id: "wolverine", title: "Marvel's Wolverine", short: "WOLVERINE", studio: "Insomniac Games",
    genre: "Action", platforms: ["PS5"], price: 69.99, rating: 4.5, released: "2026-09-15",
    art: { a: "#f5c400", b: "#1b3f8f", c: "#0f1220", motif: "claws" },
    blurb: "Logan at his most savage. A mature, standalone Marvel story from the studio behind Spider-Man — and it does not hold back.",
    editions: [{ name: "Standard", add: 0 }, { name: "Digital Deluxe", add: 10 }]
  },
  {
    id: "ds2", title: "Death Stranding 2: On the Beach", short: "DS2", studio: "Kojima Productions",
    genre: "Adventure", platforms: ["PS5"], price: 69.99, sale: 44.99, rating: 4.6, released: "2025-06-26",
    art: { a: "#a7c6c2", b: "#e0b85b", c: "#1d2a2c", motif: "tide" },
    blurb: "Sam crosses Mexico and Australia to connect a fractured world — one delivery, one footstep, one strange encounter at a time.",
    editions: [{ name: "Standard", add: 0 }, { name: "Digital Deluxe", add: 10 }]
  },
  {
    id: "e33", title: "Clair Obscur: Expedition 33", short: "E·33", studio: "Sandfall Interactive",
    genre: "RPG", platforms: ["PS5", "Xbox", "PC"], price: 49.99, sale: 39.99, rating: 4.9, released: "2025-04-24",
    badge: "GOTY",
    art: { a: "#e9dcc0", b: "#8a2b2b", c: "#191820", motif: "brush" },
    blurb: "Once a year the Paintress wakes and paints a number. Everyone of that age turns to smoke. Expedition 33 sets out to make sure she never paints again.",
    editions: [{ name: "Standard", add: 0 }, { name: "Deluxe", add: 10 }]
  },
  {
    id: "doom", title: "DOOM: The Dark Ages", short: "DOOM", studio: "id Software",
    genre: "Shooter", platforms: ["PS5", "Xbox", "PC"], price: 69.99, sale: 34.99, rating: 4.5, released: "2025-05-15",
    art: { a: "#ff6a00", b: "#4a0d06", c: "#140d0b", motif: "shield" },
    blurb: "A medieval prequel. Stand your ground with a shield saw, a flail and a shotgun that grinds skulls into gravel. Ride a dragon. Wreck an army.",
    editions: [{ name: "Standard", add: 0 }, { name: "Premium", add: 30 }]
  },
  {
    id: "bf6", title: "Battlefield 6", short: "BF6", studio: "Battlefield Studios",
    genre: "Shooter", platforms: ["PS5", "Xbox", "PC"], price: 69.99, rating: 4.3, released: "2025-10-10",
    art: { a: "#c9d1c8", b: "#3d4a3c", c: "#121512", motif: "grid" },
    blurb: "All-out war returns. 64-player maps, destruction that actually reshapes the fight, and a campaign that spans the globe.",
    editions: [{ name: "Standard", add: 0 }, { name: "Phantom Edition", add: 30 }]
  },
  {
    id: "mafia", title: "Mafia: The Old Country", short: "MAFIA", studio: "Hangar 13",
    genre: "Action", platforms: ["PS5", "Xbox", "PC"], price: 49.99, sale: 37.49, rating: 4.2, released: "2025-08-08",
    art: { a: "#d9c39a", b: "#6b2d1f", c: "#1a1411", motif: "sun" },
    blurb: "Sicily, 1900s. Enzo Favara climbs from the sulfur mines into the family business. Every favor has a price.",
    editions: [{ name: "Standard", add: 0 }, { name: "Deluxe", add: 10 }]
  },
  {
    id: "kcd2", title: "Kingdom Come: Deliverance II", short: "KCD II", studio: "Warhorse Studios",
    genre: "RPG", platforms: ["PS5", "Xbox", "PC"], price: 59.99, sale: 41.99, rating: 4.7, released: "2025-02-04",
    art: { a: "#c7a96b", b: "#3a2c1a", c: "#14110c", motif: "mountain" },
    blurb: "Bohemia, 1403. Henry of Skalitz in a sprawling, grounded medieval RPG — where your sword, your reputation and your hunger all matter.",
    editions: [{ name: "Standard", add: 0 }, { name: "Gold", add: 20 }]
  },
  {
    id: "mhw", title: "Monster Hunter Wilds", short: "WILDS", studio: "Capcom",
    genre: "RPG", platforms: ["PS5", "Xbox", "PC"], price: 69.99, sale: 41.99, rating: 4.4, released: "2025-02-28",
    art: { a: "#e8a24a", b: "#3b5d4a", c: "#151a14", motif: "tide" },
    blurb: "Track colossal beasts across a living, storm-wracked land. Hunt solo or bring three friends and a lot of traps.",
    editions: [{ name: "Standard", add: 0 }, { name: "Deluxe", add: 30 }]
  },
  {
    id: "007", title: "007 First Light", short: "007", studio: "IO Interactive",
    genre: "Action", platforms: ["PS5", "Xbox", "PC", "Switch 2"], price: 69.99, rating: 4.4, released: "2026-03-27",
    art: { a: "#f0ece4", b: "#1e1e24", c: "#b8953c", motif: "barrel" },
    blurb: "A young James Bond earns his double-O status. From the makers of HITMAN: infiltration, gadgets, and getting very creative with the room you're in.",
    editions: [{ name: "Standard", add: 0 }, { name: "Deluxe", add: 20 }]
  },
  {
    id: "nightreign", title: "Elden Ring Nightreign", short: "NIGHTREIGN", studio: "FromSoftware",
    genre: "RPG", platforms: ["PS5", "Xbox", "PC"], price: 39.99, sale: 29.99, rating: 4.3, released: "2025-05-30",
    art: { a: "#d6b65c", b: "#2c2240", c: "#0f0d14", motif: "ring" },
    blurb: "Three Nightfarers. One shrinking map. Three days to grow strong enough to face the Night Lord. A co-op roguelike built on Elden Ring's bones.",
    editions: [{ name: "Standard", add: 0 }, { name: "Deluxe", add: 15 }]
  },
  {
    id: "mkw", title: "Mario Kart World", short: "KART", studio: "Nintendo",
    genre: "Racing", platforms: ["Switch 2"], price: 79.99, rating: 4.6, released: "2025-06-05",
    art: { a: "#e63b2e", b: "#ffd23f", c: "#1a1a2e", motif: "grid" },
    blurb: "One connected world of tracks. 24-racer Grand Prix, open free roam and Knockout Tour — the Switch 2's flagship racer.",
    editions: [{ name: "Standard", add: 0 }]
  },
  {
    id: "forza", title: "Forza Horizon 6", short: "FH6", studio: "Playground Games",
    genre: "Racing", platforms: ["Xbox", "PC"], price: 69.99, rating: 4.5, released: "2026-10-20", badge: "New",
    art: { a: "#ff8fab", b: "#3d1f5c", c: "#110d1a", motif: "sun" },
    blurb: "The Horizon Festival lands in Japan — neon Tokyo nights, mountain passes and seasonal cherry blossoms, with hundreds of cars to collect.",
    editions: [{ name: "Standard", add: 0 }, { name: "Premium", add: 30 }]
  }
];
