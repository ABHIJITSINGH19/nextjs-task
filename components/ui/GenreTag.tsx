import Link from "next/link";
import { genreUrl } from "@/lib/utils";
import { GENRE_ID_TO_SLUG, GENRE_ID_TO_NAME } from "@/lib/constants";

export default function GenreTag({ genreId }: { genreId: number }) {
  const slug = GENRE_ID_TO_SLUG[genreId];
  const name = GENRE_ID_TO_NAME[genreId];

  if (!slug || !name) return null;

  return (
    <Link
      href={genreUrl(slug)}
      className="inline-block rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors hover:bg-accent hover:text-white"
    >
      {name}
    </Link>
  );
}
