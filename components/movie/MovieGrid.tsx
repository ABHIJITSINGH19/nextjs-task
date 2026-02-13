import type { TMDBMovie } from "@/types/tmdb";
import MovieCard from "./MovieCard";

export default function MovieGrid({
  movies,
  priorityCount = 0,
}: {
  movies: TMDBMovie[];
  priorityCount?: number;
}) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {movies.map((movie, i) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          priority={i < priorityCount}
        />
      ))}
    </div>
  );
}
