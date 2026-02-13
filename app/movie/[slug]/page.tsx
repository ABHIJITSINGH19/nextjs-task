import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMovieDetail } from "@/lib/tmdb";
import {
  extractIdFromSlug,
  truncate,
  tmdbImageUrl,
  formatYear,
} from "@/lib/utils";
import { SITE_NAME } from "@/lib/constants";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import MovieHero from "@/components/movie/MovieHero";
import CastList from "@/components/movie/CastList";
import MovieInfo from "@/components/movie/MovieInfo";
import SimilarMovies from "@/components/movie/SimilarMovies";
import MovieJsonLd from "@/components/seo/MovieJsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const id = extractIdFromSlug(slug);
    const movie = await getMovieDetail(id);
    const year = formatYear(movie.release_date);
    const title = `${movie.title} (${year}) - Cast, Rating & Reviews`;
    const description = truncate(movie.overview || `Explore ${movie.title} on ${SITE_NAME}.`);

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "video.movie",
        images: movie.backdrop_path
          ? [{ url: tmdbImageUrl(movie.backdrop_path, "w1280")!, width: 1280, height: 720 }]
          : [],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: movie.backdrop_path
          ? [tmdbImageUrl(movie.backdrop_path, "w1280")!]
          : [],
      },
    };
  } catch {
    return { title: "Movie Not Found" };
  }
}

export default async function MoviePage({ params }: Props) {
  const { slug } = await params;
  let id: number;
  try {
    id = extractIdFromSlug(slug);
  } catch {
    notFound();
  }

  const movie = await getMovieDetail(id);
  if (!movie) notFound();

  const similar = movie.similar?.results || [];
  const recommendations = movie.recommendations?.results || [];

  return (
    <>
      <MovieJsonLd movie={movie} />
      <MovieHero movie={movie} />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-8">
        <Breadcrumbs
          items={[
            { name: "Movies", href: "/movies/popular" },
            {
              name: movie.title,
              href: `/movie/${slug}`,
            },
          ]}
        />

        {movie.credits?.cast && <CastList cast={movie.credits.cast} />}

        <MovieInfo movie={movie} />

        {recommendations.length > 0 && (
          <SimilarMovies movies={recommendations} title="Recommended Movies" />
        )}

        {similar.length > 0 && (
          <SimilarMovies movies={similar} title="Similar Movies" />
        )}
      </div>
    </>
  );
}
