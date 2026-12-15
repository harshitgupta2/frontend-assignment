import { Suspense } from "react";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

type HomeProps = {
  searchParams: Promise<{
    category?: string | string[];
    price?: string | string[];
    cap?: string | string[];
    q?: string | string[];
  }>;
};

function readParam(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export default function Home({ searchParams }: HomeProps) {
  return (
    <Suspense fallback={<p className="px-4 py-8 text-[#102A43]">Loading products...</p>}>
      <ProductListing searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductListing({ searchParams }: HomeProps) {
  const params = await searchParams;
  const category = readParam(params.category);
  const selectedCategory =
    typeof category === "string" && category !== ""
      ? category.toLowerCase()
      : "all";

  const price = readParam(params.price);
  const searchValue = readParam(params.q);
  const searchText = typeof searchValue === "string" ? searchValue : "";
  let minPrice = 0;
  let maxPrice = 1000;

  if (typeof price === "string" && price.includes("-")) {
    const [minPart, maxPart] = price.split("-");
    const minNumber = Number(minPart);
    const maxNumber = Number(maxPart);

    if (!Number.isNaN(minNumber)) {
      minPrice = minNumber;
    }

    if (!Number.isNaN(maxNumber)) {
      maxPrice = maxNumber;
    }
  }

  const capValue = readParam(params.cap);
  let priceCap = 5000;

  if (typeof capValue === "string" && capValue !== "") {
    const capNumber = Number(capValue);

    if (!Number.isNaN(capNumber)) {
      priceCap = capNumber;
    }
  }

  const visibleProducts = products.filter((product) => {
    const categoryMatches =
      selectedCategory === "all" ||
      product.category.toLowerCase() === selectedCategory;
    const priceMatches =
      product.price >= minPrice &&
      product.price <= maxPrice &&
      product.price <= priceCap;
    const searchMatches =
      searchText.trim() === "" ||
      product.title.toLowerCase().includes(searchText.trim().toLowerCase());

    return categoryMatches && priceMatches && searchMatches;
  });

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-start">
      <FilterSidebar
        selectedCategory={selectedCategory}
        minPrice={minPrice}
        maxPrice={maxPrice}
        priceCap={priceCap}
        searchText={searchText}
      />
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
