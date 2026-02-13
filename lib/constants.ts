export const SITE_NAME = "CinePages";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://cinepages.vercel.app";
export const SITE_DESCRIPTION =
  "Discover movies, explore genres, and find your next favorite film. CinePages brings you comprehensive movie data powered by TMDB.";

export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export const TMDB_POSTER_SIZES = {
  small: "w185",
  medium: "w342",
  large: "w500",
  original: "original",
} as const;

export const TMDB_BACKDROP_SIZES = {
  small: "w780",
  large: "w1280",
  original: "original",
} as const;

export const TMDB_PROFILE_SIZES = {
  small: "w185",
  medium: "h632",
  original: "original",
} as const;

export const CATEGORIES = [
  { slug: "popular", label: "Popular", endpoint: "popular" },
  { slug: "top-rated", label: "Top Rated", endpoint: "top_rated" },
  { slug: "upcoming", label: "Upcoming", endpoint: "upcoming" },
  { slug: "now-playing", label: "Now Playing", endpoint: "now_playing" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export const GENRE_SLUG_MAP: Record<string, number> = {
  action: 28,
  adventure: 12,
  animation: 16,
  comedy: 35,
  crime: 80,
  documentary: 99,
  drama: 18,
  family: 10751,
  fantasy: 14,
  history: 36,
  horror: 27,
  music: 10402,
  mystery: 9648,
  romance: 10749,
  "science-fiction": 878,
  "tv-movie": 10770,
  thriller: 53,
  war: 10752,
  western: 37,
};

export const GENRE_ID_TO_SLUG: Record<number, string> = Object.fromEntries(
  Object.entries(GENRE_SLUG_MAP).map(([slug, id]) => [id, slug])
);

export const GENRE_ID_TO_NAME: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};
