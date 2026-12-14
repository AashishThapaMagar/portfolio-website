export const profile = {
  name: "Aashish Thapa Magar",
  email: "aashishthapa700@gmail.com",
  github: "https://github.com/AashishThapaMagar",
  linkedin: "https://www.linkedin.com/in/aashish-thapa-magar-09689a341/",
  location: "Irving, Texas",
  resume: "/Aashish_Thapa_Magar_Software_Resume.pdf",
  gameResume: "/Aashish_Thapa_Magar_Gameplay_Resume.pdf",
  roles: [
    "backend services that hold up.",
    "AI products people can use.",
    "3D games with real combat.",
    "open roads across Nepal's hills.",
    "cinematic stories on screen.",
  ],
};

export const stats = [
  { value: 3.66, decimals: 2, label: "GPA at UNT", note: "B.S. Computer Science, Dec 2026" },
  { value: 8, decimals: 0, label: "Selected projects", note: "Games, AI, full-stack and civic tech" },
  { value: 2, decimals: 0, label: "Years in industry", note: "Developer intern, Python and Java" },
  { value: 2, decimals: 0, label: "Awards won", note: "Senior Design and a film festival" },
];

export const techTicker = [
  "Python", "FastAPI", "Django", "Java", "TypeScript", "React", "Next.js", "React Native",
  "Node.js", "MongoDB", "PyTorch", "YOLO", "OpenCV", "LLMs", "Unity", "C#", "HLSL", "Godot", "Blender", "GDScript",
  "SQLite", "Git", "Linux", "Vercel", "DaVinci Resolve",
];

export const game = {
  title: "Who Won?",
  tagline: "A 3D fighting game from Nepal's streets to the ring.",
  repo: "https://github.com/AashishThapaMagar/Who-Won",
  summary:
    "A Nepal-inspired 3D fighting game with seven playable fighters. My work spans combat logic, opponent AI, local multiplayer, replays, cinematic story flow, and tools for integrating generated models and third-party animations.",
  points: [
    "Four-button combat (left/right punch, left/right kick) with per-fighter move tables, strings, launchers, finishers and frame-timed hit detection.",
    "Python + Blender tooling for skeleton retargeting, skin-weight cleanup, hand poses, and animation baking before Godot import.",
    "Profiled the renderer on integrated graphics and doubled the frame rate, from about 25 to 50 FPS, by trading MSAA for FXAA and simplifying scenery.",
    "Automated regression coverage for combat, combos, input, UI flow and story progression. Optimized 10 cinematic scenery assets from 8.38M to 233K triangles (97.2% fewer).",
  ],
  facts: [
    { value: "7", label: "fighters" },
    { value: "4", label: "button combos" },
    { value: "2", label: "local players" },
    { value: "97.2%", label: "fewer scenery triangles*" },
  ],
  stack: ["Godot 4", "GDScript", "Blender", "Python", "Mixamo", "Git"],
  shots: [
    { src: "/media/ww-combo.webp", alt: "Who Won? combo counter during a fight", caption: "Combo counter" },
    { src: "/media/ww-ko.webp", alt: "Who Won? knockout burst", caption: "K.O. burst" },
    { src: "/media/ww-vs.webp", alt: "Who Won? versus intro card", caption: "VS intro" },
    { src: "/media/ww-select.webp", alt: "Who Won? character select", caption: "Character select" },
  ],
};

export type Project = {
  title: string;
  kind: "Game" | "AI" | "Full-stack" | "Civic tech";
  year: string;
  blurb: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
  image?: string;
  featured?: boolean;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "Yatra — Two Climbers to the Top of Everest",
    kind: "Game",
    year: "2026",
    blurb:
      "A two-player journey in Unreal Engine 5: Syam and Jamuna climb from Everest Base Camp to the summit, side by side in split screen, through the Khumbu Icefall, the Lhotse Face and a night push from the South Col.",
    highlights: [
      "Mountain terrain generated in C++ from Copernicus elevation data with real heights all the way to 8,849 m, and assets made by one-command Python pipelines.",
      "Co-op that matters: each climber has their own oxygen, warmth and compass; a rope gauge on the split-screen seam, braces that catch a teammate's fall, ladder balance and ice-axe timing.",
      "Gameplay written in C++, with automated checks that play every stretch, the summit photo and a two-player walk, and keep a steady 30 fps on a GTX 1650.",
    ],
    stack: ["Unreal Engine 5", "C++", "Python", "Blender", "Copernicus DEM", "ElevenLabs"],
    links: [],
    image: "/media/yatra-everest.webp",
    featured: true,
    accent: "#7fd1b9",
  },
  {
    title: "Yatra — Open-World Driving in Nepal",
    kind: "Game",
    year: "2026",
    blurb:
      "A cinematic driving game on the real road from Kathmandu to Hetauda over Kulekhani, in a hand-painted look. Drive a hill jeep, bus, tempo, rally car or old motorbike through seven towns, or race friends online.",
    highlights: [
      "36 km of the real road built from OpenStreetMap and Copernicus 30 m elevation data at half scale: hairpins, the Kulekhani reservoir, terraced hills and the Himalaya on the horizon.",
      "Online races for up to five drivers over a UDP host-and-join-code protocol I wrote: grid starts, live standings, car-to-car collisions and checkpoint restarts. Android build with touch controls.",
      "Eight vehicles with arcade physics and real crashes (dents, debris, thrown riders); villagers with errands, footpaths and poses baked from rigged models in Blender; 30+ fps across the full route with instanced tree LODs.",
    ],
    stack: ["Unity 6", "C#", "URP", "HLSL", "Blender", "Python", "OpenStreetMap"],
    links: [],
    image: "/media/yatra-kulekhani.webp",
    featured: true,
    accent: "#7fd1b9",
  },
  {
    title: "Gadi — A Story Game from Old Nepal",
    kind: "Game",
    year: "2026",
    blurb:
      "A 2.5D action story: a herd boy sees an army across the river and runs to warn the fort, and years later crosses the hills to defend a mountain clan through one long night.",
    highlights: [
      "Five playable chapters in Unity 6: stealth takedowns, khukuri and bow combat read from the blade's glint, and village games like Bagh-Chal and Chhoi Dum.",
      "Shared world systems: one wind through trees, mist and bridges, rain that comes and goes as weather, and footsteps that carry differently on stone, wood and water.",
      "Windows early-access build packaged for itch.io (free, with donations) with a 40-second trailer.",
    ],
    stack: ["Unity 6", "C#", "Blender", "Python", "ElevenLabs"],
    links: [{ label: "Trailer", href: "/media/gadi-trailer.mp4" }],
    image: "/media/gadi-jholunge_pul.webp",
    featured: true,
    accent: "#e0894a",
  },
  {
    title: "MYRA — AI Wardrobe Assistant",
    kind: "AI",
    year: "2026",
    blurb:
      "Capstone that digitizes your closet and plans outfits from weather and calendar, with an AI tagging pipeline and 3D avatar try-on.",
    highlights: [
      "UNT Senior Design Award, 4-person team (QuadNet), sponsored by Dr. Stephanie Ludi.",
      "Computer-vision and LLM pipeline tags uploaded clothing automatically.",
      "React Native app, Node and FastAPI services, MongoDB Atlas, Cloudflare R2.",
    ],
    stack: ["React Native", "FastAPI", "Node.js", "MongoDB", "OpenAI"],
    links: [{ label: "Code", href: "https://github.com/cherry0722/Style-with-Ai" }],
    image: "/media/myra-poster.webp",
    featured: true,
    accent: "#f2b84b",
  },
  {
    title: "FlashFlood Watch",
    kind: "Civic tech",
    year: "2026",
    blurb:
      "A flood-monitoring prototype using public river-gauge data from Nepal and the U.S. It combines water level and rate of rise in an explorable dashboard.",
    highlights: [
      "Polls USGS and Nepal DHM gauges; WATCH, WARNING and EMERGENCY levels from stage and rate of rise.",
      "Exports CAP 1.2 alerts and ships a FastAPI + Leaflet dashboard with an authorized manual-alert endpoint.",
      "Live on Render, with tests running in GitHub Actions.",
    ],
    stack: ["Python", "FastAPI", "SQLite", "APScheduler", "Leaflet"],
    links: [
      { label: "Live demo", href: "https://flashflood-watch.onrender.com" },
      { label: "Code", href: "https://github.com/AashishThapaMagar/flashflood-watch" },
    ],
    accent: "#4cc3ff",
  },
  {
    title: "Soccer Video Understanding",
    kind: "AI",
    year: "2025",
    blurb:
      "Detects players, goalkeepers, referees and the ball in match footage, builds a per-second timeline, and answers questions about the game with a local LLM.",
    highlights: [
      "Fine-tuned a YOLO model on 372 images: 0.95 mAP@50 for players, 0.66 overall, about 20 ms a frame.",
      "Llama 3.2 on Ollama answers questions about the timeline, fully offline.",
      "Trained on a single GTX 1650; limits and lessons documented.",
    ],
    stack: ["Python", "PyTorch", "YOLO", "OpenCV", "Ollama"],
    links: [{ label: "Code", href: "https://github.com/AashishThapaMagar/video-understanding" }],
    accent: "#5be3a0",
  },
  {
    title: "Mantix — AI Try-On Storefront",
    kind: "Full-stack",
    year: "2025",
    blurb: "A streetwear storefront with an AI virtual try-on powered by fal.ai, deployed on Vercel.",
    highlights: ["Next.js storefront with clean product presentation.", "Virtual try-on generated with fal.ai."],
    stack: ["Next.js", "TypeScript", "fal.ai", "Vercel"],
    links: [
      { label: "Live site", href: "https://mantix-ai-website.vercel.app/" },
      { label: "Code", href: "https://github.com/AashishThapaMagar/mantix-website" },
    ],
    accent: "#ff7a59",
  },
  {
    title: "Echoes — Ambient AI",
    kind: "AI",
    year: "2026",
    blurb: "Describe a feeling and Echoes turns it into a cinematic video with ambient audio.",
    highlights: ["React and Vite front end with an Express API.", "Kling AI video generation and Web Audio API sound design."],
    stack: ["React", "Vite", "Express", "Kling AI", "Web Audio"],
    links: [{ label: "Code", href: "https://github.com/AashishThapaMagar/Echoes" }],
    accent: "#b18cff",
  },
  {
    title: "UNT Degree Audit",
    kind: "Full-stack",
    year: "2026",
    blurb:
      "An independent degree-audit concept: visual progress tracking, an AI advising interface and downloadable summaries. A student prototype, unaffiliated with the official UNT portal.",
    highlights: ["From weekend prototype to advising workspace with notes and downloadable summaries."],
    stack: ["JavaScript", "HTML/CSS", "Claude API"],
    links: [{ label: "Code", href: "https://github.com/AashishThapaMagar/UNT-degree-audit" }],
    accent: "#7bd88f",
  },
];

export const experience = [
  {
    role: "Software Developer Intern",
    company: "Visa Success Connect Pvt. Ltd.",
    place: "Kathmandu, Nepal",
    dates: "Jan 2021 – Jan 2023",
    points: [
      "Built and maintained backend services in Python and Java that streamlined client data management.",
      "Collaborated with a cross-functional team to build and maintain full-stack web features.",
      "Debugged legacy code and resolved errors across existing services.",
    ],
  },
];

export const awards = [
  {
    kicker: "University of North Texas · 2026",
    title: "Senior Design Award",
    text: "For MYRA, the AI-powered smart wardrobe assistant built by team QuadNet.",
    image: "/media/myra-poster.webp",
    alt: "The MYRA senior design poster",
    wide: true,
  },
  {
    kicker: "Golden Lion International Film Festival · 2026",
    title: "Best Micro Short Film",
    text: "Winner for The Wait, a short film I directed and edited.",
    image: "/media/the-wait.webp",
    alt: "Golden Lion International Film Festival certificate for The Wait",
    wide: false,
  },
];

export const festivals = [
  "CKF International Film Festival — Official Selection",
  "Lift-Off First-Time Filmmaker Sessions, Vol. 11 — Official Selection",
  "Directed and edited short films end to end; edit and colour grade in DaVinci Resolve",
];

export const skills = [
  { group: "Languages", items: ["Python", "C#", "Java", "TypeScript", "JavaScript", "GDScript", "C / C++", "SQL"] },
  { group: "Backend & APIs", items: ["FastAPI", "Django", "Node.js", "Express", "REST", "MongoDB", "SQLite"] },
  { group: "Frontend & Mobile", items: ["React", "Next.js", "React Native", "Vite", "HTML / CSS"] },
  { group: "AI & Vision", items: ["YOLO", "OpenCV", "PyTorch", "LLM integration", "Ollama", "Prompt engineering"] },
  { group: "Tools & Platforms", items: ["Git / GitHub", "GitHub Actions", "Linux / WSL2", "Vercel", "Render", "VS Code"] },
  { group: "Games & Creative", items: ["Unity 6 (URP)", "HLSL shaders", "Godot", "Blender", "Mixamo", "Directing", "DaVinci Resolve", "Colour grading"] },
];
