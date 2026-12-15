import { Suspense } from "react";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

type HomeProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default function Home({ searchParams }: HomeProps) {
  return (
    <Suspense fallback={<p className="px-4 py-8 text-[#102A43]">Loading products...</p>}>
      <ProductListing searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductListing({ searchParams }: HomeProps) {
  const params = await searchParams;
  const category = Array.isArray(params.category)
    ? params.category[0]
    : params.category;
  const selectedCategory =
    typeof category === "string" && category !== ""
      ? category.toLowerCase()
      : "all";

  const visibleProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (product) => product.category.toLowerCase() === selectedCategory,
        );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-start">
      <FilterSidebar selectedCategory={selectedCategory} />
      <section className="min-w-0 flex-1">
        <h1 className="text-3xl font-bold text-[#102A43]">Product Listing</h1>
        {visibleProducts.length === 0 ? (
          <p className="mt-6 text-[#102A43]">No products found.</p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
