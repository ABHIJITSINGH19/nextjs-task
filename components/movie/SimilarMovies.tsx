import type { TMDBMovie } from "@/types/tmdb";
import MovieGrid from "./MovieGrid";

export default function SimilarMovies({
  movies,
  title = "Similar Movies",
}: {
  movies: TMDBMovie[];
  title?: string;
}) {
  if (movies.length === 0) return null;

  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-white">{title}</h2>
      <MovieGrid movies={movies.slice(0, 10)} />
    </section>
  );
}
