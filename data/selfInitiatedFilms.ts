// ============================================================================
//   MY SELF-INITIATED FILMS — EASY EDIT FILE (NO CODING NEEDED)
// ============================================================================
//
//   HOW TO ADD A NEW FILM:
//   1. Copy ONE block below — from the opening  {  to the closing  },
//   2. Paste it right below the last film (before the final  ];  ).
//   3. Edit the text inside the quotes " ".
//   4. For youtubeId, replace "REPLACE ME" with your YouTube video ID.
//      Example:
//        If your link is:  https://www.youtube.com/watch?v=abc123XYZ
//        Your video ID is: abc123XYZ
//        So write:         youtubeId: "abc123XYZ",
//
//   Template block you can copy & paste:
//   {
//     title: "Your Film Title",
//     youtubeId: "REPLACE ME",
//     duration: "02:14", // Optional — remove this line if not needed
//   },
//
// ============================================================================

/**
 * Hero banner background video (autoplays, loops continuously, muted).
 * Currently reuses your existing Vimeo showreel ("1233713723").
 * Swap to `youtubeId: "YOUR_ID"` anytime if you want a YouTube banner loop.
 */
export const bannerVideo: BannerVideoConfig = {
  youtubeId: "2nfvVsVtpeA",
};

const MY_FILMS: SimpleFilmEntry[] = [
  // ── Copy from { to }, to add another film ──
  {
    title: "ParSai Graphics - Chapter One (2026)",
    youtubeId: "iqjosq0nYbY",
  },
  {
    title: "Three Minds, Zero Coordination",
    youtubeId: "u9xxp1PugPc",
  },
  {
    title: "The Past Is Already Written.",
    youtubeId: "x82gtsuvy2o",
  },
  {
    title: "Two Sides of the Same Podcaster.",
    youtubeId: "crqEPw1l-Bo",
  },
  {
    title: "Silance before something.",
    youtubeId: "lTuuhB1OVrg",
  },
  {
    title: "Cinematic Visuals.",
    youtubeId: "oMqcow3Lp3Y",
  },
  {
    title: "Just Vibing Differently.",
    youtubeId: "CDVopOh892s",
  },
  {
    title: "Playing With Reality.",
    youtubeId: "CB-FDOoYtWk",
  },

];

// ============================================================================
//   STOP — DO NOT EDIT BELOW THIS LINE
//   This automatically formats your list above for the website.
// ============================================================================

export interface BannerVideoConfig {
  youtubeId?: string;
  vimeoId?: string;
}

interface SimpleFilmEntry {
  title: string;
  youtubeId: string;
  duration?: string;
}

export interface SelfInitiatedFilm {
  id: string;
  title: string;
  youtubeId: string;
  duration?: string;
}

const isRealYoutubeId = (value?: string): boolean => {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.toUpperCase() !== "REPLACE ME";
};

export const selfInitiatedFilms: SelfInitiatedFilm[] = MY_FILMS.filter((film) =>
  isRealYoutubeId(film.youtubeId),
).map((film, idx) => ({
  id: `film-${idx + 1}`,
  title: film.title,
  youtubeId: film.youtubeId.trim(),
  duration: film.duration,
}));
