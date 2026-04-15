import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  searchQuery?: string;
}

function buildHref(page: number, query?: string) {
  const params = new URLSearchParams();
  params.set("page", String(page));
  if (query) params.set("q", query);
  return `/?${params.toString()}`;
}

export default function Pagination({
  currentPage,
  lastPage,
  searchQuery,
}: PaginationProps) {
  if (lastPage <= 1) return null;

  const start = Math.max(1, currentPage - 2);
  const end = Math.min(lastPage, currentPage + 2);
  const pages = [];

  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  return (
    <div className="flex flex-wrap justify-center items-center gap-2 mt-10">
      <Link
        href={buildHref(Math.max(1, currentPage - 1), searchQuery)}
        className={`px-4 py-2 rounded ${currentPage === 1 ? "bg-gray-200 text-gray-500 pointer-events-none" : "bg-gray-100 hover:bg-gray-200"}`}
      >
        Prev
      </Link>

      {start > 1 && (
        <Link
          href={buildHref(1, searchQuery)}
          className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200"
        >
          1
        </Link>
      )}

      {start > 2 && <span className="px-3 text-gray-500">...</span>}

      {pages.map((p) => (
        <Link
          key={p}
          href={buildHref(p, searchQuery)}
          className={`px-4 py-2 rounded ${currentPage === p ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
        >
          {p}
        </Link>
      ))}

      {end < lastPage - 1 && <span className="px-3 text-gray-500">...</span>}

      {end < lastPage && (
        <Link
          href={buildHref(lastPage, searchQuery)}
          className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200"
        >
          {lastPage}
        </Link>
      )}

      <Link
        href={buildHref(Math.min(lastPage, currentPage + 1), searchQuery)}
        className={`px-4 py-2 rounded ${currentPage === lastPage ? "bg-gray-200 text-gray-500 pointer-events-none" : "bg-gray-100 hover:bg-gray-200"}`}
      >
        Next
      </Link>
    </div>
  );
}
