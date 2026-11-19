// Content for the "arena" portfolio: the site as a fighting game. Shared facts
// come from ../data and ../frontier/content so the designs never disagree.
export { profile, projects, experience, awards, festivals, skills, stats, game } from "../data";
export { itch, resumes } from "../frontier/content";

// The fighter who walks the page with you: Ananta, from Who Won?.
export const fighterModel = "/play/fighters/anant.glb";

// The six arenas of Who Won?, each filmed in the game with the HUD hidden.
export const arenas = [
  {
    name: "Heritage Square",
    time: "Night",
    setting: "Lamplit carvings and a three-tier pagoda under the moon.",
    fight: "Ananta vs Sarvochcha",
    video: "/arena/heritage.mp4",
    poster: "/arena/heritage.webp",
  },
  {
    name: "Terai Plains",
    time: "Morning",
    setting: "A Tharu village on the green plains of the south.",
    fight: "Agasthya vs Mahabali",
    video: "/arena/terai.mp4",
    poster: "/arena/terai.webp",
  },
  {
    name: "Hill Village",
    time: "Morning",
    setting: "A ridge village above terraced valleys and the Himalaya.",
    fight: "Vajraveer vs Kri",
    video: "/arena/hill.mp4",
    poster: "/arena/hill.webp",
  },
  {
    name: "Gompa Courtyard",
    time: "Sunset",
    setting: "A monastery courtyard glowing gold at dusk.",
    fight: "Sarvochcha vs Aura",
    video: "/arena/gompa.mp4",
    poster: "/arena/gompa.webp",
  },
  {
    name: "Himalayan Pass",
    time: "High noon",
    setting: "Prayer flags and a chorten among the snows.",
    fight: "Agasthya vs Ananta",
    video: "/arena/himalaya.mp4",
    poster: "/arena/himalaya.webp",
  },
  {
    name: "Dashain Ground",
    time: "Golden hour",
    setting: "Kites, a bamboo swing and marigolds on a festival ridge.",
    fight: "Kri vs Vajraveer",
    video: "/arena/dashain.mp4",
    poster: "/arena/dashain.webp",
  },
];

// Stills for the highlight reel, in two rows.
export const reelRows = [
  [
    "/media/ww-combo.webp", "/arena/heritage.webp", "/frontier/log-heritage.webp", "/media/ww-ko.webp",
    "/arena/gompa.webp", "/frontier/log-film.webp", "/media/ww-vs.webp", "/arena/terai.webp",
  ],
  [
    "/arena/himalaya.webp", "/media/ww-select.webp", "/frontier/log-ko.webp", "/arena/hill.webp",
    "/frontier/trailer-poster.webp", "/media/ww-title.webp", "/arena/dashain.webp", "/frontier/log-story.webp",
  ],
];

// The headline numbers for each project card's media panel when it has no picture.
export const projectSignatures: Record<string, { value: string; label: string }> = {
  "FlashFlood Watch": { value: "CAP 1.2", label: "alerts from live river gauges" },
  "Soccer Video Understanding": { value: "0.95", label: "mAP@50 on players, ~20 ms a frame" },
  "Mantix — AI Try-On Storefront": { value: "Try-on", label: "generated with fal.ai" },
  "Echoes — Ambient AI": { value: "Mood → film", label: "video with ambient audio" },
  "UNT Degree Audit": { value: "Audit", label: "progress, notes and AI advising" },
};

// Skills as a fighting game's move list: a command, then what it does.
export const commands = ["↓ ↘ → P", "→ ↓ ↘ K", "← ↙ ↓ ↘ → P", "↓ ↓ K", "→ → P", "↓ ↙ ← K"];
