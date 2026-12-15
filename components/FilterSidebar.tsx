"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";

const categories = ["All", "Electronics", "Clothing", "Home"];

function getFilterUrl(category: string, maxPrice: number, searchText: string) {
  const params = new URLSearchParams();

  if (category !== "all") {
    params.set("category", category);
  }

  if (maxPrice < 1000) {
    params.set("price", "0-" + maxPrice);
  }

  const trimmedSearch = searchText.trim();

  if (trimmedSearch !== "") {
    params.set("q", trimmedSearch);
  }

  const query = params.toString();

  if (query === "") {
    return "/";
  }

  return "/?" + query;
}

export default function FilterSidebar({
  selectedCategory,
  maxPrice,
  searchText,
}: {
  selectedCategory: string;
  maxPrice: number;
  searchText: string;
}) {
  const router = useRouter();
  const [sliderPrice, setSliderPrice] = useState(maxPrice);
  const priceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSliderPrice(maxPrice);
  }, [maxPrice]);

  function handleCategoryChange(category: string) {
    const nextCategory = category === "All" ? "all" : category.toLowerCase();
    router.push(getFilterUrl(nextCategory, sliderPrice, searchText));
  }

  function handlePriceChange(event: ChangeEvent<HTMLInputElement>) {
    const nextPrice = Number(event.target.value);
    setSliderPrice(nextPrice);

    if (priceTimer.current) {
      clearTimeout(priceTimer.current);
    }

    priceTimer.current = setTimeout(() => {
      router.replace(getFilterUrl(selectedCategory, nextPrice, searchText));
    }, 200);
  }

  return (
    <aside className="h-fit w-full rounded-2xl bg-[#0758A8] p-5 text-white lg:mt-10 lg:w-56">
      <h2 className="text-xl font-semibold">Filters</h2>
      <h3 className="mt-5 text-base font-semibold">Category</h3>
      <div className="mt-3 space-y-3">
        {categories.map((category) => (
          <label key={category} className="flex cursor-pointer items-center gap-3 text-sm">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === category.toLowerCase()}
              onChange={() => handleCategoryChange(category)}
              className="h-4 w-4 shrink-0 appearance-none rounded-full border-2 border-white bg-transparent checked:bg-white"
            />
            {category}
          </label>
        ))}
      </div>
      <h3 className="mt-6 text-base font-semibold">Price</h3>
      <p className="mt-2 text-sm">Up to ${sliderPrice}</p>
      <input
        type="range"
        min={0}
        max={1000}
        step={1}
        value={sliderPrice}
        onChange={handlePriceChange}
        aria-label="Maximum price"
        className="mt-3 w-full accent-white"
      />
      <div className="mt-1 flex justify-between text-sm">
        <span>0</span>
        <span>1000</span>
      </div>
    </aside>
  );
}
