import type { Metadata } from "next";
import Link from "next/link";
import { GENRE_SLUG_MAP, GENRE_ID_TO_NAME } from "@/lib/constants";
import Breadcrumbs from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Browse Movie Genres",
  description:
    "Explore movies by genre. Browse Action, Comedy, Drama, Horror, Sci-Fi, and more on CinePages.",
  openGraph: {
    title: "Browse Movie Genres",
    description:
      "Explore movies by genre. Browse Action, Comedy, Drama, Horror, Sci-Fi, and more on CinePages.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Browse Movie Genres",
    description:
      "Explore movies by genre. Browse Action, Comedy, Drama, Horror, Sci-Fi, and more on CinePages.",
  },
};

const genreEntries = Object.entries(GENRE_SLUG_MAP)
  .map(([slug, id]) => ({ slug, name: GENRE_ID_TO_NAME[id] || slug, id }))
  .sort((a, b) => a.name.localeCompare(b.name));

export default function GenreIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ name: "Genres", href: "/genre" }]} />
      <h1 className="mb-8 text-3xl font-bold text-white">Movie Genres</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {genreEntries.map(({ slug, name }) => (
          <Link
            key={slug}
            href={`/genre/${slug}`}
            className="flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-center text-lg font-medium text-zinc-200 transition-all hover:border-accent hover:bg-zinc-800 hover:-translate-y-0.5"
          >
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}
