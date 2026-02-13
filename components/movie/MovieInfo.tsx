import type { TMDBMovieDetail } from "@/types/tmdb";
import { formatCurrency } from "@/lib/utils";

export default function MovieInfo({ movie }: { movie: TMDBMovieDetail }) {
  const details = [
    { label: "Status", value: movie.status },
    { label: "Original Language", value: movie.spoken_languages?.[0]?.english_name || movie.original_language },
    { label: "Budget", value: formatCurrency(movie.budget) },
    { label: "Revenue", value: formatCurrency(movie.revenue) },
  ];

  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-white">Details</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-zinc-500">{label}</dt>
            <dd className="mt-1 text-sm font-medium text-zinc-200">{value}</dd>
          </div>
        ))}
      </div>
      {movie.production_companies.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm text-zinc-500">Production Companies</h3>
          <p className="mt-1 text-sm text-zinc-300">
            {movie.production_companies.map((c) => c.name).join(", ")}
          </p>
        </div>
      )}
    </section>
  );
}
