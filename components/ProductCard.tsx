import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-lg bg-white p-4">
      <Link href={`/product/${product.id}`} className="block text-[#102A43]">
        <div className="flex h-44 items-center justify-center">
          <Image
            src={product.image}
            alt={product.title}
            width={240}
            height={180}
            className="h-40 w-auto object-contain"
          />
        </div>
        <h2 className="mt-3 text-lg font-semibold">{product.title}</h2>
        <p className="mt-1">${product.price}</p>
        {product.title === "Smartphone" && (
          <p className="mt-2 text-sm leading-relaxed">{product.description}</p>
        )}
      </Link>
      <AddToCartButton productId={product.id} />
    </article>
  );
}
