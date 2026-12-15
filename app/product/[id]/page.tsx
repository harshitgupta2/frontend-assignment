import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import QuantitySelector from "@/components/QuantitySelector";
import { products } from "@/data/products";

export default function ProductPage({ params }: PageProps<"/product/[id]">) {
  return (
    <Suspense fallback={<p className="px-4 py-8 text-[#102A43]">Loading product...</p>}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: PageProps<"/product/[id]">) {
  const { id } = await params;
  const productId = Number(id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <p className="text-[#102A43]">Product not found.</p>
        <Link href="/" className="mt-4 inline-block text-[#035BB2]">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <article className="rounded-lg bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <div className="flex h-72 items-center justify-center md:h-96 md:w-1/2">
            <Image
              src={product.image}
              alt={product.title}
              width={480}
              height={480}
              priority
              className="h-full w-auto object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl font-bold text-[#102A43]">{product.title}</h1>
            <p className="mt-2 text-xl text-[#102A43]">${product.price}</p>
            <p className="mt-4 leading-relaxed text-[#102A43]">{product.description}</p>
            <p className="mt-6 font-semibold text-[#102A43]">Category</p>
            <p className="mt-1 text-[#102A43]">{product.category}</p>
            <QuantitySelector />
            <button
              type="button"
              className="mt-6 w-full rounded-lg bg-[#035BB2] px-5 py-3 text-sm font-medium text-white"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
