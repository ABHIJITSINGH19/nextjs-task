import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMoviesByCategory } from "@/lib/tmdb";
import { CATEGORIES } from "@/lib/constants";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import MovieGrid from "@/components/movie/MovieGrid";
import Pagination from "@/components/ui/Pagination";

interface Props {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return { title: "Not Found" };

  return {
    title: `${cat.label} Movies — Browse ${cat.label} Films`,
    description: `Discover ${cat.label.toLowerCase()} movies. Browse the latest ${cat.label.toLowerCase()} films on CinePages.`,
    openGraph: {
      title: `${cat.label} Movies — Browse ${cat.label} Films`,
      description: `Discover ${cat.label.toLowerCase()} movies. Browse the latest ${cat.label.toLowerCase()} films on CinePages.`,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${cat.label} Movies — Browse ${cat.label} Films`,
      description: `Discover ${cat.label.toLowerCase()} movies. Browse the latest ${cat.label.toLowerCase()} films on CinePages.`,
    },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { category } = await params;
  const { page: pageParam } = await searchParams;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();

  const page = Math.max(1, parseInt(pageParam || "1", 10) || 1);
  const data = await getMoviesByCategory(category, page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs
        items={[{ name: cat.label, href: `/movies/${cat.slug}` }]}
      />
      <h1 className="mb-6 text-3xl font-bold text-white">
        {cat.label} Movies
      </h1>
      <MovieGrid movies={data.results} priorityCount={5} />
      <Pagination
        currentPage={page}
        totalPages={data.total_pages}
        baseUrl={`/movies/${cat.slug}`}
      />
    </div>
  );
}
