"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ productId }: { productId: number }) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      onClick={() => addToCart(productId, 1)}
      className="mt-3 cursor-pointer rounded-lg bg-[#035BB2] px-5 py-2 text-sm font-medium text-white"
    >
      Add to Cart
    </button>
  );
}
