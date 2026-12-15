"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function QuantitySelector({ productId }: { productId: number }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  function decreaseQuantity() {
    setQuantity((current) => (current > 1 ? current - 1 : current));
  }

  function increaseQuantity() {
    setQuantity((current) => current + 1);
  }

  return (
    <>
      <div className="mt-6 flex items-center gap-3">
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
      </div>
      <button
        type="button"
        onClick={() => addToCart(productId, quantity)}
        className="mt-6 w-full cursor-pointer rounded-lg bg-[#035BB2] px-5 py-3 text-sm font-medium text-white"
      >
        Add to Cart
      </button>
    </>
  );
}
