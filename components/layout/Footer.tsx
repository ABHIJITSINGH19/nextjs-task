import Link from "next/link";
import { SITE_NAME, CATEGORIES, GENRE_SLUG_MAP, GENRE_ID_TO_NAME, GENRE_SLUG_MAP as slugMap } from "@/lib/constants";

const genreEntries = Object.entries(GENRE_SLUG_MAP)
  .map(([slug, id]) => ({ slug, name: GENRE_ID_TO_NAME[id] || slug }))
  .sort((a, b) => a.name.localeCompare(b.name));

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">{SITE_NAME}</h3>
            <p className="text-sm text-zinc-400">
              Discover movies, explore genres, and find your next favorite film.
              Powered by TMDB.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Categories</h3>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/movies/${cat.slug}`}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2">
            <h3 className="mb-3 text-sm font-semibold text-white">Genres</h3>
            <div className="flex flex-wrap gap-2">
              {genreEntries.map(({ slug, name }) => (
                <Link
                  key={slug}
                  href={`/genre/${slug}`}
                  className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-zinc-800 pt-6 text-center text-xs text-zinc-500">
          <p>
            This product uses the TMDB API but is not endorsed or certified by{" "}
            <a
              href="https://www.themoviedb.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white"
            >
              TMDB
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
