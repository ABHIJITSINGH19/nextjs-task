import type { TMDBCastMember } from "@/types/tmdb";
import PersonCard from "@/components/person/PersonCard";

export default function CastList({ cast }: { cast: TMDBCastMember[] }) {
  const topCast = cast.slice(0, 20);

  if (topCast.length === 0) return null;

  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-white">Top Cast</h2>
      <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-4">
        {topCast.map((member) => (
          <PersonCard
            key={member.id}
            id={member.id}
            name={member.name}
            character={member.character}
            profilePath={member.profile_path}
          />
        ))}
      </div>
    </section>
  );
}
