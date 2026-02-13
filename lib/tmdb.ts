import type {
  TMDBMovieDetail,
  TMDBMovieListResponse,
  TMDBPerson,
  TMDBGenreListResponse,
  TMDBSearchResponse,
} from "@/types/tmdb";

const BASE_URL = "https://api.themoviedb.org/3";
const ACCESS_TOKEN = process.env.TMDB_API_ACCESS_TOKEN!;

async function tmdbFetch<T>(
  path: string,
  params: Record<string, string> = {},
  revalidate: number = 3600
): Promise<T> {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set("language", "en-US");
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText} for ${path}`);
  }

  return res.json() as Promise<T>;
}


export async function getPopularMovies(page: number = 1) {
  return tmdbFetch<TMDBMovieListResponse>("/movie/popular", {
    page: String(page),
  });
}

export async function getTopRatedMovies(page: number = 1) {
  return tmdbFetch<TMDBMovieListResponse>("/movie/top_rated", {
    page: String(page),
  });
}

export async function getUpcomingMovies(page: number = 1) {
  return tmdbFetch<TMDBMovieListResponse>("/movie/upcoming", {
    page: String(page),
  });
}

export async function getNowPlayingMovies(page: number = 1) {
  return tmdbFetch<TMDBMovieListResponse>("/movie/now_playing", {
    page: String(page),
  });
}

export async function getTrendingMovies(timeWindow: "day" | "week" = "week") {
  return tmdbFetch<TMDBMovieListResponse>(`/trending/movie/${timeWindow}`);
}


export async function getMovieDetail(id: number) {
  return tmdbFetch<TMDBMovieDetail>(`/movie/${id}`, {
    append_to_response: "credits,similar,recommendations",
  });
}


export async function getGenreList() {
  return tmdbFetch<TMDBGenreListResponse>("/genre/movie/list", {}, 86400);
}

export async function getMoviesByGenre(genreId: number, page: number = 1) {
  return tmdbFetch<TMDBMovieListResponse>("/discover/movie", {
    with_genres: String(genreId),
    sort_by: "popularity.desc",
    page: String(page),
  });
}


export async function getPersonDetail(id: number) {
  return tmdbFetch<TMDBPerson>(`/person/${id}`, {
    append_to_response: "movie_credits",
  });
}


export async function searchMovies(query: string, page: number = 1) {
  return tmdbFetch<TMDBSearchResponse>(
    "/search/movie",
    { query, page: String(page) },
    0
  );
}


export async function getMoviesByCategory(
  category: string,
  page: number = 1
): Promise<TMDBMovieListResponse> {
  switch (category) {
    case "popular":
      return getPopularMovies(page);
    case "top-rated":
      return getTopRatedMovies(page);
    case "upcoming":
      return getUpcomingMovies(page);
    case "now-playing":
      return getNowPlayingMovies(page);
    default:
      throw new Error(`Unknown category: ${category}`);
  }
}
