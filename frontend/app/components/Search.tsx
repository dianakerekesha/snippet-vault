"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function Search({ initialValue }: { initialValue: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentQuery = searchParams.get("q") || initialValue || "";
  const [query, setQuery] = useState(currentQuery);

  useEffect(() => {
    setQuery(currentQuery);
  }, [currentQuery]);

  useEffect(() => {
    if (query === currentQuery) return;

    const delayDebounceFn = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (query) {
        params.set("q", query);
      } else {
        params.delete("q");
      }
      params.delete("page");
      const search = params.toString();
      router.push(`${pathname}${search ? `?${search}` : ""}`);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query, currentQuery, pathname, router, searchParams]);

  return (
    <div className="mb-8">
      <input
        type="text"
        placeholder="Пошук за назвою або контентом..."
        className="w-full p-4 border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}
