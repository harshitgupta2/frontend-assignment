"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export default function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  function increaseQuantity() {
    setQuantity(quantity + 1);
  }

  return (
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
  );
}
