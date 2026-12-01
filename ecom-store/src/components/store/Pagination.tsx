import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  searchParams: Record<string, string | string[] | undefined>;
}

function buildPageHref(
  basePath: string,
  searchParams: Record<string, string | string[] | undefined>,
  targetPage: number
) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "page" || value === undefined) continue;
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else {
      params.set(key, value);
    }
  }

  params.set("page", String(targetPage));
  return `${basePath}?${params.toString()}`;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  searchParams,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-2 pt-4 text-sm"
    >
      {currentPage > 1 ? (
        <Link
          href={buildPageHref(basePath, searchParams, currentPage - 1)}
          className="rounded border border-zinc-300 px-3 py-1.5 text-zinc-700 hover:bg-zinc-50"
        >
          Previous
        </Link>
      ) : (
        <span className="rounded border border-zinc-200 px-3 py-1.5 text-zinc-400">
          Previous
        </span>
      )}

      {pages.map((pageNumber) => (
        <Link
          key={pageNumber}
          href={buildPageHref(basePath, searchParams, pageNumber)}
          aria-current={pageNumber === currentPage ? "page" : undefined}
          className={`rounded border px-3 py-1.5 ${
            pageNumber === currentPage
              ? "border-zinc-900 bg-zinc-900 font-medium text-white"
              : "border-zinc-300 text-zinc-700 hover:bg-zinc-50"
          }`}
        >
          {pageNumber}
        </Link>
      ))}

      {currentPage < totalPages ? (
        <Link
          href={buildPageHref(basePath, searchParams, currentPage + 1)}
          className="rounded border border-zinc-300 px-3 py-1.5 text-zinc-700 hover:bg-zinc-50"
        >
          Next
        </Link>
      ) : (
        <span className="rounded border border-zinc-200 px-3 py-1.5 text-zinc-400">
          Next
        </span>
      )}
    </nav>
  );
}

