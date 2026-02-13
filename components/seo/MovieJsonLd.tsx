import type { TMDBMovieDetail } from "@/types/tmdb";
import { SITE_URL } from "@/lib/constants";
import { movieUrl, tmdbImageUrl, formatYear } from "@/lib/utils";
import JsonLd from "./JsonLd";

export default function MovieJsonLd({ movie }: { movie: TMDBMovieDetail }) {
  const director = movie.credits?.crew?.find((c) => c.job === "Director");
  const actors = movie.credits?.cast?.slice(0, 5) || [];

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Movie",
    name: movie.title,
    description: movie.overview,
    datePublished: movie.release_date,
    url: `${SITE_URL}${movieUrl(movie.id, movie.title)}`,
  };

  if (movie.poster_path) {
    data.image = tmdbImageUrl(movie.poster_path, "w500");
  }

  if (director) {
    data.director = {
      "@type": "Person",
      name: director.name,
    };
  }

  if (actors.length > 0) {
    data.actor = actors.map((a) => ({
      "@type": "Person",
      name: a.name,
    }));
  }

  if (movie.genres.length > 0) {
    data.genre = movie.genres.map((g) => g.name);
  }

  if (movie.runtime) {
    data.duration = `PT${movie.runtime}M`;
  }

  if (movie.vote_count > 0) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: movie.vote_average.toFixed(1),
      bestRating: "10",
      ratingCount: movie.vote_count,
    };
  }

  if (movie.release_date) {
    data.copyrightYear = formatYear(movie.release_date);
  }

  return <JsonLd data={data} />;
}
