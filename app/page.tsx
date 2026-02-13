import type { Metadata } from "next";
import Link from "next/link";
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
} from "@/lib/tmdb";
import { SITE_NAME, GENRE_SLUG_MAP, GENRE_ID_TO_NAME } from "@/lib/constants";
import MovieGrid from "@/components/movie/MovieGrid";
import TMDBImage from "@/components/ui/TMDBImage";
import Rating from "@/components/ui/Rating";
import WebSiteJsonLd from "@/components/seo/WebSiteJsonLd";
import { movieUrl, formatYear } from "@/lib/utils";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Discover Movies, Genres & Actors`,
  description:
    "Discover trending movies, explore genres, and find your next favorite film. CinePages brings you comprehensive movie data powered by TMDB.",
};

export default async function HomePage() {
  const [trending, popular, topRated] = await Promise.all([
    getTrendingMovies("week"),
    getPopularMovies(),
    getTopRatedMovies(),
  ]);

  const hero = trending.results[0];
  const genreEntries = Object.entries(GENRE_SLUG_MAP)
    .map(([slug, id]) => ({ slug, name: GENRE_ID_TO_NAME[id] || slug }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <WebSiteJsonLd />

      {hero && (
        <section className="relative h-[70vh] overflow-hidden">
          <TMDBImage
            path={hero.backdrop_path}
            size="w1280"
            alt=""
            width={1280}
            height={720}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-7xl px-4 pb-12">
            <p className="mb-2 text-sm font-medium text-accent">
              Trending This Week
            </p>
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              {hero.title}
            </h1>
            <p className="mt-2 flex items-center gap-3">
              <Rating value={hero.vote_average} size="md" />
              <span className="text-zinc-400">
                {formatYear(hero.release_date)}
              </span>
            </p>
            <p className="mt-3 max-w-2xl text-zinc-300 line-clamp-3">
              {hero.overview}
            </p>
            <Link
              href={movieUrl(hero.id, hero.title)}
              className="mt-4 inline-block rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              View Details
            </Link>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Trending Movies</h2>
            <Link
              href="/movies/popular"
              className="text-sm text-accent hover:underline"
            >
              View All
            </Link>
          </div>
          <MovieGrid movies={trending.results.slice(1, 11)} priorityCount={5} />
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Popular Movies</h2>
            <Link
              href="/movies/popular"
              className="text-sm text-accent hover:underline"
            >
              View All
            </Link>
          </div>
          <MovieGrid movies={popular.results.slice(0, 10)} />
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Top Rated Movies</h2>
            <Link
              href="/movies/top-rated"
              className="text-sm text-accent hover:underline"
            >
              View All
            </Link>
          </div>
          <MovieGrid movies={topRated.results.slice(0, 10)} />
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold text-white">
            Browse by Genre
          </h2>
          <div className="flex flex-wrap gap-2">
            {genreEntries.map(({ slug, name }) => (
              <Link
                key={slug}
                href={`/genre/${slug}`}
                className="rounded-full bg-zinc-800 px-4 py-2 text-sm text-zinc-300 transition-colors hover:bg-accent hover:text-white"
              >
                {name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
