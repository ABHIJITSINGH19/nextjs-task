import Link from "next/link";
import { SITE_NAME, CATEGORIES } from "@/lib/constants";
import SearchBar from "@/components/ui/SearchBar";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold text-white">
            {SITE_NAME}
          </Link>
          <nav className="hidden items-center gap-4 md:flex">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/movies/${cat.slug}`}
                className="text-sm text-zinc-400 transition-colors hover:text-white"
              >
                {cat.label}
              </Link>
            ))}
            <Link
              href="/genre"
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              Genres
            </Link>
          </nav>
        </div>
        <SearchBar />
      </div>
    </header>
  );
}
