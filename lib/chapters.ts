import type { Block } from "./voxel.ts";
import type { SceneId } from "./scenes.ts";

export type Chapter = {
  id: string;
  world: "Richville" | "Jungle" | "Forest";
  season: number;
  title: string;
  story: string;
  places: string[];
  scene: SceneId;
  /** Block shown in the hotbar slot. */
  icon: Block;
  /** Plain-language description of the diorama for screen readers. */
  alt: string;
  theme: {
    sky: [top: string, bottom: string];
    ink: string;
    /** Light falling on the blocks. */
    tint: string;
    weather?: "sun" | "moon" | "snow" | "rain" | "embers";
  };
};

export const chapters: Chapter[] = [
  {
    id: "golden-crown", world: "Richville", season: 1, title: "The Legend of the Golden Crown",
    story: "Bangkok, 2019. The air turns grey, school moves home, and Alex gets an old computer for homework. After football he goes to Flint’s house to play. What do we do? Whatever we want. No nations yet, only two boys and two screens.",
    places: ["Bangkok"], scene: "bangkok", icon: "screen",
    alt: "A small room built from blocks, with two computers side by side and a football on the floor.",
    theme: { sky: ["#d9b98a", "#efdcb4"], ink: "#33210f", tint: "#fff0d8" },
  },
  {
    id: "more-than-a-game", world: "Richville", season: 2, title: "More than Just a Game",
    story: "Alex introduces Flint to Tuey in a Fortnite squad. A golden rifle drops between them and nearly ends it. They stay, and Boss and Adam make five.",
    places: ["Creative mode"], scene: "storm", icon: "gold",
    alt: "A grassy island with a house and trees, closed in by a wall of purple storm. A gold block sits in the open.",
    theme: { sky: ["#2a1650", "#51308f"], ink: "#f3eaff", tint: "#e3d2ff" },
  },
  {
    id: "birds-clan", world: "Richville", season: 3, title: "The Rise of the Birds Clan",
    story: "Five friends become a clan with tryouts, elections and more Discord roles than anyone can explain. Tuey builds a hall with a seat for everybody. Flint ends up doing all the work, and when Adam leaves, the clan ends.",
    places: ["Tilted Towers hall"], scene: "hall", icon: "yellow",
    alt: "A stone hall hung with yellow and blue banners, with a podium facing rows of seats.",
    theme: { sky: ["#f2c02e", "#f8dc7a"], ink: "#2b2005", tint: "#fffaf0", weather: "sun" },
  },
  {
    id: "cubical-universe", world: "Richville", season: 4, title: "The Cubical Universe",
    story: "Mid-2021, classes are online again and Alex opens a survival server. Three friends walk thousands of blocks, leave a trail of torches, and find a village beyond the wooded hills. Tuey opens a chicken farm. Alex builds a very long wall.",
    places: ["The village"], scene: "village", icon: "grass",
    alt: "A village of timber houses and wheat among spruce trees, with a long cobblestone wall along one side.",
    theme: { sky: ["#8cc7ee", "#cfe9f7"], ink: "#10293a", tint: "#ffffff", weather: "sun" },
  },
  {
    id: "oasis-mirage", world: "Richville", season: 5, title: "The Oasis Mirage",
    story: "The village grows into Clintopia, a country on the beach. It is raided, voted back up and rebuilt. Then Hyper, who helped design its defences, walks in with a sword named HyperSlayer and burns it down a second time.",
    places: ["Clintopia"], scene: "clintopia", icon: "fire",
    alt: "A ruined beach town with broken cobblestone walls and several fires still burning.",
    theme: { sky: ["#5a1a16", "#8d3217"], ink: "#ffeeda", tint: "#ffcfa8", weather: "embers" },
  },
  {
    id: "long-road", world: "Richville", season: 6, title: "A Long Road Ahead",
    story: "The survivors look for good soil and call the new country Shresthia. The army drills in the morning and stops for lunch. Pao and Nut build a home in a double-stemmed tree. Mind the third rung.",
    places: ["Shresthia"], scene: "treehouse", icon: "leaves",
    alt: "A lantern-lit tree house slung between two trunks, above a wheat field.",
    theme: { sky: ["#0f3b3c", "#1f6157"], ink: "#e9fbe9", tint: "#d3ebd2", weather: "moon" },
  },
  {
    id: "hyperblade", world: "Richville", season: 7, title: "Hyperblade",
    story: "Alex and Tuey retreat to the ice and raise a quartz fortress across from Hyper’s obsidian one. Before dawn they go to meet him. Three rockets and one friend in the wrong armour later, the chat reads: Pronubby has left the server.",
    places: ["The glacier fortress", "Hyper’s stronghold"], scene: "glacier", icon: "obsidian",
    alt: "A white quartz fortress on a glacier facing a black obsidian stronghold across the ice at night.",
    theme: { sky: ["#0b1430", "#1d3160"], ink: "#eaf2ff", tint: "#b9cdf5", weather: "moon" },
  },
  {
    id: "new-horizon", world: "Richville", season: 8, title: "A New Horizon Once More",
    story: "Tuey starts over with one oak house by the sea, and this time there are rules. Mainland fills up: a courthouse, a podium, a house under the jetty. Then Tuey does what nobody expects. He holds an election, and hands it all to Flint.",
    places: ["Mainland"], scene: "mainland", icon: "oak",
    alt: "An oak house and a long dock on a green coast, with torches on a small hill behind.",
    theme: { sky: ["#f0a68f", "#fbdcb9"], ink: "#3a1620", tint: "#fff0e2", weather: "sun" },
  },
  {
    id: "birth-of-richville", world: "Richville", season: 9, title: "The Birth of Richville",
    story: "Flint spells the new name on the hill in bright concrete and governs from a palace offshore. Not everyone wants in. Petcheese founds Lmaoburg next door, with good windows and pride flags, and people start to choose between two countries.",
    places: ["Richville", "Lmaoburg"], scene: "richville", icon: "red",
    alt: "Brightly coloured concrete letters on a hill above a town, with a palace standing in the water.",
    theme: { sky: ["#2fb5d6", "#a2e3ea"], ink: "#04252f", tint: "#ffffff", weather: "sun" },
  },
  {
    id: "legendary-server", world: "Jungle", season: 1, title: "The Beginning of a Legendary Server",
    story: "On Flint’s birthday, Flint and Tuey land under trees so thick they can’t see out, and stay. The address is Goodbuildsonly. FlappZy builds Utopia across the lake, Arm walks off to found Elandia, and the neutral ground between them is the first thing to explode.",
    places: ["The cape", "Utopia", "Elandia", "The mainland"], scene: "utopia", icon: "jungleLeaves",
    alt: "A walled spruce city and a small red-roofed outpost on opposite shores, with a burning shop on the strip of sand between them.",
    theme: { sky: ["#0c3318", "#1e5a2a"], ink: "#effbe2", tint: "#f0ffdc" },
  },
  {
    id: "new-order", world: "Jungle", season: 2, title: "The Birth of a New Order",
    story: "The fields are empty when Liam arrives with a notebook and starts replanting. Cafar falls, Cafaria rises from its ruins, and for a while there is bread and music. Pao leaves to found Stormslanding. Liam wins a second term, and Flint takes the microphone.",
    places: ["Cafar", "Cafaria", "Stormdaria", "Stormslanding"], scene: "cafaria", icon: "wheat",
    alt: "A columned marble hall and a speech stage above rows of wheat and an irrigation channel.",
    theme: { sky: ["#f4d35e", "#fbeeb0"], ink: "#2c2403", tint: "#fffbea", weather: "sun" },
  },
  {
    id: "dystopian-society", world: "Jungle", season: 3, title: "Dawn of a Dystopian Society",
    story: "Refugees from Cafaria fill Stormslanding’s streets. Then Liam’s army comes up from the harbour, the skyscrapers come down, and the town is gone from the map. Afterwards, somehow, there is a Halloween fair, and a blue axolotl in the desert.",
    places: ["Stormslanding", "Sandaria", "Clintopia"], scene: "stormslanding", icon: "brick",
    alt: "A skyscraper shearing sideways beside another in the rain, with lava splitting the street.",
    theme: { sky: ["#23282f", "#434c57"], ink: "#eef2f5", tint: "#b8c3d0", weather: "rain" },
  },
  {
    id: "prosperous-cafaria", world: "Jungle", season: 4, title: "Liam’s Vision for a Prosperous Cafaria",
    story: "Farms, airports, a newspaper, a ribbon to cut every morning. Then 1.18 regrows the mountains through people’s houses, the capital becomes a crater, and everyone is told to leave. They scatter and found nations wherever they stop.",
    places: ["Cafaria", "The Multiverse", "Ura"], scene: "capital", icon: "marble",
    alt: "A white capitol with a gold dome standing at the edge of a deep crater with lava at the bottom.",
    theme: { sky: ["#a9d6c9", "#eef5df"], ink: "#12302a", tint: "#ffffff", weather: "sun" },
  },
  {
    id: "revival", world: "Jungle", season: 5, title: "The Revival of the Jungle SMP",
    story: "Gorn sends a Discord invite on a Sunday and the old world wakes up in the snow. SnowSkull elects Kiri, who mostly wants to fix the farm. Liam comes back with a box of gifts and an army of new friends, and Kiri’s iceberg house burns.",
    places: ["SnowSkull", "Multiversia", "Lightbringers"], scene: "snowskull", icon: "snow",
    alt: "A spruce house on an iceberg with its roof on fire, off a snowy shore with tall trees.",
    theme: { sky: ["#b7cfe2", "#eaf3fa"], ink: "#142a3d", tint: "#eef5ff", weather: "snow" },
  },
  {
    id: "lasalexandria", world: "Jungle", season: 6, title: "LasAlexandria",
    story: "Alexandria is so big you can walk all day and miss the far end. Kiri and Pao open a tavern there with a false floor, and Liam falls through it. The party is at Gorn’s bar in Las Nevadas. Next come Alcernamia, then SkullStorm, whose youngest builder deletes the server.",
    places: ["Alexandria", "Las Nevadas", "Alcernamia", "SkullStorm", "Snowvilla"], scene: "alexandria", icon: "sandstone",
    alt: "A tall lighthouse and a colonnade on a sandy shore, with a neon bar across the river.",
    theme: { sky: ["#7a2d4f", "#b34a48"], ink: "#fff1dc", tint: "#ffdcb8", weather: "sun" },
  },
  {
    id: "new-reboot", world: "Jungle", season: 7, title: "The New Reboot",
    story: "Liam spins a wheel and deals everyone into four kingdoms: jungle, ocean, desert, northern woods. Ocean builds a fifth in the middle for anyone. A stranger named Corngeese befriends them all, and the question of who he is ends in court, on a beach.",
    places: ["Four kingdoms", "The fifth kingdom"], scene: "kingdoms", icon: "copper",
    alt: "An island in four quarters, snow, jungle, ocean and desert, meeting at a gold-topped platform.",
    theme: { sky: ["#0f4c5c", "#1b6b75"], ink: "#effcf9", tint: "#ffffff" },
  },
  {
    id: "project-stardust", world: "Jungle", season: 8, title: "Project Stardust",
    story: "Nobody wants another ruler, so a committee rebuilds. FlappZy puts a city on stilts, Liam raises a shell of purple glass, and Communistria lasts until the frigate arrives. Summer 2022 ends with a last game of chase and a poppy on a grave.",
    places: ["Kiapua", "TochiKaze", "TerraCinis", "Communistria"], scene: "stardust", icon: "purpleGlass",
    alt: "A great spiral shell of purple glass beside houses on stilts, and a red flower by a gravestone.",
    theme: { sky: ["#1b1140", "#3c2470"], ink: "#f5ecff", tint: "#dccbff", weather: "moon" },
  },
  {
    id: "new-beginnings", world: "Forest", season: 1, title: "New Start, New Beginnings",
    story: "Five months later, just before Christmas, Ocean asks if Tuey has a server. “What’s the rule?” “There isn’t one.” Two old rivals build a bridge from both ends of the Melokang, and it meets a hand’s width out. They put in a step.",
    places: ["NewCafaria", "NewStormslanding", "Dripyah"], scene: "melokang", icon: "spruceLeaves",
    alt: "A stepped timber bridge joining a wooded cliff to flat farmland across a river.",
    theme: { sky: ["#c4dd9b", "#eef6d3"], ink: "#1d2f10", tint: "#fffff2", weather: "sun" },
  },
];

/** Nine slots each, like a hotbar. */
export const hotbars = [
  { name: "Richville", chapters: chapters.slice(0, 9) },
  { name: "Jungle and Forest", chapters: chapters.slice(9) },
];
