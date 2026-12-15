"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

export default function CartItem({
  product,
  quantity,
}: {
  product: Product;
  quantity: number;
}) {
  const { updateQuantity, removeFromCart } = useCart();
  const subtotal = product.price * quantity;

  function decreaseQuantity() {
    updateQuantity(product.id, -1);
  }

  function increaseQuantity() {
    updateQuantity(product.id, 1);
  }

  return (
    <article className="flex flex-col gap-4 rounded-lg bg-white p-4 sm:flex-row sm:items-center">
      <Link
        href={`/product/${product.id}`}
        className="flex h-28 w-28 shrink-0 items-center justify-center"
      >
        <Image
          src={product.image}
          alt={product.title}
          width={120}
          height={120}
          className="h-24 w-auto object-contain"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <Link href={`/product/${product.id}`} className="text-lg font-semibold text-[#102A43]">
          {product.title}
        </Link>
        <p className="mt-1 text-[#102A43]">${product.price}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={decreaseQuantity}
            aria-label="Decrease quantity"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#035BB2] text-[#035BB2]"
          >
            <Minus size={16} />
          </button>
          <span className="min-w-6 text-center text-[#102A43]">{quantity}</span>
          <button
            type="button"
            onClick={increaseQuantity}
            aria-label="Increase quantity"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#035BB2] text-[#035BB2]"
          >
            <Plus size={16} />
          </button>
          <button
            type="button"
            onClick={() => removeFromCart(product.id)}
            className="flex cursor-pointer items-center gap-1 rounded-lg border border-[#035BB2] px-3 py-2 text-sm font-medium text-[#035BB2]"
          >
            <Trash2 size={16} />
            Remove
          </button>
        </div>
      </div>
      <p className="text-lg font-semibold text-[#102A43]">${subtotal}</p>
    </article>
  );
}
