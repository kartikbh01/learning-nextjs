"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";

export default function Pagination({ totalPages }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const page = Number(searchParams.get("page")) || 1;
  const changePage = function (newPage) {
    const params = new URLSearchParams(searchParams.toString())
    // params.set("query", query)
    params.set("page", newPage.toString())
    router.push(`${pathname}?${params.toString()}`); // example: /products?page=2&others=anything
  }
  return (
    <nav className="mt-8 flex items-center justify-center gap-2">
      {page > 1 && (
        <button
          onClick={() => changePage(page - 1)}
          className="rounded-md border px-4 py-2"
        >
          Previous
        </button>
      )}

      <span className="px-3 py-2 text-sm whitey-600">
        Page {page} of {totalPages}
      </span>

      {page < totalPages && (
        <button
          onClick={() => changePage(page + 1)}
          className="rounded-md border px-4 py-2"
        >
          Next
        </button>
      )}
    </nav>
  );
}
