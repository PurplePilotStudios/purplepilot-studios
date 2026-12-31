/*
 * PURPLEPILOT STUDIOS: ONE PLACE TO EDIT THE SITE
 * Plain data only (Purple Bot reads this file). An empty url hides that link or button.
 * A game can have:
 *   thumbnail / thumbnailSmall  pictures in assets/games (1280 and 780 wide)
 *   news    { date, text }      shown as "New" for 45 days, then it hides itself
 *   season  { from, until }     shown on top in a snowy block between those dates, at the end of the list otherwise
 */
window.PURPLEPILOT_CONFIG = {
  studio: {
    name: "PurplePilot Studios",
    tagline: "We make Roblox games.",
    description: "An independent studio. We build games with friends, a lot of ideas and some help from AI.",
    contactEmail: "", // Add your real studio email if you want it publicly visible.
    communityUrl: "https://www.roblox.com/share/g/487500166", // Official PurplePilot Studios Roblox community.
  },
  socials: [
    { name: "TikTok", handle: "@purplepilotstudios", url: "https://www.tiktok.com/@purplepilotstudios" },
    { name: "Instagram", handle: "@purplepilotstudios", url: "https://www.instagram.com/purplepilotstudios/" },
    { name: "YouTube", handle: "@PurplePilotStudios", url: "https://www.youtube.com/@PurplePilotStudios" },
    { name: "Discord", handle: "Talk to us", url: "" }, // Hidden until an invite link is put here.
  ],
  // The word box on top of the page. word = what somebody types, picture = one of the hero pictures.
  toy: {
    gameId: "type-your-power-weapon",
    start: "lightning",
    tryWords: ["shark", "cow", "lightning"],
    pictures: [
      { id: "lightning", alt: "A Roblox character with a glowing sword shoots lightning from one hand", words: ["lightning", "thunder", "storm", "electric", "electricity", "zap", "sword", "blade", "power", "energy"], answer: "Lightning! Good pick. Now stay alive." },
      { id: "shark", alt: "A huge shark flies at a screaming Roblox character", words: ["shark", "sharks", "sharknado", "bite", "teeth", "fish", "ocean", "sea", "water", "wave"], answer: "Shark! Now you have to outrun it." },
      { id: "cow", alt: "Cows, ducks and a toilet rain down on a Roblox character with an umbrella", words: ["cow", "cows", "moo", "milk", "farm", "rain", "weather", "duck", "chicken", "toilet", "ufo", "alien"], answer: "Cows! Look up." },
    ],
    unknown: "Nobody knows what that does yet. Find out in the game.",
    empty: "Type one word first.",
  },
  // campaigns = links to use when posting on that platform. The Play buttons here use the normal game links,
  // so visitors of this site are not counted as TikTok visitors.
  games: [
    {
      id: "christmas-obby",
      name: "Christmas Obby 2026",
      type: "Obstacle course",
      description: "Jump across presents and candy canes, and don't fall off.",
      status: "playable",
      url: "https://www.roblox.com/games/71224004487082/Christmas-Obby-2026",
      campaigns: {
        tiktok: "https://www.roblox.com/join/hul79",
        instagram: "https://www.roblox.com/join/svvtm",
        youtube: "https://www.roblox.com/join/x50vy",
        website: "",
      },
      thumbnail: "assets/games/christmas-obby-1280.webp",
      thumbnailSmall: "assets/games/christmas-obby-780.webp",
      alt: "A Roblox character in a Santa hat jumps over presents between two giant candy canes",
      season: { from: "2026-12-01", until: "2027-01-06", title: "Merry Christmas!" },
    },
    {
      id: "nightmare-folklore",
      name: "Nightmare Folklore",
      type: "Horror",
      description: "Go to bed with your friends and survive the nightmare. Every level is a scary folktale, like La Llorona.",
      status: "playable",
      url: "https://www.roblox.com/games/89493541865652/Nightmare-Folklore",
      thumbnail: "assets/games/nightmare-folklore-1280.webp",
      thumbnailSmall: "assets/games/nightmare-folklore-780.webp",
      alt: "A creepy clown with a stitched smile looms behind a scared Roblox character",
    },
    {
      id: "type-your-power-weapon",
      name: "Type Your Power + Weapon",
      type: "Battle game",
      description: "Type one word for your power and one for your weapon. Then be the last one standing.",
      status: "playable",
      url: "https://www.roblox.com/games/123407360427499/Type-Your-Power-Weapon",
      campaigns: {
        tiktok: "https://www.roblox.com/join/vswln",
        instagram: "https://www.roblox.com/join/wx88u",
        youtube: "https://www.roblox.com/join/w8phj",
        website: "",
      },
      thumbnail: "assets/games/shark-1280.webp",
      thumbnailSmall: "assets/games/shark-780.webp",
      alt: "A huge shark flies at a screaming Roblox character",
      news: { date: "2026-12-24", text: "18 party disasters, like Simon says, moon jumps and a giant snake." },
    },
    {
      id: "survive-my-map",
      name: "Survive My Map!",
      type: "Building and survival",
      description: "Build your own map. Then try to survive on it.",
      status: "playable",
      url: "https://www.roblox.com/games/124006984931203/Survive-My-Map",
      thumbnail: "assets/games/survive-my-map-1280.webp",
      thumbnailSmall: "assets/games/survive-my-map-780.webp",
      alt: "A Roblox character runs away from a giant bowling ball",
      news: { date: "2026-12-24", text: "You vote for the next map after every round, and you can dodge paintballs." },
    },
    {
      id: "arcade-experience",
      name: "Arcade Experience",
      type: "Arcade",
      description: "49 games in one arcade. Win tickets and trade them for prizes.",
      status: "playable",
      url: "https://www.roblox.com/games/120599866431369/Arcade-Experience",
      campaigns: {
        tiktok: "https://www.roblox.com/join/jpsch",
        instagram: "https://www.roblox.com/join/d582y",
        youtube: "https://www.roblox.com/join/h5jew",
        website: "",
      },
      thumbnail: "assets/games/arcade-experience-1280.webp",
      thumbnailSmall: "assets/games/arcade-experience-780.webp",
      alt: "A Roblox character holds a giant plush dragon while tickets fly around",
      news: { date: "2026-12-24", text: "Five new games: Hoop Storm, Bell Ringer, Gem Cascade, Smoothie Slash and KO Circuit." },
    },
    {
      id: "community-game-0tcsw",
      name: "Community Game",
      type: "Roblox game",
      description: "A game made by a friend of the studio.",
      status: "playable",
      url: "https://www.roblox.com/join/0tcsw",
      friend: true,
    },
  ],
  // Videos: a file in assets/videos (it plays right here) or a YouTube link: { gameId, title, url: "https://www.youtube.com/shorts/VIDEO_ID" }
  // Only videos the owner has already posted.
  clips: [
    { gameId: "type-your-power-weapon", title: "What does Santa drop?", file: "assets/videos/santa.mp4", poster: "assets/videos/santa.webp" },
    { gameId: "type-your-power-weapon", title: "You asked for laser eyes", file: "assets/videos/laser-eyes.mp4", poster: "assets/videos/laser-eyes.webp" },
    { gameId: "type-your-power-weapon", title: "Everyone typed the strongest power. I typed tiny.", file: "assets/videos/tiny.mp4", poster: "assets/videos/tiny.webp" },
    { gameId: "arcade-experience", title: "Everyone spends their tickets. I saved mine.", file: "assets/videos/arcade-tickets.mp4", poster: "assets/videos/arcade-tickets.webp" },
    { gameId: "type-your-power-weapon", title: "Type it. Hit go.", file: "assets/type-it-hit-go.mp4", poster: "assets/videos/type-it-hit-go.webp" },
  ],
  announcement: {
    eyebrow: "",
    title: "Follow us",
    body: "New games, updates and videos show up here first.",
  },
};
