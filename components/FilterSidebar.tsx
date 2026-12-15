"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";

const categories = ["All", "Electronics", "Clothing", "Home"];
const priceCaps = [500, 1000, 5000];

function getFilterUrl(
  category: string,
  minPrice: number,
  maxPrice: number,
  priceCap: number,
  searchText: string,
) {
  const params = new URLSearchParams();

  if (category !== "all") {
    params.set("category", category);
  }

  if (minPrice > 0 || maxPrice < 1000) {
    params.set("price", minPrice + "-" + maxPrice);
  }

  if (priceCap !== 5000) {
    params.set("cap", String(priceCap));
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
  minPrice,
  maxPrice,
  priceCap,
  searchText,
}: {
  selectedCategory: string;
  minPrice: number;
  maxPrice: number;
  priceCap: number;
  searchText: string;
}) {
  const router = useRouter();
  const [sliderMin, setSliderMin] = useState(minPrice);
  const [sliderMax, setSliderMax] = useState(maxPrice);
  const priceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSliderMin(minPrice);
    setSliderMax(maxPrice);
  }, [minPrice, maxPrice]);

  function updatePrice(nextMin: number, nextMax: number) {
    if (priceTimer.current) {
      clearTimeout(priceTimer.current);
    }

    priceTimer.current = setTimeout(() => {
      router.replace(getFilterUrl(selectedCategory, nextMin, nextMax, priceCap, searchText));
    }, 200);
  }

  function handleCategoryChange(category: string) {
    const nextCategory = category === "All" ? "all" : category.toLowerCase();
    router.push(getFilterUrl(nextCategory, sliderMin, sliderMax, priceCap, searchText));
  }

  function handleMinChange(event: ChangeEvent<HTMLInputElement>) {
    const nextMin = Math.min(Number(event.target.value), sliderMax);
    setSliderMin(nextMin);
    updatePrice(nextMin, sliderMax);
  }

  function handleMaxChange(event: ChangeEvent<HTMLInputElement>) {
    const nextMax = Math.max(Number(event.target.value), sliderMin);
    setSliderMax(nextMax);
    updatePrice(sliderMin, nextMax);
  }

  function handleCapChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextCap = Number(event.target.value);
    router.push(getFilterUrl(selectedCategory, sliderMin, sliderMax, nextCap, searchText));
  }

  return (
    <div className="flex w-full flex-col gap-6 lg:mt-10 lg:w-56">
      <aside className="h-fit rounded-2xl bg-[#0758A8] p-5 text-white">
        <h2 className="text-xl font-semibold">Filters</h2>
        <h3 className="mt-5 text-base font-semibold">Category</h3>
        <div className="mt-3 space-y-3">
          {categories.map((category) => (
            <label key={category} className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="radio"
                name="sidebar-category"
                checked={selectedCategory === category.toLowerCase()}
                onChange={() => handleCategoryChange(category)}
                className="h-4 w-4 shrink-0 cursor-pointer appearance-none rounded-full border border-white/50 bg-transparent checked:border-2 checked:border-white"
              />
              {category}
            </label>
          ))}
        </div>
        <h3 className="mt-6 text-base font-semibold">Price</h3>
        <div className="relative mt-5 h-6">
          <div className="absolute top-1/2 right-0 left-0 h-1 -translate-y-1/2 rounded-full bg-white/80" />
          <input
            type="range"
            min={0}
            max={1000}
            step={1}
            value={sliderMin}
            onChange={handleMinChange}
            aria-label="Minimum price"
            className="range-slider"
            style={{ zIndex: sliderMin > 900 ? 5 : 3 }}
          />
          <input
            type="range"
            min={0}
            max={1000}
            step={1}
            value={sliderMax}
            onChange={handleMaxChange}
            aria-label="Maximum price"
            className="range-slider"
            style={{ zIndex: 4 }}
          />
        </div>
        <div className="mt-1 flex justify-between text-sm">
          <span>${sliderMin}</span>
          <span>${sliderMax}</span>
        </div>
      </aside>

      <section className="h-fit rounded-2xl bg-white p-5 text-[#102A43] shadow-sm">
        <h2 className="text-xl font-bold">Category</h2>
        <div className="mt-4 space-y-3">
          {categories.map((category) => (
            <label key={category} className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="radio"
                name="panel-category"
                checked={selectedCategory === category.toLowerCase()}
                onChange={() => handleCategoryChange(category)}
                className="h-4 w-4 shrink-0 accent-[#2563eb]"
              />
              {category}
            </label>
          ))}
        </div>
        <h3 className="mt-6 text-lg font-bold">Price</h3>
        <select
          value={priceCap}
          onChange={handleCapChange}
          aria-label="Price limit"
          className="mt-3 w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          {priceCaps.map((cap) => (
            <option key={cap} value={cap}>
              {cap}
            </option>
          ))}
        </select>
      </section>
    </div>
  );
}
