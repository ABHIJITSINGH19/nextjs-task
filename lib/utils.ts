import { TMDB_IMAGE_BASE } from "./constants";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function buildMovieSlug(id: number, title: string): string {
  return `${id}-${slugify(title)}`;
}

export function buildPersonSlug(id: number, name: string): string {
  return `${id}-${slugify(name)}`;
}

export function extractIdFromSlug(slug: string): number {
  const id = parseInt(slug.split("-")[0], 10);
  if (isNaN(id)) throw new Error(`Invalid slug: ${slug}`);
  return id;
}

export function movieUrl(id: number, title: string): string {
  return `/movie/${buildMovieSlug(id, title)}`;
}

export function personUrl(id: number, name: string): string {
  return `/person/${buildPersonSlug(id, name)}`;
}

export function genreUrl(slug: string): string {
  return `/genre/${slug}`;
}

export function categoryUrl(slug: string): string {
  return `/movies/${slug}`;
}

export function tmdbImageUrl(
  path: string | null,
  size: string = "w500"
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE}/${size}/${path}`;
}

export function formatYear(date: string): string {
  if (!date) return "";
  return date.split("-")[0];
}

export function formatDate(date: string): string {
  if (!date) return "";
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatRuntime(minutes: number | null): string {
  if (!minutes) return "";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

export function formatCurrency(amount: number): string {
  if (!amount) return "-";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function truncate(text: string, maxLength: number = 155): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3).replace(/\s+\S*$/, "") + "...";
}

export function ratingColor(rating: number): string {
  if (rating >= 7) return "text-green-400 border-green-400";
  if (rating >= 5) return "text-yellow-400 border-yellow-400";
  return "text-red-400 border-red-400";
}

export function ratingBgColor(rating: number): string {
  if (rating >= 7) return "bg-green-400/10";
  if (rating >= 5) return "bg-yellow-400/10";
  return "bg-red-400/10";
}
