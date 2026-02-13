import Link from "next/link";
import type { TMDBMovie } from "@/types/tmdb";
import TMDBImage from "@/components/ui/TMDBImage";
import Rating from "@/components/ui/Rating";
import { movieUrl, formatYear } from "@/lib/utils";

export default function MovieCard({
  movie,
  priority = false,
}: {
  movie: TMDBMovie;
  priority?: boolean;
}) {
  return (
    <Link
      href={movieUrl(movie.id, movie.title)}
      className="group block overflow-hidden rounded-lg border border-transparent transition-all hover:border-zinc-700 hover:-translate-y-1 hover:shadow-lg hover:shadow-zinc-900/50"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-zinc-800">
        <TMDBImage
          path={movie.poster_path}
          size="w342"
          alt={`${movie.title} poster`}
          width={342}
          height={513}
          fill
          priority={priority}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute bottom-2 right-2">
          <Rating value={movie.vote_average} size="sm" />
        </div>
      </div>
      <div className="p-2">
        <h3 className="line-clamp-2 text-sm font-medium text-zinc-100">
          {movie.title}
        </h3>
        <p className="mt-0.5 text-xs text-zinc-500">
          {formatYear(movie.release_date)}
        </p>
      </div>
    </Link>
  );
}
