import type { Metadata } from "next";
import { searchMovies } from "@/lib/tmdb";
import MovieGrid from "@/components/movie/MovieGrid";
import Pagination from "@/components/ui/Pagination";

interface Props {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export const metadata: Metadata = {
  title: "Search Movies",
  robots: { index: false, follow: false },
};

export default async function SearchPage({ searchParams }: Props) {
  const { q, page: pageParam } = await searchParams;
  const query = q?.trim() || "";
  const page = Math.max(1, parseInt(pageParam || "1", 10) || 1);

  if (!query) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">Search Movies</h1>
        <p className="mt-2 text-zinc-400">
          Enter a movie title in the search bar above.
        </p>
      </div>
    );
  }

  const data = await searchMovies(query, page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-white">
        Search results for &quot;{query}&quot;
      </h1>
      <p className="mb-6 text-sm text-zinc-400">
        {data.total_results} result{data.total_results !== 1 ? "s" : ""} found
      </p>

      {data.results.length > 0 ? (
        <>
          <MovieGrid movies={data.results} />
          <Pagination
            currentPage={page}
            totalPages={data.total_pages}
            baseUrl={`/search?q=${encodeURIComponent(query)}`}
          />
        </>
      ) : (
        <p className="py-12 text-center text-zinc-500">
          No movies found for &quot;{query}&quot;. Try a different search term.
        </p>
      )}
    </div>
  );
}
