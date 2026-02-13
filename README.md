
## Data Selection + Keyword Research

### Data Selection
- Data chosen: Movies, people (cast/crew), genres, and categories from The Movie Database (TMDB) API.
- Data source: TMDB API (REST). Accessed in `lib/tmdb.ts` using a Bearer token in `TMDB_API_ACCESS_TOKEN`. Docs: https://developer.themoviedb.org/
- Structure: API responses map to typed interfaces in `types/tmdb.ts` (e.g., `TMDBMovie`, `TMDBMovieDetail`, `TMDBPerson`, `TMDBGenreListResponse`).
- Usage: Dynamic pages are generated from these entities (movie detail, person detail, genre listing, category listing) with server-side data fetching in the App Router.

### Keyword Research
- Target themes for this dataset: movie reviews, movie ratings, movie trailers, filmography, film genres, and new movies.
- Research process:
  1. Gather keyword ideas from public keyword tools (examples below).
  2. Filter for relevance to movie detail, person profile, genre, and category browsing pages.
  3. Select a primary keyword per page type and 2-3 secondary variants.
  4. Reflect targets in page titles, meta descriptions, and OpenGraph/Twitter metadata.
- Evidence (tool outputs used to select targets):
  - KeySearch: “movie”, “new movies”, “movies in theaters” (top movie keyword list). Source: https://www.keysearch.co/seo-top-keywords/top-movie-keywords/
  - Theseolabs: “movie reviews”, “movie ratings”, “movie trailer”, “filmography”, “film genres” (movie keyword list). Source: https://theseolabs.com/keyword-research/list/movie/
- Target keywords by page type:
  - Movie detail pages: Primary: “movie reviews”. Secondary: “movie ratings”, “movie trailer”.
  - Person pages: Primary: “filmography”. Secondary: “director”, “producer”.
  - Genre pages: Primary: “film genres”. Secondary: “horror”, “comedy”, “action”.
  - Category pages (popular/upcoming/etc.): Primary: “new movies”. Secondary: “movies in theaters”, “movie”.
