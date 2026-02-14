import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  baseUrl,
}: PaginationProps) {
  const maxPage = Math.min(totalPages, 500);
  if (maxPage <= 1) return null;

  const pages: (number | "...")[] = [];
  if (maxPage <= 7) {
    for (let i = 1; i <= maxPage; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push("...");
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(maxPage - 1, currentPage + 1);
      i++
    ) {
      pages.push(i);
    }
    if (currentPage < maxPage - 2) pages.push("...");
    pages.push(maxPage);
  }

  function pageUrl(page: number) {
    return page === 1 ? baseUrl : `${baseUrl}?page=${page}`;
  }

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-2 py-8"
    >
      {currentPage > 1 && (
        <Link
          href={pageUrl(currentPage - 1)}
          className="rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-700"
        >
          Previous
        </Link>
      )}
      {pages.map((page, i) =>
        page === "..." ? (
          <span key={`dots-${i}`} className="px-2 text-zinc-500">
            ...
          </span>
        ) : (
          <Link
            key={page}
            href={pageUrl(page)}
            className={`rounded-lg px-3 py-2 text-sm transition-colors ${
              page === currentPage
                ? "bg-accent text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            {page}
          </Link>
        ),
      )}
      {currentPage < maxPage && (
        <Link
          href={pageUrl(currentPage + 1)}
          className="rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-700"
        >
          Next
        </Link>
      )}
    </nav>
  );
}
