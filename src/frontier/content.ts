// Content for the "frontier" portfolio. Shared facts (projects, experience,
// awards, skills) come from ../data so the two designs never disagree.
export { profile, projects, experience, awards, festivals, skills } from "../data";

export const itch = "https://aananda-games.itch.io/who-won";
export const trailer = { src: "/frontier/trailer.mp4", poster: "/frontier/trailer-poster.webp", length: "1:28" };
export const resumes = {
  ai: "/Aashish_Thapa_Magar_Resume_AI.pdf",
  game: "/Aashish_Thapa_Magar_Resume_GAME.pdf",
  gameLetter: "/Aashish_Thapa_Magar_Cover_Letter_GAME.pdf",
};

// The page plays like a film: an opening, then numbered chapters. The reel
// rail shows the chapter and a running timecode as the page scrolls.
export const chapters = [
  { id: "top", number: "", title: "Opening" },
  { id: "trailer", number: "I", title: "The Trailer" },
  { id: "who-won", number: "II", title: "The Making Of" },
  { id: "work", number: "III", title: "The Work" },
  { id: "journey", number: "IV", title: "The Journey" },
  { id: "film", number: "V", title: "Behind the Camera" },
  { id: "kit", number: "VI", title: "The Toolkit" },
  { id: "contact", number: "VII", title: "Fin" },
];
// The reel runs this long from the first frame to "Fin" (seconds).
export const runtime = 7 * 60 + 12;

export const heroStats = [
  { value: "88", label: "Automated test suites" },
  { value: "0.95", label: "mAP@50, YOLO" },
  { value: "1st", label: "UNT Senior Design" },
];

// Who Won?, built in public: real dates and commit counts from the repo.
export const buildLog = [
  {
    day: 1, date: "Aug 30", commits: 1, title: "First commit",
    text: "A small duel prototype after Game Programming 1: tiles, sprites, two fighters and a question — who won?",
    image: "/media/ww-title.webp",
  },
  {
    day: 16, date: "Sep 14", commits: 14, title: "Story mode and touch controls",
    text: "The game gets a story, a boot splash and on-screen controls for phones.",
    image: "/frontier/log-story.webp",
  },
  {
    day: 23, date: "Sep 21", commits: 20, title: "Combos, grapples, 3D footwork",
    text: "Four-button combat with per-fighter strings, finishers and grapples on a 3D stage.",
    image: "/media/ww-combo.webp",
  },
  {
    day: 29, date: "Sep 27", commits: 61, title: "Heritage Square at night",
    text: "A night arena under a 3D Himalaya; animations retargeted from generated models onto one rig.",
    image: "/frontier/log-heritage.webp",
  },
  {
    day: 32, date: "Sep 30", commits: 105, title: "A fighting-game HUD",
    text: "Combo counter, K.O. burst, VS card and name plates; frame-timed hit detection underneath.",
    image: "/media/ww-vs.webp",
  },
  {
    day: 36, date: "Oct 04", commits: 138, title: "Knockout replays",
    text: "A slow-motion kung fu film replay of every knockout, and a victory celebration that a held button skips.",
    image: "/frontier/log-ko.webp",
  },
  {
    day: 64, date: "Nov 01", commits: 358, title: "A story told in pictures",
    text: "Ananta's story as a black-and-white picture film with a moving camera, narrated in Nepali and English.",
    image: "/frontier/log-film.webp",
  },
  {
    day: 65, date: "Nov 02", commits: 358, title: "Released, free",
    text: "Out on itch.io for Windows and Android, with an 88-suite test bed and a 1.18 GB build cut to 734 MB.",
    image: "/frontier/log-release.png",
  },
];

export const status = [
  { key: "Status", value: "Open to new-grad roles" },
  { key: "Graduating", value: "Dec 2026, B.S. Computer Science" },
  { key: "GPA", value: "3.66 / 4.0, UNT" },
  { key: "Focus", value: "AI / ML · Games · Backend" },
  { key: "Based", value: "Irving, TX · open to relocate" },
  { key: "Authorization", value: "F-1 OPT, STEM OPT eligible" },
];
