"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchBox() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryFromUrl = searchParams.get("q") ?? "";
  const [searchText, setSearchText] = useState(queryFromUrl);
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSearchText((current) => {
      if (current.trim() === queryFromUrl) {
        return current;
      }

      return queryFromUrl;
    });
  }, [queryFromUrl]);

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    const nextSearch = event.target.value;
    setSearchText(nextSearch);

    if (searchTimer.current) {
      clearTimeout(searchTimer.current);
    }

    searchTimer.current = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const trimmed = nextSearch.trim();

      if (trimmed === "") {
        params.delete("q");
      } else {
        params.set("q", trimmed);
      }

      const query = params.toString();
      router.replace(query === "" ? "/" : "/?" + query);
    }, 200);
  }

  return (
    <input
      type="search"
      value={searchText}
      onChange={handleSearchChange}
      placeholder="Search for products..."
      aria-label="Search for products"
      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/80"
    />
  );
}
