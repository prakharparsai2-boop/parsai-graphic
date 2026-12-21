export type FilmCategory =
  | "Short Films"
  | "Visual Essays"
  | "Experimental"
  | "3D & Motion";

export type FilmStatus = "Coming Soon" | "In Production" | "Released";

export interface SelfInitiatedFilm {
  id: string;
  index: string;
  title: string;
  category: FilmCategory;
  year: string;
  duration: string;
  aspectRatio: "16:9" | "2.39:1" | "9:16";
  status: FilmStatus;
  description: string;
  tools: string[];
  featured?: boolean;
  /**
   * Drop in a YouTube video ID (e.g. "dQw4w9WgXcQ") or Vimeo ID (e.g. "1165999002")
   * to activate the click-to-play video player for this film.
   */
  youtubeId?: string;
  vimeoId?: string;
  /**
   * Optional custom thumbnail path in /public (e.g. "/my-film-poster.jpg").
   * If omitted and youtubeId is set, YouTube's hqdefault thumbnail is used automatically.
   */
  thumbnail?: string;
}

export const filmCategories: ("All" | FilmCategory)[] = [
  "All",
  "Short Films",
  "Visual Essays",
  "Experimental",
  "3D & Motion",
];

/**
 * Replace these slots with your personal films and creative experiments.
 * Adding a `youtubeId` or `vimeoId` automatically turns the card into a
 * click-to-play video player matching the My Work showcase.
 */
export const selfInitiatedFilms: SelfInitiatedFilm[] = [
  {
    id: "film-01",
    index: "01",
    title: "Untitled Short Film",
    category: "Short Films",
    year: "2026",
    duration: "TBA",
    aspectRatio: "2.39:1",
    status: "In Production",
    featured: true,
    description:
      "A dedicated showcase space for my flagship personal film — driven by mood, sound design, and pacing without a client brief.",
    tools: ["DaVinci Resolve", "Color Grading", "Sound Design"],
  },
  {
    id: "film-02",
    index: "02",
    title: "Visual Essay Slot",
    category: "Visual Essays",
    year: "2026",
    duration: "TBA",
    aspectRatio: "16:9",
    status: "Coming Soon",
    description:
      "Personal narrative studies exploring rhythm, visual metaphors, and storytelling structure.",
    tools: ["Premiere Pro", "After Effects"],
  },
  {
    id: "film-03",
    index: "03",
    title: "Motion & Edit Experiment",
    category: "Experimental",
    year: "2026",
    duration: "TBA",
    aspectRatio: "16:9",
    status: "Coming Soon",
    description:
      "Unfiltered experiments testing new transitions, kinetic typography, match cuts, and audio-reactive pacing.",
    tools: ["After Effects", "DaVinci Resolve"],
  },
  {
    id: "film-04",
    index: "04",
    title: "3D Lookdev Study",
    category: "3D & Motion",
    year: "2026",
    duration: "TBA",
    aspectRatio: "16:9",
    status: "Coming Soon",
    description:
      "Independent 3D lighting, camera movement, and simulation tests crafted in my spare time.",
    tools: ["Blender", "DaVinci Resolve"],
  },
];
