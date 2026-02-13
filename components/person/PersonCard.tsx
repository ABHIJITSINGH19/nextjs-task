import Link from "next/link";
import TMDBImage from "@/components/ui/TMDBImage";
import { personUrl } from "@/lib/utils";

interface PersonCardProps {
  id: number;
  name: string;
  character?: string;
  profilePath: string | null;
}

export default function PersonCard({
  id,
  name,
  character,
  profilePath,
}: PersonCardProps) {
  return (
    <Link
      href={personUrl(id, name)}
      className="flex-shrink-0 w-32 group"
    >
      <div className="overflow-hidden rounded-lg bg-zinc-800">
        <TMDBImage
          path={profilePath}
          size="w185"
          alt={name}
          width={128}
          height={192}
          className="aspect-[2/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <p className="mt-2 text-sm font-medium text-zinc-200 line-clamp-2">
        {name}
      </p>
      {character && (
        <p className="text-xs text-zinc-500 line-clamp-2">{character}</p>
      )}
    </Link>
  );
}
