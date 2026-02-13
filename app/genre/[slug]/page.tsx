import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMoviesByGenre } from "@/lib/tmdb";
import { GENRE_SLUG_MAP, GENRE_ID_TO_NAME } from "@/lib/constants";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import MovieGrid from "@/components/movie/MovieGrid";
import Pagination from "@/components/ui/Pagination";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export function generateStaticParams() {
  return Object.keys(GENRE_SLUG_MAP).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const genreId = GENRE_SLUG_MAP[slug];
  if (!genreId) return { title: "Genre Not Found" };

  const name = GENRE_ID_TO_NAME[genreId];
  return {
    title: `${name} Movies — Browse ${name} Films`,
    description: `Discover the best ${name} movies. Browse popular ${name.toLowerCase()} films sorted by popularity on CinePages.`,
    openGraph: {
      title: `${name} Movies — Browse ${name} Films`,
      description: `Discover the best ${name} movies. Browse popular ${name.toLowerCase()} films sorted by popularity on CinePages.`,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${name} Movies — Browse ${name} Films`,
      description: `Discover the best ${name} movies. Browse popular ${name.toLowerCase()} films sorted by popularity on CinePages.`,
    },
  };
}

export default async function GenrePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const genreId = GENRE_SLUG_MAP[slug];
  if (!genreId) notFound();

  const name = GENRE_ID_TO_NAME[genreId];
  const page = Math.max(1, parseInt(pageParam || "1", 10) || 1);
  const data = await getMoviesByGenre(genreId, page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs
        items={[
          { name: "Genres", href: "/genre" },
          { name: name, href: `/genre/${slug}` },
        ]}
      />
      <h1 className="mb-6 text-3xl font-bold text-white">{name} Movies</h1>
      <MovieGrid movies={data.results} priorityCount={5} />
      <Pagination
        currentPage={page}
        totalPages={data.total_pages}
        baseUrl={`/genre/${slug}`}
      />
    </div>
  );
}
