import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPersonDetail } from "@/lib/tmdb";
import {
  extractIdFromSlug,
  truncate,
  tmdbImageUrl,
  formatDate,
} from "@/lib/utils";
import TMDBImage from "@/components/ui/TMDBImage";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Filmography from "@/components/person/Filmography";
import PersonJsonLd from "@/components/seo/PersonJsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const id = extractIdFromSlug(slug);
    const person = await getPersonDetail(id);
    const title = `${person.name} — Movies, Biography & Facts`;
    const description = truncate(
      person.biography || `Learn about ${person.name} on CinePages.`,
    );

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "profile",
        images: person.profile_path
          ? [
              {
                url: tmdbImageUrl(person.profile_path, "h632")!,
                width: 421,
                height: 632,
              },
            ]
          : [],
      },
      twitter: {
        card: person.profile_path ? "summary_large_image" : "summary",
        title,
        description,
        images: person.profile_path
          ? [tmdbImageUrl(person.profile_path, "h632")!]
          : [],
      },
    };
  } catch {
    return { title: "Person Not Found" };
  }
}

export default async function PersonPage({ params }: Props) {
  const { slug } = await params;
  let id: number;
  try {
    id = extractIdFromSlug(slug);
  } catch {
    notFound();
  }

  const person = await getPersonDetail(id);
  if (!person) notFound();

  return (
    <>
      <PersonJsonLd person={person} />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Breadcrumbs items={[{ name: person.name, href: `/person/${slug}` }]} />

        <div className="flex flex-col gap-8 md:flex-row">
          <div className="shrink-0">
            <TMDBImage
              path={person.profile_path}
              size="h632"
              alt={person.name}
              width={300}
              height={450}
              priority
              className="rounded-lg"
            />
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white">{person.name}</h1>

            {person.known_for_department && (
              <p className="mt-1 text-sm text-zinc-400">
                Known for: {person.known_for_department}
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-6 text-sm text-zinc-400">
              {person.birthday && (
                <div>
                  <span className="text-zinc-500">Born: </span>
                  {formatDate(person.birthday)}
                </div>
              )}
              {person.deathday && (
                <div>
                  <span className="text-zinc-500">Died: </span>
                  {formatDate(person.deathday)}
                </div>
              )}
              {person.place_of_birth && (
                <div>
                  <span className="text-zinc-500">Place of Birth: </span>
                  {person.place_of_birth}
                </div>
              )}
            </div>

            {person.biography && (
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-white">Biography</h2>
                <div className="mt-2 space-y-3 text-sm leading-relaxed text-zinc-300">
                  {person.biography.split("\n\n").map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10">
          {person.movie_credits?.cast && (
            <Filmography credits={person.movie_credits.cast} />
          )}
        </div>
      </div>
    </>
  );
}
