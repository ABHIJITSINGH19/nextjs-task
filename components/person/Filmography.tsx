import type { TMDBPersonMovieCredit } from "@/types/tmdb";
import Link from "next/link";
import TMDBImage from "@/components/ui/TMDBImage";
import Rating from "@/components/ui/Rating";
import { movieUrl, formatYear } from "@/lib/utils";

export default function Filmography({
  credits,
}: {
  credits: TMDBPersonMovieCredit[];
}) {
  const sorted = [...credits]
    .filter((c) => c.release_date)
    .sort(
      (a, b) =>
        new Date(b.release_date).getTime() - new Date(a.release_date).getTime()
    );

  if (sorted.length === 0) return null;

  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-white">
        Filmography ({sorted.length})
      </h2>
      <div className="space-y-3">
        {sorted.map((credit) => (
          <Link
            key={`${credit.id}-${credit.character}`}
            href={movieUrl(credit.id, credit.title)}
            className="flex items-center gap-4 rounded-lg border border-zinc-800 p-3 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
          >
            <TMDBImage
              path={credit.poster_path}
              size="w185"
              alt={credit.title}
              width={48}
              height={72}
              className="h-18 w-12 flex-shrink-0 rounded object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-zinc-200">
                {credit.title}
              </p>
              {credit.character && (
                <p className="text-xs text-zinc-500">as {credit.character}</p>
              )}
              <p className="text-xs text-zinc-600">
                {formatYear(credit.release_date)}
              </p>
            </div>
            {credit.vote_average > 0 && (
              <Rating value={credit.vote_average} size="sm" />
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
