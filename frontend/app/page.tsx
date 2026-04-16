import { api } from "../lib/api";
import Link from "next/link";
import Search from "./components/Search";
import DeleteButton from "./components/DeleteButton";
import Pagination from "./components/Pagination";

interface PageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const searchTerm = params.q ?? "";
  const currentPage = params.page ? parseInt(params.page, 10) : 1;

  const data = await api.getSnippets({
    q: searchTerm,
    page: currentPage,
  });

  return (
    <main className="container mx-auto p-6 max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Snippets</h1>
        <Link
          href="/create"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add New
        </Link>
      </div>

      <Search initialValue={searchTerm} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.items.length > 0 ? (
          data.items.map((snippet) => (
            <div
              key={snippet._id}
              className="border p-5 rounded-xl bg-white shadow-sm relative group"
            >
              <div className="flex justify-between mb-3">
                <span className="text-xs font-bold uppercase bg-slate-100 px-2 py-1 rounded">
                  {snippet.type}
                </span>
                <div className="flex gap-2">
                  <Link
                    href={`/edit/${snippet._id}`}
                    className="text-blue-500 hover:underline text-sm"
                  >
                    Edit
                  </Link>
                  <DeleteButton id={snippet._id} />
                </div>
              </div>
              <h2 className="text-xl font-bold mb-2">{snippet.title}</h2>
              <pre className="bg-slate-50 p-3 rounded text-sm font-mono overflow-x-auto mb-3">
                {snippet.content}
              </pre>
              <div className="flex flex-wrap gap-2">
                {snippet.tags.map((tag: string) => (
                  <span key={tag} className="text-xs text-slate-500">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-10">
            За запитом «{searchTerm}» сніпети не знайдені.
          </div>
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        lastPage={data.lastPage}
        searchQuery={params.q}
      />
    </main>
  );
}
