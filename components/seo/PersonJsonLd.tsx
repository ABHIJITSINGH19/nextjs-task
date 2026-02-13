import type { TMDBPerson } from "@/types/tmdb";
import { SITE_URL } from "@/lib/constants";
import { personUrl, tmdbImageUrl } from "@/lib/utils";
import JsonLd from "./JsonLd";

export default function PersonJsonLd({ person }: { person: TMDBPerson }) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: `${SITE_URL}${personUrl(person.id, person.name)}`,
  };

  if (person.profile_path) {
    data.image = tmdbImageUrl(person.profile_path, "h632");
  }

  if (person.birthday) {
    data.birthDate = person.birthday;
  }

  if (person.deathday) {
    data.deathDate = person.deathday;
  }

  if (person.place_of_birth) {
    data.birthPlace = person.place_of_birth;
  }

  if (person.biography) {
    data.description = person.biography.slice(0, 300);
  }

  if (person.known_for_department) {
    data.jobTitle = person.known_for_department;
  }

  return <JsonLd data={data} />;
}
