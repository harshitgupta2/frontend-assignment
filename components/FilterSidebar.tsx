"use client";

import { useRouter } from "next/navigation";

const categories = ["All", "Electronics", "Clothing", "Home"];

export default function FilterSidebar({
  selectedCategory,
}: {
  selectedCategory: string;
}) {
  const router = useRouter();

  function handleCategoryChange(category: string) {
    if (category === "All") {
      router.push("/");
      return;
    }

    router.push("/?category=" + category.toLowerCase());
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
    </aside>
  );
}
