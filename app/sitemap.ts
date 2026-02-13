import type { MetadataRoute } from "next";
import { getPopularMovies } from "@/lib/tmdb";
import { SITE_URL, GENRE_SLUG_MAP, CATEGORIES } from "@/lib/constants";
import { buildMovieSlug } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const page1 = await getPopularMovies(1);
  const movies = page1.results.slice(0, 20);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/genre`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/movies/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const genrePages: MetadataRoute.Sitemap = Object.keys(GENRE_SLUG_MAP).map(
    (slug) => ({
      url: `${SITE_URL}/genre/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })
  );

  const moviePages: MetadataRoute.Sitemap = movies.map((movie) => ({
    url: `${SITE_URL}/movie/${buildMovieSlug(movie.id, movie.title)}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...categoryPages, ...genrePages, ...moviePages];
}
