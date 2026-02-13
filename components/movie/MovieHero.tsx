import type { TMDBMovieDetail } from "@/types/tmdb";
import TMDBImage from "@/components/ui/TMDBImage";
import Rating from "@/components/ui/Rating";
import GenreTag from "@/components/ui/GenreTag";
import { formatYear, formatRuntime } from "@/lib/utils";

export default function MovieHero({ movie }: { movie: TMDBMovieDetail }) {
  return (
    <section className="relative">
      <div className="absolute inset-0 h-[60vh] overflow-hidden">
        <TMDBImage
          path={movie.backdrop_path}
          size="w1280"
          alt=""
          width={1280}
          height={720}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/30" />
      </div>

      <div className="relative mx-auto flex max-w-7xl gap-8 px-4 pt-16 pb-8 md:pt-24">
        <div className="hidden flex-shrink-0 md:block">
          <TMDBImage
            path={movie.poster_path}
            size="w342"
            alt={`${movie.title} poster`}
            width={256}
            height={384}
            priority
            className="rounded-lg shadow-2xl"
          />
        </div>

        <div className="flex flex-col justify-end">
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            {movie.title}
            {movie.release_date && (
              <span className="ml-2 text-xl font-normal text-zinc-400">
                ({formatYear(movie.release_date)})
              </span>
            )}
          </h1>

          {movie.tagline && (
            <p className="mt-2 text-lg italic text-zinc-400">{movie.tagline}</p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Rating value={movie.vote_average} size="lg" />
            <div className="text-sm text-zinc-400">
              {movie.vote_count.toLocaleString()} votes
            </div>
            {movie.runtime && (
              <>
                <span className="text-zinc-600">|</span>
                <span className="text-sm text-zinc-400">
                  {formatRuntime(movie.runtime)}
                </span>
              </>
            )}
            {movie.release_date && (
              <>
                <span className="text-zinc-600">|</span>
                <span className="text-sm text-zinc-400">
                  {movie.release_date}
                </span>
              </>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <GenreTag key={genre.id} genreId={genre.id} />
            ))}
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold text-white">Overview</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-zinc-300">
              {movie.overview || "No overview available."}
            </p>
          </div>

          {movie.credits?.crew &&
            (() => {
              const director = movie.credits.crew.find(
                (c) => c.job === "Director",
              );
              return director ? (
                <div className="mt-4">
                  <span className="text-sm text-zinc-500">Director: </span>
                  <span className="text-sm font-medium text-zinc-200">
                    {director.name}
                  </span>
                </div>
              ) : null;
            })()}
        </div>
      </div>
    </section>
  );
}
