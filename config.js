/*
 * PURPLEPILOT STUDIOS — ONE PLACE TO EDIT THE SITE
 * Empty URLs intentionally hide links until you supply the real ones.
 * Purple Bot can update this file through GitHub in the future.
 */
window.PURPLEPILOT_CONFIG = {
  studio: {
    name: "PurplePilot Studios",
    tagline: "Small worlds. Big fun.",
    description: "Original Roblox experiences crafted with creativity and AI-assisted development.",
    contactEmail: "", // Add your real studio email if you want it publicly visible.
    communityUrl: "https://www.roblox.com/share/g/487500166", // Official PurplePilot Studios Roblox community.
  },
  socials: [
    { name: "TikTok", handle: "@purplepilotstudios", url: "https://www.tiktok.com/@purplepilotstudios" },
    { name: "Instagram", handle: "@purplepilotstudios", url: "https://www.instagram.com/purplepilotstudios/" },
    { name: "YouTube", handle: "@PurplePilotStudios", url: "https://www.youtube.com/@PurplePilotStudios" },
  ],
  // Platform-specific Roblox campaigns. These are for posting on each platform.
  // Website Play buttons should eventually use separately generated Website campaigns.
  games: [
    {
      id: "survive-my-map",
      name: "Survive My Map",
      eyebrow: "BUILD & SURVIVE",
      type: "Sandbox survival game",
      description: "Customize a miniature map, then face survival challenges in the world you create.",
      status: "link-pending",
      url: "", // Add the verified Roblox experience URL before enabling Play.
      art: "survive",
      featured: false,
    },
    {
      id: "type-your-power-weapon",
      name: "Type Your Power + Weapon",
      eyebrow: "POWER UP",
      type: "Word-based battle game",
      description: "Choose your power, pick your weapon, and take on the competition.",
      status: "playable",
      // Temporary until a dedicated Website campaign or canonical experience URL is provided.
      url: "https://www.roblox.com/join/vswln",
      campaigns: {
        tiktok: "https://www.roblox.com/join/vswln",
        instagram: "https://www.roblox.com/join/wx88u",
        youtube: "https://www.roblox.com/join/w8phj",
        website: "",
      },
      art: "power",
      featured: true,
    },
    {
      id: "christmas-obby",
      name: "Christmas Obby 2026",
      eyebrow: "HOLIDAY GAME",
      type: "Obstacle course",
      description: "A festive obstacle-course adventure. Jump in and see how far you can make it.",
      status: "playable",
      // Canonical link; website traffic won't be misattributed to a social campaign.
      url: "https://www.roblox.com/games/71224004487082/Christmas-Obby-2026",
      campaigns: {
        tiktok: "https://www.roblox.com/join/hul79",
        instagram: "https://www.roblox.com/join/svvtm",
        youtube: "https://www.roblox.com/join/x50vy",
        website: "",
      },
      art: "christmas",
      featured: false,
    },
    {
      id: "arcade-experience",
      name: "Arcade Experience",
      eyebrow: "GAME COLLECTION",
      type: "Arcade collection",
      description: "Explore a growing arcade packed with different games, challenges, and rewards.",
      status: "playable",
      // Temporary until a dedicated Website campaign or canonical experience URL is provided.
      url: "https://www.roblox.com/join/jpsch",
      campaigns: {
        tiktok: "https://www.roblox.com/join/jpsch",
        instagram: "https://www.roblox.com/join/d582y",
        youtube: "https://www.roblox.com/join/h5jew",
        website: "",
      },
      art: "arcade",
      featured: false,
    },
    {
      id: "community-game-0tcsw",
      name: "Community Game",
      eyebrow: "FRIENDS OF THE STUDIO",
      type: "Roblox game",
      description: "A Roblox experience from a friend of PurplePilot Studios.",
      status: "playable",
      url: "https://www.roblox.com/join/0tcsw",
      art: "future",
      featured: false,
    },
  ],
  // Curated clips: { gameId: "christmas-obby", title: "Gameplay", url: "https://www.youtube.com/shorts/VIDEO_ID" }
  // Add only approved clips: YouTube URLs or same-origin MP4 files in assets/.
  clips: [
    {
      gameId: "type-your-power-weapon",
      title: "Type It. Hit Go. — Official Gameplay Trailer",
      file: "assets/type-it-hit-go.mp4",
      vertical: true,
    },
  ],
  announcement: {
    eyebrow: "STUDIO UPDATE",
    title: "Build, battle and play.",
    body: "Discover Survive My Map, Type Your Power + Weapon, Arcade Experience, Christmas Obby 2026, and a featured community game. Follow our studio for game updates.",
  },
};
